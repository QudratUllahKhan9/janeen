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

const COLORS = {
  background: '#F2FAF6',
  headerText: '#694931',
  label: '#004D40', 
  inputBg: '#DDF4D6',
  inputBorder: '#C5E1A5',
  placeholder: '#9E9E9E',
  primaryBtn: '#81B385',
  activeCardBg: '#9CCC65',
  activeCardBorder: '#7CB342',
  inactiveCardBg: '#F2FAF6',
  inactiveCardBorder: '#C5E1A5',
  white: '#FFFFFF',
  dropdownItemBg: '#C5E1A5',
  dropdownItemHover: '#1E67C8', 
  errorRed: '#D32F2F', // ✅ Error color added
};

// ==========================================
// SEPARATED UI COMPONENTS
// ==========================================
const SelectionCard = ({ type, icon, iconSet: IconSet, gender, onSelect }) => {
  const isActive = gender === type;
  return (
    <TouchableOpacity
      style={[styles.selectionCard, isActive ? styles.activeCard : styles.inactiveCard]}
      onPress={() => onSelect(type)}
      activeOpacity={0.7}
    >
      <IconSet name={icon} size={28} color="#000" style={styles.cardIcon} />
      <Text style={styles.cardText}>{type}</Text>
    </TouchableOpacity>
  );
};

const CustomInput = ({ label, placeholder, icon, iconSet: IconSet, isPassword = false, value, onChangeText, keyboardType = 'default' }) => (
  <View style={styles.inputWrapper}>
    <Text style={styles.label}>{label}</Text>
    <View style={styles.inputContainer}>
      {IconSet && icon && (
        <IconSet name={icon} size={20} color={COLORS.placeholder} style={styles.inputIconLeft} />
      )}
      <TextInput
        style={[styles.input, !(IconSet && icon) && { paddingLeft: 15 }]}
        placeholder={placeholder}
        placeholderTextColor={COLORS.placeholder}
        secureTextEntry={isPassword}
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType}
        autoCapitalize="none"
      />
    </View>
  </View>
);

const CustomDropdown = ({ label, value, options, onSelect, visible, setVisible }) => (
  <View style={styles.inputWrapper}>
    <Text style={styles.label}>{label}</Text>
    <TouchableOpacity 
      style={[styles.inputContainer, styles.dropdown, visible && styles.dropdownOpen]}
      onPress={() => setVisible(!visible)}
      activeOpacity={0.8}
    >
      <Text style={styles.inputText}>{value}</Text>
      <Feather name={visible ? "chevron-up" : "chevron-down"} size={24} color="#000" />
    </TouchableOpacity>
    
    {visible && (
      <View style={styles.dropdownList}>
        {options.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={[styles.dropdownItem, value === item && styles.activeDropdownItem]}
            onPress={() => {
              onSelect(item);
              setVisible(false);
            }}
          >
            <Text style={[styles.dropdownItemText, value === item && styles.activeDropdownItemText]}>{item}</Text>
          </TouchableOpacity>
        ))}
      </View>
    )}
  </View>
);

// ==========================================
// MAIN SCREEN
// ==========================================
const RegisterScreen = ({ navigation }) => {
  const isMounted = useRef(true);

  useEffect(() => {
    return () => {
      isMounted.current = false;
    };
  }, []);

  const [gender, setGender] = useState('Female');
  const [agreeTerms, setAgreeTerms] = useState(false);

  // States for Inputs
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [age, setAge] = useState('');
  const [pregnancyDate, setPregnancyDate] = useState('');
  const [birthDate, setBirthDate] = useState('');
  
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(''); // ✅ Inline Error State

  // Dropdown States
  const [maritalStatus, setMaritalStatus] = useState('Select');
  const [showMaritalDropdown, setShowMaritalDropdown] = useState(false);
  
  const [stage, setStage] = useState('Select Stage');
  const [showStageDropdown, setShowStageDropdown] = useState(false);
  
  const [trimester, setTrimester] = useState('Select Trimester');
  const [showTrimesterDropdown, setShowTrimesterDropdown] = useState(false);

  const [childAgeGroup, setChildAgeGroup] = useState('Select');
  const [showChildAgeDropdown, setShowChildAgeDropdown] = useState(false);

  const [maleStatus, setMaleStatus] = useState('Select Status');
  const [showMaleStatusDropdown, setShowMaleStatusDropdown] = useState(false);

  // Handle Gender Change
  const handleGenderSelect = (selectedGender) => {
    setGender(selectedGender);
    setMaritalStatus('Select');
    setStage('Select Stage');
    setTrimester('Select Trimester');
    setMaleStatus('Select Status');
    setChildAgeGroup('Select');
    setErrorMessage(''); // Clear errors on tab change
  };

  // ==========================================
  // SEND VERIFICATION CODE LOGIC (REAL API)
  // ==========================================
  const handleRegister = async () => {
    setErrorMessage(''); // Reset previous errors

    // ✅ Using inline errors instead of Alerts
    if (!name || !email || !phone || !password) {
      setErrorMessage('Please fill all required fields');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMessage('Passwords do not match');
      return;
    }
    if (!agreeTerms) {
      setErrorMessage('Please agree to terms and conditions');
      return;
    }

    setIsLoading(true);

    try {
      const BASE_URL = `http://10.57.233.21:8080`; 
      let endpoint = "";
      let payload = {};
      let redirectTo = "";

      if (gender === 'Child') {
        endpoint = `${BASE_URL}/api/v1/users/child/createChild`;
        redirectTo = "SignInScreen"; 
        payload = {
          name: name,
          email: email,
          password: password,
          gender: "Child",
          category: childAgeGroup !== 'Select' ? childAgeGroup : "", 
          role: "child",
          birthDate: birthDate,
        };
      } else {
        endpoint = `${BASE_URL}/api/v1/auth/send-verification-code`;
        redirectTo = "AuthVerifyScreen"; 
        payload = {
          username: name,
          email: email,
          password: password,
          phone_number: phone,
          gender: gender,
          maritalStatus: maritalStatus === 'Select' ? "" : maritalStatus,
          pregnancyStage: stage === 'Select Stage' ? "" : stage,
          trimester: trimester === 'Select Trimester' ? "" : trimester,
          fatherStatus: maleStatus === 'Select Status' ? "" : maleStatus,
          age: age,
        };

        if (gender === "Female" && stage === "Pregnancy") {
          payload.pregnancyStartDate = pregnancyDate;
        }
      }

      const cleanPayload = Object.fromEntries(
        Object.entries(payload).filter(([_, v]) => v !== "" && v !== null && v !== undefined)
      );

      console.log('Sending Real API Payload:', cleanPayload);

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(cleanPayload)
      });

      const resData = await response.json().catch(() => ({}));

      if (response.ok) { 
        if (isMounted.current) {
          setIsLoading(false);
          // ✅ Direct Navigation (No Alert needed, Verify screen automatically asks for OTP)
          navigation.navigate(redirectTo, { payloadData: cleanPayload });
        }
      } else {
        if (isMounted.current) {
          setIsLoading(false);
          setErrorMessage(resData.message || 'Failed to send code or create account.');
        }
      }

    } catch (error) {
      console.error('Network Error:', error);
      if (isMounted.current) {
        setIsLoading(false);
        setErrorMessage('Network error. Please check your connection or server.');
      }
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation?.goBack()}>
          <Ionicons name="arrow-back" size={28} color={COLORS.label} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Create Account</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        <Text style={styles.label}>Select Gender</Text>
        <View style={styles.cardsContainer}>
          <SelectionCard type="Female" icon="person-outline" iconSet={Ionicons} gender={gender} onSelect={handleGenderSelect} />
          <SelectionCard type="Male" icon="person-outline" iconSet={Ionicons} gender={gender} onSelect={handleGenderSelect} />
          <SelectionCard type="Child" icon="baby-face-outline" iconSet={MaterialCommunityIcons} gender={gender} onSelect={handleGenderSelect} />
        </View>

        {/* ... All custom inputs ... */}
        <CustomInput label="Full Name" placeholder="Enter your full name" icon="user-plus" iconSet={Feather} value={name} onChangeText={(t) => {setName(t); setErrorMessage('');}} />
        <CustomInput label="Email" placeholder="Enter your email" icon="mail" iconSet={Feather} value={email} onChangeText={(t) => {setEmail(t); setErrorMessage('');}} keyboardType="email-address" />
        <CustomInput label="Phone Number" placeholder="Enter your phone number" icon="phone" iconSet={Feather} value={phone} onChangeText={(t) => {setPhone(t); setErrorMessage('');}} keyboardType="phone-pad" />
        <CustomInput label="Password" placeholder="Enter password" isPassword={true} value={password} onChangeText={(t) => {setPassword(t); setErrorMessage('');}} />
        <CustomInput label="Confirm Password" placeholder="Re-enter password" isPassword={true} value={confirmPassword} onChangeText={(t) => {setConfirmPassword(t); setErrorMessage('');}} />

        {gender === 'Child' && (
          <View>
            <CustomDropdown 
              label="Select Age Group"
              value={childAgeGroup}
              options={['Newborn (0–12 months)', 'Toddler (1–3 years)', 'Preschooler (3–5 years)', 'School Age (6–12 years)', 'Teen (13–17 years)', 'Young Adult (18–21 years)']}
              visible={showChildAgeDropdown}
              setVisible={setShowChildAgeDropdown}
              onSelect={setChildAgeGroup}
            />
            <CustomInput label="Birth Date" placeholder="YYYY-MM-DD" icon="calendar" iconSet={Feather} value={birthDate} onChangeText={setBirthDate} />
          </View>
        )}

        {gender !== 'Child' && (
          <CustomDropdown 
            label="Marital Status"
            value={maritalStatus}
            options={['Married', 'Unmarried']}
            visible={showMaritalDropdown}
            setVisible={setShowMaritalDropdown}
            onSelect={(val) => {
              setMaritalStatus(val);
              if(val === 'Unmarried'){
                  setStage('Select Stage');
                  setTrimester('Select Trimester');
                  setMaleStatus('Select Status'); 
              }
            }}
          />
        )}

        {gender === 'Female' && (maritalStatus === 'Married' || maritalStatus === 'Unmarried') && (
          <View>
            <CustomInput label="Age" placeholder="Enter your age" value={age} onChangeText={setAge} keyboardType="numeric" />

            {maritalStatus === 'Married' && (
              <View>
                <CustomDropdown 
                  label="Stage"
                  value={stage}
                  options={['Pre Pregnancy', 'Pregnancy', 'Post Pregnancy']}
                  visible={showStageDropdown}
                  setVisible={setShowStageDropdown}
                  onSelect={(val) => {
                    setStage(val);
                    if(val !== 'Pregnancy'){
                      setTrimester('Select Trimester');
                    }
                  }}
                />

              {stage === 'Pregnancy' && (
    <View>
      <CustomDropdown 
        label="Trimester"
        // UI mein saaf dikhane ke liye hum wapas capital format dikhayenge
        value={
          trimester === 'trimester-1' ? 'Trimester 1' : 
          trimester === 'trimester-2' ? 'Trimester 2' : 
          trimester === 'trimester-3' ? 'Trimester 3' : 
          trimester
        }
        options={['Trimester 1', 'Trimester 2', 'Trimester 3']}
        visible={showTrimesterDropdown}
        setVisible={setShowTrimesterDropdown}
        onSelect={(selectedVal) => {
          // Backend ke exact enum format ke hisaab se state set karna
          if (selectedVal === 'Trimester 1') {
            setTrimester('trimester-1'); 
          } else if (selectedVal === 'Trimester 2') {
            setTrimester('trimester-2');
          } else if (selectedVal === 'Trimester 3') {
            setTrimester('trimester-3');
          } else {
            setTrimester(selectedVal);
          }
        }}
      />
      <CustomInput 
        label="Pregnancy Start Date" 
        placeholder="YYYY-MM-DD" 
        icon="calendar" 
        iconSet={Feather} 
        value={pregnancyDate} 
        onChangeText={setPregnancyDate} 
      />
    </View>
  )}
              </View>
            )}
          </View>
        )}

        {gender === 'Male' && (maritalStatus === 'Married' || maritalStatus === 'Unmarried') && (
          <View>
            <CustomInput label="Age" placeholder="Enter your age" value={age} onChangeText={setAge} keyboardType="numeric" />

            {maritalStatus === 'Married' && (
              <CustomDropdown 
                label="Male Status"
                value={maleStatus}
                options={['Father', 'Planning to be Father']}
                visible={showMaleStatusDropdown}
                setVisible={setShowMaleStatusDropdown}
                onSelect={setMaleStatus}
              />
            )}
          </View>
        )}

        <TouchableOpacity 
          style={styles.checkboxContainer} 
          activeOpacity={0.8}
          onPress={() => {setAgreeTerms(!agreeTerms); setErrorMessage('');}}
        >
          <MaterialCommunityIcons 
            name={agreeTerms ? "checkbox-marked" : "checkbox-blank-outline"} 
            size={24} 
            color={COLORS.label} 
          />
          <Text style={styles.termsText}>
            I agree to the <Text style={styles.termsLink}>Terms of Service</Text> and <Text style={styles.termsLink}>Privacy Policy</Text>
          </Text>
        </TouchableOpacity>

        {/* ✅ INLINE ERROR MESSAGE DISPLAY */}
        {errorMessage ? (
          <Text style={styles.errorText}>{errorMessage}</Text>
        ) : null}

        <TouchableOpacity 
          style={styles.submitBtn} 
          activeOpacity={0.8}
          onPress={handleRegister}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color={COLORS.white} />
          ) : (
            <Text style={styles.submitBtnText}>Create Account</Text>
          )}
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingTop: 20, paddingBottom: 10 },
  headerTitle: { fontSize: 26, fontWeight: 'bold', color: COLORS.headerText, marginLeft: 20 },
  scrollContent: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 40 },
  label: { fontSize: 16, color: COLORS.label, marginBottom: 8, fontWeight: '600' },
  cardsContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  selectionCard: { flex: 1, paddingVertical: 15, alignItems: 'center', borderRadius: 12, borderWidth: 1, marginHorizontal: 5 },
  activeCard: { backgroundColor: COLORS.activeCardBg, borderColor: COLORS.activeCardBorder },
  inactiveCard: { backgroundColor: COLORS.inactiveCardBg, borderColor: COLORS.inactiveCardBorder },
  cardIcon: { marginBottom: 5 },
  cardText: { fontSize: 16, fontWeight: '600', color: '#000' },
  inputWrapper: { marginBottom: 15 },
  inputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.inputBg, borderRadius: 12, borderWidth: 1, borderColor: COLORS.inputBorder },
  inputIconLeft: { paddingLeft: 15, paddingRight: 10 },
  input: { flex: 1, paddingVertical: 14, fontSize: 16, color: '#000' },
  dropdown: { paddingVertical: 15, paddingHorizontal: 15, justifyContent: 'space-between' },
  dropdownOpen: { borderBottomLeftRadius: 0, borderBottomRightRadius: 0, borderBottomWidth: 0 },
  inputText: { fontSize: 16, color: '#000' },
  dropdownList: { backgroundColor: COLORS.inputBg, borderWidth: 1, borderColor: COLORS.inputBorder, borderTopWidth: 0, borderBottomLeftRadius: 12, borderBottomRightRadius: 12, overflow: 'hidden' },
  dropdownItem: { paddingVertical: 12, paddingHorizontal: 15, backgroundColor: COLORS.inputBg },
  activeDropdownItem: { backgroundColor: COLORS.dropdownItemHover },
  dropdownItemText: { fontSize: 16, color: '#000' },
  activeDropdownItemText: { color: COLORS.white },
  checkboxContainer: { flexDirection: 'row', alignItems: 'flex-start', marginTop: 10, marginBottom: 25 },
  termsText: { flex: 1, marginLeft: 10, fontSize: 14, color: COLORS.label, lineHeight: 20 },
  termsLink: { fontWeight: 'bold', color: COLORS.label },
  errorText: { color: COLORS.errorRed, fontSize: 14, marginBottom: 15, textAlign: 'center', fontWeight: '500' }, // ✅ Error Style
  submitBtn: { backgroundColor: COLORS.primaryBtn, borderRadius: 12, paddingVertical: 18, alignItems: 'center' },
  submitBtnText: { color: COLORS.white, fontSize: 18, fontWeight: 'bold' },
});

export default RegisterScreen;