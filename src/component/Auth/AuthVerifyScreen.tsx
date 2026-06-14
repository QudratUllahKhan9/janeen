import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  TextInput,
  StatusBar,
  ActivityIndicator,
  Pressable,
  Keyboard
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';

const COLORS = {
  background: '#FFFFFF',
  titleGreen: '#003B24',
  textGreen: '#006D5B',
  boxBg: '#1A1F2C',
  boxText: '#FFFFFF',
  buttonYellow: '#FFD700',
  buttonText: '#000000',
  activeBoxBorder: '#FFD700',
  errorRed: '#D32F2F', 
};

const AuthVerifyScreen = ({ navigation, route }) => {
  const payloadData = route.params?.payloadData || {};
  
  // Reference taake background activity crashes na hon
  const isMounted = useRef(true);

  useEffect(() => {
    return () => {
      isMounted.current = false;
    };
  }, []);

  const [code, setCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(''); 
  const inputRef = useRef(null);

  // Screen khulte hi keyboard open karne ke liye
  useEffect(() => {
    const timeout = setTimeout(() => {
      inputRef.current?.focus();
    }, 400);
    return () => clearTimeout(timeout); 
  }, []);

  const handleVerify = async () => {
    Keyboard.dismiss();
    setErrorMessage(''); 

    if (code.length < 6) {
      setErrorMessage('Please enter the complete 6-digit verification code.');
      return;
    }

    setIsLoading(true);

    try {
      // Apna sahi IP Address use karein
      const BASE_URL = "http://10.57.233.21:8080";
      
      // ✅ FIX 1: Trimester ki value ko chote huroof (lowercase) mein convert karna
      let formattedTrimester = payloadData.trimester;
      if (formattedTrimester && typeof formattedTrimester === 'string') {
        formattedTrimester = formattedTrimester.toLowerCase(); 
      }

      const finalPayload = {
        ...payloadData,
        trimester: formattedTrimester, 
        verificationCode: code 
      };

      console.log("Payload sending to server:", finalPayload);

      const response = await fetch(`${BASE_URL}/api/v1/users/adult/createUser`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(finalPayload)
      });
      
      const resData = await response.json().catch(() => ({}));

      if (response.ok) {
        if (isMounted.current) {
          setIsLoading(false);
          navigation.replace('SignInScreen');
        }
      } else {
        if (isMounted.current) {
          setIsLoading(false);
          console.log("Server Error Response:", resData);
          
          // ✅ FIX 2: Exact database error mobile screen par dikhane ke liye
          const actualError = resData.error || resData.message || 'Invalid verification code.';
          setErrorMessage(actualError);
        }
      }
    } catch (error) {
      if (isMounted.current) {
        setIsLoading(false);
        console.error("Network Error:", error);
        setErrorMessage('Network request failed. Please check your connection.');
      }
    }
  };

  const renderOTPBoxes = () => {
    return Array(6).fill(0).map((_, index) => {
      const digit = code[index] || '';
      const isCurrentBox = index === code.length;

      return (
        <View 
          key={index} 
          style={[
            styles.otpBox, 
            isCurrentBox && styles.activeOtpBox
          ]}
        >
          <Text style={styles.otpText}>{digit}</Text>
        </View>
      );
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      
      <View style={styles.content}>
        <Text style={styles.title}>Verify Email</Text>
        <Text style={styles.subtitle}>Enter the 6-digit code sent to you.</Text>

        <Pressable 
          style={styles.otpDisplayContainer} 
          onPress={() => inputRef.current?.focus()}
        >
          {renderOTPBoxes()}
        </Pressable>

        <TextInput
          ref={inputRef}
          value={code}
          onChangeText={(text) => {
            setCode(text);
            setErrorMessage(''); 
          }}
          maxLength={6}
          keyboardType="number-pad"
          caretHidden={true}
          style={styles.hiddenInput}
        />

        {/* ✅ ERROR MESSAGE DISPLAY */}
        {errorMessage ? (
          <Text style={styles.errorText}>{errorMessage}</Text>
        ) : null}

        <TouchableOpacity 
          style={styles.verifyBtn} 
          onPress={handleVerify}
          disabled={isLoading}
          activeOpacity={0.8}
        >
          {isLoading ? (
            <ActivityIndicator color={COLORS.buttonText} />
          ) : (
            <Text style={styles.verifyBtnText}>Verify Email</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity style={styles.backLink} onPress={() => navigation.goBack()}>
          <Feather name="arrow-left" size={20} color={COLORS.textGreen} />
          <Text style={styles.backLinkText}>Back To Signup</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { flex: 1, paddingHorizontal: 25, paddingTop: 80 },
  title: { fontSize: 34, fontWeight: 'bold', color: COLORS.titleGreen, marginBottom: 15 },
  subtitle: { fontSize: 18, color: COLORS.textGreen, marginBottom: 35 },
  
  otpDisplayContainer: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    marginBottom: 20 
  },
  otpBox: { 
    width: 48, 
    height: 55, 
    backgroundColor: COLORS.boxBg, 
    borderRadius: 10, 
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent'
  },
  activeOtpBox: {
    borderColor: COLORS.activeBoxBorder,
  },
  otpText: {
    color: COLORS.boxText, 
    fontSize: 24, 
    fontWeight: 'bold'
  },
  hiddenInput: {
    position: 'absolute',
    width: 1,
    height: 1,
    opacity: 0,
  },
  verifyBtn: { backgroundColor: COLORS.buttonYellow, paddingVertical: 18, borderRadius: 8, alignItems: 'center', marginBottom: 30 },
  verifyBtnText: { color: COLORS.buttonText, fontSize: 18, fontWeight: 'bold' },
  backLink: { flexDirection: 'row', alignItems: 'center' },
  backLinkText: { color: COLORS.textGreen, fontSize: 18, marginLeft: 10 },
  errorText: { color: COLORS.errorRed, fontSize: 14, marginBottom: 15, textAlign: 'center', fontWeight: '500' }, 
});

export default AuthVerifyScreen;