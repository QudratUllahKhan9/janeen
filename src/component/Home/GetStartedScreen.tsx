import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView, TextInput, StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

// React Native CLI Icon Imports
import Feather from 'react-native-vector-icons/Feather';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

// ==========================================
// SCREEN 1: Welcome Screen
// ==========================================
const WelcomeScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={welcomeStyles.container}>
      <ScrollView contentContainerStyle={welcomeStyles.scrollContainer}>
        
        {/* Header Section */}
        <View style={welcomeStyles.headerContainer}>
          <Text style={welcomeStyles.welcomeText}>Welcome to Janeen</Text>
          <Text style={welcomeStyles.subtitleText}>Choose how you'd like to continue</Text>
        </View>

        {/* Buttons Section */}
        <View style={welcomeStyles.buttonsContainer}>
          
          <TouchableOpacity style={welcomeStyles.primaryButton} activeOpacity={0.8} onPress={() => navigation.navigate('SignInScreen')}>
            <View style={welcomeStyles.buttonLeftContent}>
              <Feather name="user" size={24} color="#FFF" style={welcomeStyles.iconStyle} />
              <View>
                <Text style={welcomeStyles.primaryButtonTitle}>Sign In / Register</Text>
                <Text style={welcomeStyles.primaryButtonSubtitle}>Full access to all features</Text>
              </View>
            </View>
            <Feather name="chevron-right" size={24} color="#FFF" />
          </TouchableOpacity>

          {/* SECONDARY BUTTON WITH NAVIGATION */}
          <TouchableOpacity 
            style={welcomeStyles.secondaryButton} 
            activeOpacity={0.8}
            onPress={() => navigation.navigate('SelectStage')} // Yahan click event lagaya hai
          >
            <View style={welcomeStyles.buttonLeftContent}>
              <Feather name="eye" size={24} color="#00796B" style={welcomeStyles.iconStyle} />
              <Text style={welcomeStyles.secondaryButtonTitle}>Continue as Guest</Text>
            </View>
            <Feather name="chevron-right" size={24} color="#00796B" />
          </TouchableOpacity>

        </View>

        {/* Bottom Card Section */}
        <View style={welcomeStyles.bottomCard}>
          <Text style={welcomeStyles.cardTitle}>Guest Access Includes:</Text>

          <View style={welcomeStyles.featureList}>
            <View style={welcomeStyles.featureItem}>
              <MaterialCommunityIcons name="stethoscope" size={24} color="#16A085" style={welcomeStyles.featureIcon} />
              <Text style={welcomeStyles.featureText}>Telehealth Consultations</Text>
            </View>

            <View style={welcomeStyles.featureItem}>
              <Feather name="phone-call" size={22} color="#16A085" style={welcomeStyles.featureIcon} />
              <Text style={welcomeStyles.featureText}>Emergency & Places (E/P)</Text>
            </View>

            <View style={welcomeStyles.featureItem}>
              <Feather name="map-pin" size={22} color="#16A085" style={welcomeStyles.featureIcon} />
              <Text style={welcomeStyles.featureText}>Nearby Hospitals & Clinics</Text>
            </View>
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};

// ==========================================
// SCREEN 2: Select Stage Screen
// ==========================================
const COLORS = {
  background: '#F2FAF6',
  headerLangBg: '#A5BEA1',
  langText: 'white',
  backArrowIcon: '#0A9D6A',
  white: 'white',
  title: '#1A535C',
  subtitle: '#666',
  searchInputBg: '#D4F6DC',
  searchIcon: 'gray',
  searchButtonBg: '#0A9D6A',
  searchButtonText: 'white',
  quickStageCardBg: '#F1FAF6',
  quickStageIcon: '#0A9D6A',
  quickStageText: '#333',
  dividerLine: '#0A9D6A',
};

const QuickStageCard = ({ iconSet: IconSet, iconName, label, customIconStyle }) => (
  <View style={stageStyles.quickStageCard}>
    {IconSet && iconName && (
      <IconSet name={iconName} size={36} color={COLORS.quickStageIcon} style={[stageStyles.quickStageIcon, customIconStyle]} />
    )}
    <Text style={stageStyles.quickStageLabel}>{label}</Text>
  </View>
);

const SelectStageScreen = ({ navigation }) => {
  const quickStagesData = [
    { id: '1', iconSet: Ionicons, iconName: 'heart-outline', label: 'Pre-pregnancy' },
    { id: '2', iconSet: Ionicons, iconName: 'happy-outline', label: 'Pregnancy' },
    { id: '3', iconSet: MaterialIcons, iconName: 'child-care', label: 'Infants' },
    { id: '4', iconSet: Ionicons, iconName: 'people-outline', label: 'Toddlers' },
    { id: '5', iconSet: MaterialCommunityIcons, iconName: 'building-block', label: 'Children', customIconStyle: { transform: [{ rotate: '-15deg' }] } },
    { id: '6', iconSet: Ionicons, iconName: 'person-outline', label: 'Teenagers (11–18 years)' },
  ];

  return (
    <View style={stageStyles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      <View style={stageStyles.header}>
        <TouchableOpacity style={stageStyles.langButton} activeOpacity={0.7}>
          <Text style={stageStyles.langText}>Select Language</Text>
          <Ionicons name="chevron-down" size={16} color={COLORS.langText} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={stageStyles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* BACK BUTTON WITH NAVIGATION */}
        <View style={stageStyles.backArrowContainer}>
          <TouchableOpacity 
            style={stageStyles.backArrowCard} 
            activeOpacity={0.7}
            onPress={() => navigation.goBack()} // Wapas pichli screen par jane ke liye
          >
            <Ionicons name="arrow-back" size={24} color={COLORS.backArrowIcon} />
          </TouchableOpacity>
        </View>

        <Text style={stageStyles.title}>Select your child's age or pregnancy stage</Text>
        <Text style={stageStyles.subtitle}>We'll provide guidance tailored to this stage</Text>

        <View style={stageStyles.searchCard}>
          <View style={stageStyles.searchFieldContainer}>
            <Ionicons name="search" size={20} color={COLORS.searchIcon} style={stageStyles.searchIcon} />
            <TextInput placeholder="Type age, symptoms, or p" style={stageStyles.searchInput} placeholderTextColor={COLORS.searchIcon} />
          </View>
          <TouchableOpacity style={stageStyles.searchButton} activeOpacity={0.7}>
            <Text style={stageStyles.searchButtonText}>Search</Text>
          </TouchableOpacity>
        </View>

        <View style={stageStyles.dividerContainer}>
          <Text style={stageStyles.dividerText}>Or choose a quick stage</Text>
          <View style={stageStyles.dividerLine} />
        </View>

        {quickStagesData.map(item => (
          <QuickStageCard key={item.id} {...item} />
        ))}

        <View style={stageStyles.bottomBar} />
      </ScrollView>
    </View>
  );
};

// ==========================================
// APP NAVIGATOR SETUP
// ==========================================
const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      {/* headerShown: false se upar wali default navigation bar hide ho jayegi */}
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        <Stack.Screen name="SelectStage" component={SelectStageScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// ==========================================
// STYLES
// ==========================================
const welcomeStyles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#E9F9F0' },
  scrollContainer: { flexGrow: 1, paddingTop: 40 },
  headerContainer: { alignItems: 'center', paddingHorizontal: 20, marginBottom: 40 },
  welcomeText: { fontSize: 32, fontWeight: 'bold', color: '#A04000', marginBottom: 10, textAlign: 'center' },
  subtitleText: { fontSize: 16, color: '#00796B', textAlign: 'center' },
  buttonsContainer: { paddingHorizontal: 20, marginBottom: 40 },
  primaryButton: { backgroundColor: '#16A085', borderRadius: 12, paddingVertical: 16, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4 },
  buttonLeftContent: { flexDirection: 'row', alignItems: 'center' },
  iconStyle: { marginRight: 15 },
  primaryButtonTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold', marginBottom: 4 },
  primaryButtonSubtitle: { color: '#FFF', fontSize: 14, opacity: 0.9 },
  secondaryButton: { backgroundColor: '#FFF', borderRadius: 12, paddingVertical: 20, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderWidth: 1, borderColor: '#B2DFDB' },
  secondaryButtonTitle: { color: '#00796B', fontSize: 18, fontWeight: 'bold' },
  bottomCard: { flex: 1, backgroundColor: '#FFF', borderTopLeftRadius: 30, borderTopRightRadius: 30, paddingHorizontal: 30, paddingTop: 30, paddingBottom: 40 },
  cardTitle: { fontSize: 18, fontWeight: 'bold', color: '#A04000', marginBottom: 20 },
  featureList: { marginTop: 10 },
  featureItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  featureIcon: { marginRight: 15 },
  featureText: { fontSize: 16, color: '#00796B' },
});

const stageStyles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { paddingTop: 10, paddingHorizontal: 15, flexDirection: 'row', justifyContent: 'flex-end', position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10 },
  langButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.headerLangBg, paddingVertical: 8, paddingHorizontal: 15, borderRadius: 8 },
  langText: { color: COLORS.langText, fontWeight: '500', marginRight: 10, fontSize: 15 },
  scrollContent: { paddingTop: 70, paddingHorizontal: 20, paddingBottom: 40 },
  backArrowContainer: { alignItems: 'center', marginVertical: 20 },
  backArrowCard: { backgroundColor: COLORS.white, padding: 15, borderRadius: 12, elevation: 3, shadowColor: '#000', shadowOpacity: 0.1, shadowOffset: { width: 0, height: 2 }, shadowRadius: 5 },
  title: { fontSize: 26, fontWeight: 'bold', color: COLORS.title, textAlign: 'center', marginBottom: 10, lineHeight: 34 },
  subtitle: { fontSize: 16, color: COLORS.subtitle, textAlign: 'center', marginBottom: 30, lineHeight: 22 },
  searchCard: { backgroundColor: COLORS.white, borderRadius: 20, padding: 20, marginBottom: 30, elevation: 4, shadowColor: '#000', shadowOpacity: 0.15, shadowOffset: { width: 0, height: 4 }, shadowRadius: 8 },
  searchFieldContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.searchInputBg, borderRadius: 12, marginBottom: 15, paddingHorizontal: 15 },
  searchIcon: { marginRight: 10 },
  searchInput: { flex: 1, paddingVertical: 12, fontSize: 16, color: '#000' },
  searchButton: { backgroundColor: COLORS.searchButtonBg, paddingVertical: 15, borderRadius: 12, alignItems: 'center' },
  searchButtonText: { color: COLORS.searchButtonText, fontSize: 18, fontWeight: '600' },
  dividerContainer: { alignItems: 'center', marginVertical: 20 },
  dividerText: { fontSize: 22, fontWeight: '600', color: COLORS.title, textAlign: 'center', marginBottom: 5 },
  dividerLine: { height: 3, backgroundColor: COLORS.dividerLine, width: 60, borderRadius: 2, marginTop: 5 },
  quickStageCard: { backgroundColor: COLORS.quickStageCardBg, borderWidth: 1, borderColor: '#E6E6E6', borderRadius: 20, paddingVertical: 25, paddingHorizontal: 20, alignItems: 'center', justifyContent: 'center', marginVertical: 10 },
  quickStageIcon: { marginBottom: 15 },
  quickStageLabel: { fontSize: 18, fontWeight: '500', color: COLORS.quickStageText, textAlign: 'center' },
  bottomBar: { height: 4, backgroundColor: COLORS.dividerLine, width: 40, alignSelf: 'center', borderRadius: 2, marginTop: 15 },
});