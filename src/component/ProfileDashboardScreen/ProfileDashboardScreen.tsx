import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  ActivityIndicator,
  Alert,
  Dimensions
} from 'react-native';

// Vector Icons
import Ionicons from 'react-native-vector-icons/Ionicons';
import Feather from 'react-native-vector-icons/Feather';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';

import ChildDashboard from './ChildDashboard';

const { width } = Dimensions.get('window');

const COLORS = {
  background: '#F8FAF9',
  white: '#FFFFFF',
  textDark: '#333333',
  textBrown: '#694931',
  textGreen: '#006D5B',
  textGrey: '#666666',
  lightGreenBg: '#DFF4E2',
  progressBg: '#D1E6D3',
  progressFill: '#4ADE80',
  fabGreen: '#4ADE80',
  darkBlueBtn: '#2A2460',
  bottomNavBg: '#FFFFFF',
  borderLight: '#EAEAEA',
  healthBoxBg: '#EEF5F0',
};

const ProfileDashboardScreen = ({ navigation, route }) => {
  const initialUser = route.params?.user || {};

  const [userData, setUserData] = useState(initialUser);
  const [isLoading, setIsLoading] = useState(true);
  const [token, setToken] = useState('');
  const [isTokenLoaded, setIsTokenLoaded] = useState(false); 

  // 1️⃣ Token Fetch Karein
  useEffect(() => {
    const fetchToken = async () => {
      try {
        const savedToken = await AsyncStorage.getItem('token');
        if (savedToken) {
          setToken(savedToken);
        }
      } catch (error) {
        console.error('Failed to load token from AsyncStorage:', error);
      } finally {
        setIsTokenLoaded(true); 
      }
    };

    fetchToken();
  }, []);

  // 2️⃣ API Call Karein aur ID ko Async Storage me save karein
  useEffect(() => {
    if (!isTokenLoaded) return; 

    const fetchFreshUserData = async () => {
      if (!token) {
        setIsLoading(false); 
        return;
      }
      
      try {
        const BASE_URL = "http://10.57.233.21:8080";
        const endpoint = `${BASE_URL}/api/v1/users/adult/getUser`;

        const response = await fetch(endpoint, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          }
        });

        const resData = await response.json().catch(() => ({}));
        
        if (response.ok && resData?.data) {
          setUserData(resData.data);

          // ✅ ID KO ASYNC STORAGE MEIN SAVE KARNE KA LOGIC
          if (resData.data?._id) {
            await AsyncStorage.setItem('userId', resData.data._id);
            console.log("User ID saved to AsyncStorage successfully:", resData.data._id);
          }
        } else {
          console.log("Server error while fetching data:", resData.message);
        }
      } catch (error) {
        console.error("Network Error on profile dashboard:", error);
      } finally {
        setIsLoading(false); 
      }
    };

    fetchFreshUserData();
  }, [isTokenLoaded, token]);

  // Roles aur Gender check
  const isChild = userData?.role === 'child';
  const isMale = userData?.gender?.toLowerCase() === 'male';
  
  const pregnancyMonths = userData?.pregnancyInfo?.months || 0;
  const pregnancyWeeks = userData?.pregnancyInfo?.weeks || 0;
  const pregnancyProgress = pregnancyMonths > 0 ? Math.min((pregnancyMonths / 9) * 100, 100) : 0;

  // Reusable Components
  const InfoBox = ({ label, value, icon, isEmoji }) => (
    <View style={styles.infoBox}>
      <Text style={styles.infoLabel}>{label}</Text>
      <View style={styles.infoValueRow}>
        {icon && !isEmoji && <Feather name={icon} size={16} color={COLORS.textDark} style={styles.infoIcon} />}
        {icon && isEmoji && <Text style={styles.infoEmoji}>{icon}</Text>}
        <Text style={styles.infoValue} numberOfLines={1}>{value || 'N/A'}</Text>
      </View>
    </View>
  );

  const AccordionItem = ({ emoji, title }) => (
    <TouchableOpacity style={styles.accordionItem} activeOpacity={0.7}>
      <View style={styles.accordionLeft}>
        <Text style={styles.accordionEmoji}>{emoji}</Text>
        <Text style={styles.accordionTitle}>{title}</Text>
      </View>
      <Ionicons name="caret-down" size={18} color={COLORS.textGrey} />
    </TouchableOpacity>
  );

  const QuickActionBox = ({ icon, title, isBordered }) => (
    <TouchableOpacity style={[styles.quickActionBox, isBordered && styles.borderedAction]} activeOpacity={0.7}>
      <Feather name={icon} size={28} color={COLORS.textGreen} style={{ marginBottom: 10 }} />
      <Text style={styles.quickActionTitle}>{title}</Text>
    </TouchableOpacity>
  );

  const ListItem = ({ title, subtitle, isChildIcon }) => (
    <TouchableOpacity style={styles.listItem} activeOpacity={0.7}>
      {isChildIcon && (
        <View style={styles.childIconBg}>
          <MaterialCommunityIcons name="face-man-profile" size={24} color={COLORS.white} />
        </View>
      )}
      <View style={styles.listItemTextWrap}>
        <Text style={styles.listItemTitle}>{title}</Text>
        <Text style={styles.listItemSubtitle}>{subtitle}</Text>
      </View>
      <Feather name="chevron-right" size={20} color={COLORS.textGrey} />
    </TouchableOpacity>
  );

  if (styles === undefined) return null; // Component layout guard clause

  if (isLoading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color={COLORS.textGreen} />
        <Text style={{ marginTop: 10, color: COLORS.textGrey, fontWeight: '500' }}>Loading Profile...</Text>
      </View>
    );
  }

  // ==========================================
  // 1️⃣ MUKAMMAL ISOLATED CHILD VIEW
  // ==========================================
  if (isChild) {
    return (
      <SafeAreaView style={styles.container}>
        {/* Child Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={styles.avatar}>
              <Feather name="user" size={32} color={COLORS.white} />
            </View>
            <View>
              <Text style={styles.userName}>{userData?.name || userData?.username || 'Child User'}</Text>
              <Text style={styles.userEmail}>{userData?.email || 'N/A'}</Text>
            </View>
          </View>
          <TouchableOpacity onPress={()=>navigation.navigate('Notifications')}>
            <Feather name="bell" size={24} color={COLORS.textDark} />
          </TouchableOpacity>
        </View>

        {/* Sirf ChildDashboard Render Hoga */}
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          <ChildDashboard userData={userData} />
        </ScrollView>

        {/* Child Bottom Nav */}
        <View style={styles.bottomNav}>
          <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('TelehealthScreen')}>
            <MaterialCommunityIcons name="stethoscope" size={28} color={COLORS.textGreen} />
            <Text style={styles.navText}>Consultations</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('ChatScreen')}>
            <Feather name="phone-call" size={26} color={COLORS.textGreen} />
            <Text style={styles.navText}>Chat</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('EmergencyScreen')}>
            <Ionicons name="chatbubble-outline" size={26} color={COLORS.textGreen} />
            <Text style={styles.navText}>Emergency</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  // ==========================================
  // 2️⃣ ADULT VIEW (Male / Female)
  // ==========================================
  return (
    <SafeAreaView style={styles.container}>
      {/* Adult Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.avatar}>
            <Feather name="user" size={32} color={COLORS.white} />
          </View>
          <View>
            <Text style={styles.userName}>{userData?.username || userData?.name || 'User'}</Text>
            <Text style={styles.userEmail}>{userData?.email || 'N/A'}</Text>
          </View>
        </View>
        <TouchableOpacity onPress={()=>navigation.navigate('Notifications')}>
          <Feather name="bell" size={24} color={COLORS.textDark} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* --- ADULT PERSONAL INFO --- */}
        <View style={styles.lightGreenSection}>
          <TouchableOpacity style={styles.editBtn}>
            <Feather name="edit" size={20} color={COLORS.textGreen} />
          </TouchableOpacity>

          <View style={styles.infoGrid}>
            <InfoBox label="Name" value={userData?.username || userData?.name} />
            <InfoBox label="Email" value={userData?.email ? (userData.email.length > 15 ? userData.email.substring(0, 12) + '...' : userData.email) : 'N/A'} />
            <InfoBox label="Phone" value={userData?.phone_number || userData?.phone} icon="phone" />
            <InfoBox label="Age" value={userData?.age?.toString()} icon="user" />
            <InfoBox label="Gender" value={userData?.gender} />
            <InfoBox label="Marital Status" value={userData?.maritalStatus} />
            {isMale && (
              <InfoBox label="General Status" value={userData?.fatherStatus || userData?.general_health} />
            )}
          </View>
        </View>

        {isMale ? (
          /* --- ADULT MALE VIEW --- */
          <View style={styles.whiteCard}>
            <View style={styles.cardHeaderRow}>
              <Feather name="heart" size={22} color={COLORS.textBrown} style={{ marginRight: 10 }} />
              <Text style={styles.cardTitle}>General Health Overview</Text>
            </View>

            <View style={styles.healthScoreRow}>
              <Text style={styles.healthScoreLabel}>Health Score</Text>
              <View style={styles.healthScoreBarBg}>
                <View style={[styles.healthScoreBarFill, { width: `${userData?.healthScore || 0}%` }]} />
              </View>
              <Text style={styles.healthScorePercent}>{userData?.healthScore || '--'}%</Text>
            </View>

            <View style={styles.healthGrid}>
              <View style={styles.healthBox}>
                <Text style={styles.healthValue}>{userData?.bloodPressure || '--'}</Text>
                <Text style={styles.healthLabel}>Blood Pressure</Text>
              </View>
              <View style={styles.healthBox}>
                <Text style={styles.healthValue}>{userData?.weight ? `${userData.weight}kg` : '--'}</Text>
                <Text style={styles.healthLabel}>Weight</Text>
              </View>
              <View style={styles.healthBox}>
                <Text style={styles.healthValue}>{userData?.heartRate || '--'}</Text>
                <Text style={styles.healthLabel}>Heart Rate</Text>
              </View>
              <View style={styles.healthBox}>
                <Text style={styles.healthValue}>{userData?.bmi || '--'}</Text>
                <Text style={styles.healthLabel}>BMI</Text>
              </View>
            </View>
          </View>
        ) : (
          /* --- ADULT FEMALE / PREGNANCY VIEW --- */
          <>
            <View style={styles.lightGreenSection}>
              <View style={styles.infoGrid}>
                <View style={[styles.infoBox, { width: '48%' }]}>
                  <Text style={styles.infoLabel}>Pregnancy Stage</Text>
                  <Text style={[styles.infoValue, { color: COLORS.textGreen }]}>{userData?.pregnancyStage || 'N/A'}</Text>
                </View>
                <View style={[styles.infoBox, { width: '48%' }]}>
                  <Text style={styles.infoLabel}>Trimester Stage</Text>
                  <Text style={[styles.infoValue, { color: COLORS.textGreen }]}>{userData?.pregnancyInfo?.trimester || userData?.trimester || 'N/A'}</Text>
                </View>
                <View style={[styles.infoBox, { width: '48%' }]}>
                  <Text style={styles.infoLabel}>Pregnancy Info</Text>
                  <Text style={[styles.infoValue, { color: COLORS.textGreen, fontSize: 13 }]}>
                    {userData?.pregnancyStartDate ? `Start: ${new Date(userData.pregnancyStartDate).toLocaleDateString()}` : `Month: ${pregnancyMonths}, Week: ${pregnancyWeeks}`}
                  </Text>
                </View>
              </View>
            </View>

            {userData?.pregnancyStage === 'Pregnancy' && (
              <View style={styles.whiteCard}>
                <View style={styles.cardHeaderRow}>
                  <Text style={styles.emojiIcon}>👶</Text>
                  <Text style={styles.cardTitle}>{userData?.pregnancyInfo?.trimester || 'Trimester'} Journey</Text>
                </View>

                <View style={styles.progressSection}>
                  <Text style={styles.progressText}>Month {pregnancyMonths} of 9 <Text style={{ fontWeight: 'bold', color: COLORS.textGreen }}>({Math.round(pregnancyProgress)}%)</Text></Text>
                  <View style={styles.progressBarBg}>
                    <View style={[styles.progressBarFill, { width: `${pregnancyProgress}%` }]} />
                  </View>
                </View>

                <View style={styles.developmentBox}>
                  <Text style={styles.devTitle}>🌱 Development</Text>
                  <Text style={styles.devDesc}>Your baby is growing beautifully. Keep track of your symptoms and courses!</Text>
                </View>
              </View>
            )}

            <Text style={styles.sectionHeading}>STAGE DETAILS</Text>
            <AccordionItem emoji="👩" title="Maternal Changes" />
            <AccordionItem emoji="🥗" title="Nutrition" />
            <AccordionItem emoji="📋" title="Baby Development" />
            <AccordionItem emoji="💡" title="Lifestyle Tips" />
          </>
        )}

        <View style={[styles.whiteCard, { padding: 20, marginTop: isMale ? 0 : 20 }]}>
          <Text style={styles.cardTitleBrown}>Quick Actions</Text>
          <View style={[styles.quickActionGrid, { marginTop: 15 }]}>
            <QuickActionBox icon="book-open" title="Courses" isBordered={true} />
            <QuickActionBox icon="activity" title="Symptom Log" />
            <QuickActionBox icon="trending-up" title="Health Trends" />
            <QuickActionBox icon="calendar" title="Leaderboard" isBordered={true} />
          </View>
        </View>

        {!isMale && (
          <>
            <View style={styles.historyHeaderRow}>
              <Text style={styles.cardTitleBrown}>Medical History & Records</Text>
              <TouchableOpacity style={styles.ovulationBtn} onPress={()=>navigation.navigate('OvulationCalculator')}>
                <Text style={styles.ovulationBtnText}>Ovulation{'\n'}Calculator</Text>
              </TouchableOpacity>
            </View>
            {userData?.medicalHistory && userData.medicalHistory.length > 0 ? (
              userData.medicalHistory.map((record, index) => (
                <ListItem key={index} title={record.title} subtitle={record.date} />
              ))
            ) : (
              <Text style={{ color: COLORS.textGrey, marginBottom: 15 }}>No medical records available.</Text>
            )}

            <View style={styles.historyHeaderRow}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Feather name="users" size={24} color={COLORS.textBrown} style={{ marginRight: 10 }} />
                <Text style={styles.cardTitleBrown}>My Children</Text>
              </View>
              <TouchableOpacity onPress={()=>navigation.navigate('AddChild',{ id: userData?._id })}>
                <Text style={styles.addText}>Add Child</Text>
              </TouchableOpacity>
            </View>
            
            {userData?.children && userData.children.length > 0 ? (
              userData.children.map((child, index) => (
                <ListItem 
                  key={index} 
                  title={child?.name || 'Child'} 
                  subtitle={child?.ageRange || child?.category || 'N/A'} 
                  isChildIcon={true} 
                />
              ))
            ) : (
              <Text style={{ color: COLORS.textGrey, marginBottom: 15 }}>No children added yet.</Text>
            )}
          </>
        )}

        <View style={[styles.whiteCard, { backgroundColor: COLORS.healthBoxBg, marginBottom: 40 }]}>
          <Text style={styles.cardTitleBrown}>Need Support?</Text>
          <Text style={styles.supportDesc}>Get professional guidance from our expert team.</Text>
          <TouchableOpacity style={styles.emailBtn}>
            <Feather name="mail" size={18} color={COLORS.textGreen} style={{ marginRight: 8 }} />
            <Text style={styles.emailBtnText}>Email Support Team</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Adult FAB */}
      <TouchableOpacity style={styles.fab} activeOpacity={0.9} onPress={() => navigation.navigate('ChatScreen')}>
        <Ionicons name="chatbubble-outline" size={24} color={COLORS.white} />
        <Text style={styles.fabText}>Chat with us</Text>
      </TouchableOpacity>

      {/* Adult Bottom Nav */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('TelehealthScreen')}>
          <MaterialCommunityIcons name="stethoscope" size={28} color={COLORS.textGreen} />
          <Text style={styles.navText}>Consultations</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('BlogScreen')}>
          <Feather name="phone-call" size={26} color={COLORS.textGreen} />
          <Text style={styles.navText}>Blogs</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('EmergencyScreen')}>
          <Ionicons name="chatbubble-outline" size={26} color={COLORS.textGreen} />
          <Text style={styles.navText}>Emergency</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scrollContent: { paddingHorizontal: 15, paddingTop: 10, paddingBottom: 100 },
  header: { backgroundColor: COLORS.white, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 20 },
  headerLeft: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#81B385', alignItems: 'center', justifyContent: 'center', marginRight: 15 },
  userName: { fontSize: 20, fontWeight: 'bold', color: COLORS.textBrown },
  userEmail: { fontSize: 14, color: COLORS.textGrey },
  lightGreenSection: { backgroundColor: COLORS.lightGreenBg, borderRadius: 16, padding: 15, marginBottom: 15 },
  editBtn: { alignSelf: 'flex-end', marginBottom: 5 },
  infoGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  infoBox: { backgroundColor: COLORS.white, width: '48%', borderRadius: 12, padding: 12, marginBottom: 10 },
  infoLabel: { fontSize: 13, color: COLORS.textGrey, marginBottom: 5 },
  infoValueRow: { flexDirection: 'row', alignItems: 'center' },
  infoIcon: { marginRight: 5 },
  infoEmoji: { fontSize: 14, marginRight: 5 },
  infoValue: { fontSize: 15, fontWeight: '600', color: COLORS.textDark, flex: 1 },
  whiteCard: { backgroundColor: COLORS.white, borderRadius: 16, padding: 20, marginBottom: 20, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 3 },
  cardHeaderRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
  emojiIcon: { fontSize: 24, marginRight: 10 },
  cardTitle: { fontSize: 18, fontWeight: 'bold', color: COLORS.textBrown },
  cardTitleBrown: { fontSize: 20, fontWeight: 'bold', color: COLORS.textBrown, marginBottom: 10 },
  healthScoreRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  healthScoreLabel: { fontSize: 14, color: COLORS.textGreen, marginRight: 10 },
  healthScoreBarBg: { flex: 1, height: 8, backgroundColor: COLORS.progressBg, borderRadius: 4, marginRight: 10 },
  healthScoreBarFill: { height: '100%', backgroundColor: COLORS.progressFill, borderRadius: 4 },
  healthScorePercent: { fontSize: 16, fontWeight: 'bold', color: COLORS.textGreen },
  healthGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  healthBox: { backgroundColor: COLORS.healthBoxBg, width: '48%', paddingVertical: 20, paddingHorizontal: 10, borderRadius: 12, marginBottom: 15, alignItems: 'center' },
  healthValue: { fontSize: 26, fontWeight: 'bold', color: COLORS.textGreen, marginBottom: 5 },
  healthLabel: { fontSize: 13, color: COLORS.textGrey },
  progressSection: { marginBottom: 20 },
  progressText: { fontSize: 14, color: COLORS.textGrey, marginBottom: 5 },
  progressBarBg: { height: 10, backgroundColor: COLORS.progressBg, borderRadius: 5, overflow: 'hidden', marginVertical: 5 },
  progressBarFill: { height: '100%', backgroundColor: COLORS.textGreen, borderRadius: 5 },
  progressLabels: { flexDirection: 'row', justifyContent: 'space-between' },
  progressLabelText: { fontSize: 13, color: COLORS.textGrey },
  developmentBox: { backgroundColor: COLORS.background, padding: 15, borderRadius: 12 },
  devTitle: { fontSize: 16, fontWeight: 'bold', color: COLORS.textGreen, marginBottom: 5 },
  devSubtitle: { fontSize: 15, color: COLORS.textGreen, marginBottom: 10 },
  devDesc: { fontSize: 14, color: COLORS.textGreen, lineHeight: 22 },
  sectionHeading: { fontSize: 14, fontWeight: 'bold', color: COLORS.textGrey, marginBottom: 10, letterSpacing: 1 },
  accordionItem: { backgroundColor: COLORS.white, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, borderRadius: 12, marginBottom: 10, borderWidth: 1, borderColor: COLORS.borderLight },
  accordionLeft: { flexDirection: 'row', alignItems: 'center' },
  accordionEmoji: { fontSize: 20, marginRight: 15 },
  accordionTitle: { fontSize: 16, fontWeight: '600', color: COLORS.textBrown },
  quickActionGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  quickActionBox: { backgroundColor: COLORS.healthBoxBg, width: '48%', alignItems: 'center', justifyContent: 'center', paddingVertical: 25, borderRadius: 12, marginBottom: 15 },
  borderedAction: { backgroundColor: COLORS.white, borderWidth: 1, borderColor: '#A5D6A7' },
  quickActionTitle: { fontSize: 14, fontWeight: '600', color: COLORS.textGreen },
  historyHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 10, marginBottom: 15 },
  ovulationBtn: { backgroundColor: COLORS.darkBlueBtn, paddingVertical: 8, paddingHorizontal: 15, borderRadius: 20 },
  ovulationBtnText: { color: COLORS.white, fontSize: 12, fontWeight: 'bold', textAlign: 'center' },
  addText: { color: COLORS.textGreen, fontSize: 16, fontWeight: '600' },
  listItem: { backgroundColor: COLORS.white, flexDirection: 'row', alignItems: 'center', padding: 15, borderRadius: 12, marginBottom: 10, borderWidth: 1, borderColor: COLORS.borderLight },
  childIconBg: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#4285F4', alignItems: 'center', justifyContent: 'center', marginRight: 15 },
  listItemTextWrap: { flex: 1 },
  listItemTitle: { fontSize: 16, fontWeight: 'bold', color: COLORS.textGreen, marginBottom: 4 },
  listItemSubtitle: { fontSize: 14, color: COLORS.textGrey },
  supportDesc: { fontSize: 15, color: COLORS.textGreen, marginTop: 5, marginBottom: 20 },
  emailBtn: { backgroundColor: COLORS.white, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 12, borderRadius: 8, borderWidth: 1, borderColor: COLORS.borderLight },
  emailBtnText: { color: COLORS.textGreen, fontSize: 16, fontWeight: 'bold' },
  fab: { position: 'absolute', bottom: 90, right: 20, backgroundColor: COLORS.fabGreen, flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 20, borderRadius: 30, elevation: 5, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 5 },
  fabText: { color: COLORS.white, fontSize: 16, fontWeight: 'bold', marginLeft: 8 },
  bottomNav: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: COLORS.bottomNavBg, flexDirection: 'row', justifyContent: 'space-around', paddingVertical: 10, borderTopWidth: 1, borderTopColor: COLORS.borderLight, paddingBottom: 20 },
  navItem: { alignItems: 'center' },
  navText: { fontSize: 12, color: COLORS.textGreen, marginTop: 4, fontWeight: '600' },
  navTextInactive: { fontSize: 12, color: COLORS.textGrey, marginTop: 4 },
});

export default ProfileDashboardScreen;