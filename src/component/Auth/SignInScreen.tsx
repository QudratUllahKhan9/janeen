import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  TextInput,
  StatusBar,
  ActivityIndicator
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Feather from 'react-native-vector-icons/Feather';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';

const COLORS = {
  background: '#F2FAF6',
  headerText: '#694931',
  label: '#407B5E',
  inputBg: '#D5F2CD',
  inputBorder: '#B5E1AF',
  placeholder: '#8FB89A',
  primaryBtn: '#72A476',
  activeCardBg: '#94DD96',
  activeCardBorder: '#5E9E60',
  inactiveCardBg: '#F2FAF6',
  inactiveCardBorder: '#C0D5C1',
  white: '#FFFFFF',
  errorRed: '#D32F2F', 
};

// ==========================================
// SELECTION CARD COMPONENT
// ==========================================
const SelectionCard = ({ type, icon, iconSet: IconSet, accountType, setAccountType, disabled }) => {
  const isActive = accountType === type;
  return (
    <TouchableOpacity
      disabled={disabled}
      style={[
        styles.selectionCard,
        isActive ? styles.activeCard : styles.inactiveCard,
        disabled && { opacity: 0.5 }
      ]}
      onPress={() => setAccountType(type)}
      activeOpacity={0.7}
    >
      <IconSet name={icon} size={28} color="#000" style={styles.cardIcon} />
      <Text style={styles.cardText}>{type}</Text>
    </TouchableOpacity>
  );
};

// ==========================================
// MAIN SCREEN COMPONENT
// ==========================================
const SignInScreen = ({ navigation }) => {
  const [accountType, setAccountType] = useState('Woman');
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(''); 
  const isMounted = useRef(true);

  useEffect(() => {
    return () => { isMounted.current = false; };
  }, []);

  const handleLogin = async () => {
    setErrorMessage(''); 
    if (!email.trim() || !password.trim()) {
      setErrorMessage("Please enter both email and password.");
      return;
    }
    setIsLoading(true);
    try {
      const BASE_URL = `http://10.57.233.21:8080`;
      let endpoint = `${BASE_URL}/api/v1/users/adult/loginUser`;

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password: password })
      });

      const resData = await response.json().catch(() => ({}));

      if (response.ok && resData?.data) {
        const { token, user } = resData.data;
        await AsyncStorage.setItem('token', String(token));
        if (isMounted.current) {
          setIsLoading(false);
          navigation.replace('ProfileDashboardScreen', { 
            user: { ...user, role: 'adult', gender: 'female' } 
          }); 
        }
      } else {
        if (isMounted.current) {
          setIsLoading(false);
          setErrorMessage(resData?.message || "Invalid email or password");
        }
      }
    } catch (error) {
      if (isMounted.current) {
        setIsLoading(false);
        setErrorMessage("Network error. Please check your connection.");
      }
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={28} color={COLORS.label} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Sign In</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={styles.label}>Account Type</Text>
        <View style={styles.cardsContainer}>
          <SelectionCard type="Woman" icon="person-outline" iconSet={Ionicons} accountType={accountType} setAccountType={setAccountType} disabled={false} />
          <SelectionCard type="Man" icon="person-outline" iconSet={Ionicons} accountType={accountType} setAccountType={setAccountType} disabled={true} />
          <SelectionCard type="Child" icon="baby-face-outline" iconSet={MaterialCommunityIcons} accountType={accountType} setAccountType={setAccountType} disabled={true} />
        </View>

        <Text style={styles.label}>Email</Text>
        <View style={styles.inputContainer}>
          <Feather name="mail" size={20} color={COLORS.placeholder} style={styles.inputIconLeft} />
          <TextInput
            style={styles.input}
            placeholder="Enter your email"
            placeholderTextColor={COLORS.placeholder}
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={(text) => { setEmail(text); setErrorMessage(''); }}
          />
        </View>

        <Text style={styles.label}>Password</Text>
        <View style={styles.inputContainer}>
          <TextInput
            style={[styles.input, { paddingLeft: 15 }]}
            placeholder="Enter your password"
            placeholderTextColor={COLORS.placeholder}
            secureTextEntry={!showPassword}
            value={password}
            onChangeText={(text) => { setPassword(text); setErrorMessage(''); }}
          />
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.inputIconRight}>
            <Feather name={showPassword ? "eye" : "eye-off"} size={20} color={COLORS.headerText} />
          </TouchableOpacity>
        </View>

        {errorMessage ? <Text style={styles.errorText}>{errorMessage}</Text> : null}

        <TouchableOpacity style={styles.signInBtn} activeOpacity={0.8} onPress={handleLogin} disabled={isLoading}>
          {isLoading ? <ActivityIndicator color={COLORS.white} size="small" /> : <Text style={styles.signInBtnText}>Sign In</Text>}
        </TouchableOpacity>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Don't have an account? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('RegisterScreen')}>
            <Text style={styles.registerText}>Register here</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingTop: 20, paddingBottom: 10 },
  headerTitle: { fontSize: 26, fontWeight: 'bold', color: COLORS.headerText, marginLeft: 20 },
  scrollContent: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 40 },
  label: { fontSize: 16, color: COLORS.label, marginBottom: 10, fontWeight: '500' },
  cardsContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 25 },
  selectionCard: { flex: 1, paddingVertical: 15, alignItems: 'center', borderRadius: 12, borderWidth: 1, marginHorizontal: 5 },
  activeCard: { backgroundColor: COLORS.activeCardBg, borderColor: COLORS.activeCardBorder },
  inactiveCard: { backgroundColor: COLORS.inactiveCardBg, borderColor: COLORS.inactiveCardBorder },
  cardIcon: { marginBottom: 5 },
  cardText: { fontSize: 16, fontWeight: '600', color: '#000' },
  inputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.inputBg, borderRadius: 12, borderWidth: 1, borderColor: COLORS.inputBorder, marginBottom: 20 },
  inputIconLeft: { paddingLeft: 15, paddingRight: 10 },
  inputIconRight: { paddingHorizontal: 15 },
  input: { flex: 1, paddingVertical: 15, fontSize: 16, color: '#000' },
  errorText: { color: COLORS.errorRed, fontSize: 14, marginBottom: 10, textAlign: 'center', fontWeight: '500' },
  signInBtn: { backgroundColor: COLORS.primaryBtn, borderRadius: 12, paddingVertical: 18, alignItems: 'center', marginTop: 5, marginBottom: 20 },
  signInBtnText: { color: COLORS.white, fontSize: 18, fontWeight: 'bold' },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 10 },
  footerText: { fontSize: 16, color: COLORS.label },
  registerText: { fontSize: 16, color: COLORS.primaryBtn, fontWeight: 'bold' }
});

export default SignInScreen;