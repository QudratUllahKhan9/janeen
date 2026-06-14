import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  useWindowDimensions,
  SafeAreaView,
  ScrollView,
  TextInput,
  StatusBar,
  Image
} from 'react-native';

// Navigation Imports
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack'; // Hum native-stack use karenge kyunke aapne install kiya hai

// React Native CLI Icon Imports
import Feather from 'react-native-vector-icons/Feather';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import SignInScreen from './src/component/Auth/SignInScreen';
import RegisterScreen from './src/component/Auth/RegisterScreen';
import GuestDashboardScreen from './src/component/GuestDashboardScreen/GuestDashboardScreen';
import TelehealthScreen from './src/component/TelehealthScreen/TelehealthScreen';
import EmergencyScreen from './src/component/EmergencyScreen/EmergencyScreen';
import ChatScreen from './src/component/ChatScreen/ChatScreen';
import ProfileDashboardScreen from './src/component/ProfileDashboardScreen/ProfileDashboardScreen';
import AuthVerifyScreen from './src/component/Auth/AuthVerifyScreen';
import AddChild from './src/component/ProfileDashboardScreen/AddChild'
import Notifications from './src/component/notification/Notifications';
import OvulationCalculator from './src/component/ProfileDashboardScreen/OvulationCalculator';
// import BlogScreen from './src/component/ProfileDashboardScreen/BlogsScreen';
import BlogsScreen from './src/component/ProfileDashboardScreen/BlogsScreen';
// --- Colors Theme ---
const COLORS = {
  background: '#F1F4EF',
  primaryGreen: '#6CA672',
  darkBrown: '#694931',
  textGreen: '#5A8D6E',
  lightGreen: '#C6D6C7',
  white: '#FFFFFF',
  stageHeaderLangBg: '#A5BEA1',
  stageBackArrowIcon: '#0A9D6A',
  stageTitle: '#1A535C',
  stageSubtitle: '#666',
  stageSearchInputBg: '#D4F6DC',
  stageSearchIcon: 'gray',
  stageSearchButtonBg: '#0A9D6A',
  stageQuickStageCardBg: '#F1FAF6',
  stageQuickStageIcon: '#0A9D6A',
  stageQuickStageText: '#333',
  stageDividerLine: '#0A9D6A',
};

// --- Onboarding Data ---
const slides = [
  {
    id: '1',
    title: 'Welcome to Janeen',
    subtitle: 'Your comprehensive companion',
    description: "From pregnancy to childhood, we're here to support every stage of your family's journey.",
    icon: '👶',
  },
  {
    id: '2',
    title: 'Expert Consultations',
    subtitle: 'Connect with professionals',
    description: 'Get instant access to qualified doctors and specialists through our telehealth platform.',
    icon: '🩺',
  },
  {
    id: '3',
    title: 'Emergency Support',
    subtitle: 'Help when you need it most',
    description: 'Quick access to emergency services and nearby facilities with GPS navigation.',
    icon: '📞',
  },
  {
    id: '4',
    title: 'Personalized Care',
    subtitle: "Tailored to your family's needs",
    description: 'Customized health tracking, milestones, and guidance for every family member.',
    icon: '👥',
  },
];

// ==========================================
// 1. SPLASH SCREEN
// ==========================================
const SplashScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.splashContent}>
        <View style={styles.logoContainer}>
          <Image
            source={require('./src/component/assets/mylogo.png')} // 👈 Aapki image ka sahi path
            style={{width:100,height:100}}
          />
          <Text style={styles.logoText}>Janeen</Text>
        </View>

        <Text style={styles.splashTitle}>Seed to the{'\n'}harvest</Text>
        <Text style={styles.splashArabic}>من البذرة إلى الحصاد</Text>

        <TouchableOpacity
          style={styles.startButton}
          activeOpacity={0.8}
          onPress={() => navigation.replace('Onboarding')}
        >
          <Text style={styles.startButtonText}>Start Your Journey  →</Text>
        </TouchableOpacity>

        <View style={styles.bottomDot} />
      </View>
    </SafeAreaView>
  );
};

// ==========================================
// 2. ONBOARDING SCREEN
// ==========================================
const OnboardingScreen = ({ navigation }) => {
  const { width } = useWindowDimensions();
  const [currentIndex, setCurrentIndex] = useState(0);
  const slidesRef = useRef(null);

  const viewableItemsChanged = useRef(({ viewableItems }) => {
    if (viewableItems[0]) {
      setCurrentIndex(viewableItems[0].index);
    }
  }).current;

  const viewConfig = useRef({ viewAreaCoveragePercentThreshold: 50 }).current;

  const scrollToNext = () => {
    if (currentIndex < slides.length - 1) {
      slidesRef.current.scrollToIndex({ index: currentIndex + 1 });
    } else {
      // ✅ Ab yeh Welcome Screen par jayega
      navigation.replace('Welcome');
    }
  };

  const scrollToBack = () => {
    if (currentIndex > 0) {
      slidesRef.current.scrollToIndex({ index: currentIndex - 1 });
    }
  };

  const renderItem = ({ item }) => (
    <View style={[styles.slide, { width }]}>
      <Text style={styles.slideIcon}>{item.icon}</Text>
      <Text style={styles.slideTitle}>{item.title}</Text>
      <Text style={styles.slideSubtitle}>{item.subtitle}</Text>
      <Text style={styles.slideDescription}>{item.description}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={{ flex: 3 }}>
        <FlatList
          data={slides}
          renderItem={renderItem}
          horizontal
          showsHorizontalScrollIndicator={false}
          pagingEnabled
          bounces={false}
          keyExtractor={(item) => item.id}
          onViewableItemsChanged={viewableItemsChanged}
          viewabilityConfig={viewConfig}
          ref={slidesRef}
        />
      </View>

      <View style={styles.paginationContainer}>
        {slides.map((_, index) => (
          <View
            key={index.toString()}
            style={[
              styles.dot,
              currentIndex === index ? styles.activeDot : styles.inactiveDot,
            ]}
          />
        ))}
      </View>

      <View style={styles.footer}>
        {/* ✅ Skip button dabane se bhi direct Welcome screen par jayega */}
        <TouchableOpacity onPress={() => navigation.replace('Welcome')}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>

        <View style={styles.rightButtons}>
          {currentIndex > 0 && (
            <TouchableOpacity style={styles.backButton} onPress={scrollToBack}>
              <Text style={styles.backButtonText}>←  Back</Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity style={styles.nextButton} onPress={scrollToNext}>
            <Text style={styles.nextButtonText}>
              {currentIndex === slides.length - 1 ? 'Get Started' : 'Next'}  →
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

// ==========================================
// 3. WELCOME SCREEN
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
          <TouchableOpacity style={welcomeStyles.primaryButton} activeOpacity={0.8} onPress={() => navigation.navigate('SignInScreen')} >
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
            onPress={() => navigation.navigate('SelectStage')}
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
// 4. SELECT STAGE SCREEN
// ==========================================
const QuickStageCard = ({ iconSet: IconSet, iconName, label, customIconStyle }) => (
  <View style={stageStyles.quickStageCard}>
    {IconSet && iconName && (
      <IconSet name={iconName} size={36} color={COLORS.stageQuickStageIcon} style={[stageStyles.quickStageIcon, customIconStyle]} />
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
      <StatusBar barStyle="dark-content" backgroundColor="#F2FAF6" />
      <View style={stageStyles.header}>
        <TouchableOpacity style={stageStyles.langButton} activeOpacity={0.7}>
          <Text style={stageStyles.langText}>Select Language</Text>
          <Ionicons name="chevron-down" size={16} color={COLORS.white} />
        </TouchableOpacity>
      </View>
      <ScrollView contentContainerStyle={stageStyles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={stageStyles.backArrowContainer}>
          <TouchableOpacity
            style={stageStyles.backArrowCard}
            activeOpacity={0.7}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={24} color={COLORS.stageBackArrowIcon} />
          </TouchableOpacity>
        </View>
        <Text style={stageStyles.title}>Select your child's age or pregnancy stage</Text>
        <Text style={stageStyles.subtitle}>We'll provide guidance tailored to this stage</Text>
        <View style={stageStyles.searchCard}>
          <View style={stageStyles.searchFieldContainer}>
            <Ionicons name="search" size={20} color={COLORS.stageSearchIcon} style={stageStyles.searchIcon} />
            <TextInput placeholder="Type age, symptoms, or pregnancy stage" style={stageStyles.searchInput} placeholderTextColor={COLORS.stageSearchIcon} />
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
          <TouchableOpacity onPress={() => navigation.navigate("GuestDashboardScreen")}><QuickStageCard key={item.id} {...item} /></TouchableOpacity>
        ))}
        <View style={stageStyles.bottomBar} />
      </ScrollView>
    </View>
  );
};

// ==========================================
// MAIN APP NAVIGATOR
// ==========================================
const Stack = createStackNavigator();

export default function App() {
  return (
    // ✅ Poori App mein sirf YAHI EK NavigationContainer hona chahiye
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {/* Sab screens yahan line se add kar di gayi hain */}
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        <Stack.Screen name="SelectStage" component={SelectStageScreen} />
        <Stack.Screen name="SignInScreen" component={SignInScreen} />
        <Stack.Screen name="RegisterScreen" component={RegisterScreen} />
        <Stack.Screen name="GuestDashboardScreen" component={GuestDashboardScreen} />
        <Stack.Screen name="TelehealthScreen" component={TelehealthScreen} />
        <Stack.Screen name="EmergencyScreen" component={EmergencyScreen} />
        <Stack.Screen name="ChatScreen" component={ChatScreen} />
        <Stack.Screen name="ProfileDashboardScreen" component={ProfileDashboardScreen} />
        <Stack.Screen name="AuthVerifyScreen" component={AuthVerifyScreen} />
        <Stack.Screen name="AddChild" component={AddChild} />
        <Stack.Screen name="Notifications" component={Notifications} />
        <Stack.Screen name="OvulationCalculator" component={OvulationCalculator} />
        <Stack.Screen name="BlogScreen" component={BlogsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// ==========================================
// STYLES
// ==========================================
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  splashContent: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 20 },
  logoContainer: { alignItems: 'center', marginBottom: 20, padding: 30, borderRadius: 10 },
  logoIcon: { fontSize: 80 },
  logoText: { fontSize: 28, color: COLORS.darkBrown, marginTop: 10, fontWeight: 'bold' },
  splashTitle: { fontSize: 42, fontWeight: '900', color: COLORS.darkBrown, textAlign: 'center', lineHeight: 48, marginVertical: 15 },
  splashArabic: { fontSize: 22, color: COLORS.textGreen, marginBottom: 40 },
  startButton: { backgroundColor: COLORS.primaryGreen, paddingVertical: 16, paddingHorizontal: 30, borderRadius: 12, width: '80%', alignItems: 'center' },
  startButtonText: { color: COLORS.white, fontSize: 18, fontWeight: '600' },
  bottomDot: { width: 30, height: 30, borderRadius: 15, backgroundColor: COLORS.primaryGreen, position: 'absolute', bottom: 50, opacity: 0.6 },
  slide: { flex: 1, alignItems: 'center', paddingTop: 80, paddingHorizontal: 30 },
  slideIcon: { fontSize: 100, marginBottom: 40 },
  slideTitle: { fontSize: 32, fontWeight: 'bold', color: COLORS.darkBrown, textAlign: 'center', marginBottom: 20 },
  slideSubtitle: { fontSize: 20, color: COLORS.textGreen, textAlign: 'center', marginBottom: 15 },
  slideDescription: { fontSize: 16, color: COLORS.primaryGreen, textAlign: 'center', lineHeight: 24 },
  paginationContainer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginVertical: 20 },
  dot: { height: 10, width: 10, borderRadius: 5, marginHorizontal: 6 },
  activeDot: { backgroundColor: COLORS.primaryGreen },
  inactiveDot: { backgroundColor: COLORS.lightGreen },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingBottom: 30 },
  skipText: { fontSize: 16, color: COLORS.textGreen, fontWeight: '500' },
  rightButtons: { flexDirection: 'row', alignItems: 'center' },
  backButton: { backgroundColor: COLORS.white, paddingVertical: 12, paddingHorizontal: 20, borderRadius: 8, marginRight: 10 },
  backButtonText: { color: COLORS.textGreen, fontSize: 16, fontWeight: '600' },
  nextButton: { backgroundColor: COLORS.primaryGreen, paddingVertical: 12, paddingHorizontal: 24, borderRadius: 8 },
  nextButtonText: { color: COLORS.white, fontSize: 16, fontWeight: '600' },
});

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
  container: { flex: 1, backgroundColor: '#F2FAF6' },
  header: { paddingTop: 10, paddingHorizontal: 15, flexDirection: 'row', justifyContent: 'flex-end', position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10 },
  langButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.stageHeaderLangBg, paddingVertical: 8, paddingHorizontal: 15, borderRadius: 8 },
  langText: { color: COLORS.white, fontWeight: '500', marginRight: 10, fontSize: 15 },
  scrollContent: { paddingTop: 70, paddingHorizontal: 20, paddingBottom: 40 },
  backArrowContainer: { alignItems: 'center', marginVertical: 20 },
  backArrowCard: { backgroundColor: COLORS.white, padding: 15, borderRadius: 12, elevation: 3, shadowColor: '#000', shadowOpacity: 0.1, shadowOffset: { width: 0, height: 2 }, shadowRadius: 5 },
  title: { fontSize: 26, fontWeight: 'bold', color: COLORS.stageTitle, textAlign: 'center', marginBottom: 10, lineHeight: 34 },
  subtitle: { fontSize: 16, color: COLORS.stageSubtitle, textAlign: 'center', marginBottom: 30, lineHeight: 22 },
  searchCard: { backgroundColor: COLORS.white, borderRadius: 20, padding: 20, marginBottom: 30, elevation: 4, shadowColor: '#000', shadowOpacity: 0.15, shadowOffset: { width: 0, height: 4 }, shadowRadius: 8 },
  searchFieldContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.stageSearchInputBg, borderRadius: 12, marginBottom: 15, paddingHorizontal: 15 },
  searchIcon: { marginRight: 10 },
  searchInput: { flex: 1, paddingVertical: 12, fontSize: 16, color: '#000' },
  searchButton: { backgroundColor: COLORS.stageSearchButtonBg, paddingVertical: 15, borderRadius: 12, alignItems: 'center' },
  searchButtonText: { color: COLORS.white, fontSize: 18, fontWeight: '600' },
  dividerContainer: { alignItems: 'center', marginVertical: 20 },
  dividerText: { fontSize: 22, fontWeight: '600', color: COLORS.stageTitle, textAlign: 'center', marginBottom: 5 },
  dividerLine: { height: 3, backgroundColor: COLORS.stageDividerLine, width: 60, borderRadius: 2, marginTop: 5 },
  quickStageCard: { backgroundColor: COLORS.stageQuickStageCardBg, borderWidth: 1, borderColor: '#E6E6E6', borderRadius: 20, paddingVertical: 25, paddingHorizontal: 20, alignItems: 'center', justifyContent: 'center', marginVertical: 10 },
  quickStageIcon: { marginBottom: 15 },
  quickStageLabel: { fontSize: 18, fontWeight: '500', color: COLORS.stageQuickStageText, textAlign: 'center' },
  bottomBar: { height: 4, backgroundColor: COLORS.stageDividerLine, width: 40, alignSelf: 'center', borderRadius: 2, marginTop: 15 },
});