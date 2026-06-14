import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  TextInput,
  FlatList,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Alert,
} from 'react-native';

import Ionicons from 'react-native-vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ChatScreen = ({ navigation, route }) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [token, setToken] = useState('');
  const [isTokenLoaded, setIsTokenLoaded] = useState(false); // ✅ New state
  const flatListRef = useRef(null);

  // Auto-scroll to bottom
  useEffect(() => {
    setTimeout(() => {
      flatListRef.current?.scrollToEnd({
        animated: true,
      });
    }, 100);
  }, [messages, loading]);

  // ✅ Get Token Properly
  useEffect(() => {
    const fetchToken = async () => {
      try {
        const savedToken = await AsyncStorage.getItem('token');
        if (savedToken) {
          setToken(savedToken);
          console.log('Token Loaded Successfully');
        } else {
          console.log('No token found in AsyncStorage');
        }
      } catch (error) {
        console.error('Failed to load token from AsyncStorage:', error);
      } finally {
        setIsTokenLoaded(true); // Token check complete ho gaya
      }
    };

    fetchToken();
  }, []);

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    // ✅ Check if token exists before making API call
    if (!token) {
      Alert.alert("Authentication Error", "No token found. Please login again.");
      return;
    }

    const userText = input;
    setInput('');
    setLoading(true);

    // Show user message instantly
    setMessages(prev => [
      ...prev,
      {
        id: Date.now().toString(),
        text: userText,
        sender: 'user',
      },
    ]);

    try {
      const response = await fetch(
        'https://janeenapp.onrender.com/api/v1/gemini/chat',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`, // ✅ Safe to use now
          },
          body: JSON.stringify({
            message: userText,
          }),
        },
      );

      const data = await response.json();

      if (data?.success) {
        setMessages(prev => [
          ...prev,
          {
            id: `${Date.now()}-bot`,
            text: data.reply,
            sender: 'bot',
          },
        ]);
      } else {
        setMessages(prev => [
          ...prev,
          {
            id: `${Date.now()}-error`,
            text: 'Something went wrong. Please try again.',
            sender: 'bot',
          },
        ]);
      }
    } catch (error) {
      console.log('Gemini Error:', error);
      setMessages(prev => [
        ...prev,
        {
          id: `${Date.now()}-server`,
          text: 'Server error. Please try later.',
          sender: 'bot',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const renderMessage = ({ item }) => {
    const isUser = item.sender === 'user';

    return (
      <View
        style={[
          styles.messageBox,
          isUser ? styles.userMessage : styles.botMessage,
        ]}>
        <Text
          style={[
            styles.messageText,
            isUser && styles.userMessageText,
          ]}>
          {item.text}
        </Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={26} color="#2A2A72" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>JaneenBot</Text>

        <Ionicons name="person-circle" size={32} color="#2A2A72" />
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <FlatList
          ref={flatListRef}
          data={messages}
          renderItem={renderMessage}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.chatContainer}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>
                👋 Hi, I'm <Text style={styles.botName}>JaneenBot</Text>
              </Text>
            </View>
          }
          ListFooterComponent={
            loading ? (
              <View style={styles.typingBox}>
                <Text style={styles.typingText}>JaneenBot is typing...</Text>
                <ActivityIndicator size="small" color="#6ba85e" style={{ marginTop: 8 }} />
              </View>
            ) : null
          }
        />

        {/* Input Footer */}
        <View style={styles.footer}>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              placeholder="Ask JaneenBot..."
              placeholderTextColor="#64748b"
              value={input}
              onChangeText={setInput}
              editable={!loading && isTokenLoaded} // ✅ Disable if token not loaded yet
              returnKeyType="send"
              onSubmitEditing={handleSendMessage}
            />

            <TouchableOpacity
              style={[styles.sendButton, (!isTokenLoaded || loading) && { opacity: 0.6 }]} // Fade button if disabled
              onPress={handleSendMessage}
              disabled={loading || !isTokenLoaded} // ✅ Disable if token not loaded yet
            >
              <Text style={styles.sendText}>Send</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default ChatScreen;

// ... (Styles same rahenge)

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f7f4',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2A2A72',
  },

  chatContainer: {
    padding: 16,
    paddingBottom: 100,
  },

  emptyState: {
    marginTop: 50,
    alignItems: 'center',
  },

  emptyText: {
    fontSize: 18,
    color: '#64748b',
  },

  botName: {
    color: '#6ba85e',
    fontWeight: '700',
  },

  messageBox: {
    maxWidth: '75%',
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 12,
    marginBottom: 12,
  },

  userMessage: {
    alignSelf: 'flex-end',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },

  botMessage: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },

  messageText: {
    fontSize: 15,
    color: '#020617',
  },

  userMessageText: {
    color: '#166534',
    fontWeight: '600',
  },

  typingBox: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 12,
    padding: 12,
    marginTop: 5,
  },

  typingText: {
    color: '#020617',
  },

  footer: {
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    paddingHorizontal: 15,
    paddingVertical: 12,
  },

  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f4f7f4',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 999,
    paddingLeft: 15,
  },

  input: {
    flex: 1,
    color: '#020617',
    fontSize: 15,
    paddingVertical: 12,
  },

  sendButton: {
    backgroundColor: '#6ba85e',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 30,
    margin: 4,
  },

  sendText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 15,
  },
});