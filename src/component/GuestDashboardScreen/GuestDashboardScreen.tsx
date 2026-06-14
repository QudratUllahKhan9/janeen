import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';

// Vector Icons - Ensure these are installed and linked
import Ionicons from 'react-native-vector-icons/Ionicons';
import Feather from 'react-native-vector-icons/Feather';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const COLORS = {
  background: '#F4FCF7', // Very light mint background
  white: '#FFFFFF',
  textBrown: '#734A2E',
  textGreen: '#006D5B',
  textGrey: '#7A8B88',
  lightMintCard: '#E8F7F0',
  borderGrey: '#E0EAE5',
  bottomNavBg: '#FFFFFF',
};

const GuestDashboardScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      {/* --- Top Header --- */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color={COLORS.textGreen} />
          </TouchableOpacity>
          <View>
            <Text style={styles.headerTitle}>Welcome, Guest</Text>
            <Text style={styles.headerSubtitle}>• Limited Access</Text>
          </View>
        </View>
        <View style={styles.profileIconContainer}>
          <Feather name="user" size={24} color={COLORS.textGreen} />
        </View>
      </View>

      {/* --- Main Content Scrollable --- */}
      <ScrollView 
        showsVerticalScrollIndicator={false} 
        contentContainerStyle={styles.scrollContent}
      >
        
        {/* 1. Health Information Card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name="heart-outline" size={24} color={COLORS.textBrown} />
            <Text style={styles.cardTitle}>Health Information</Text>
          </View>
          <Text style={styles.cardSubtitle}>Personalized guidance for .</Text>
          
          <View style={styles.tipBox}>
            <Text style={styles.tipText}>
              💡 <Text style={{fontWeight: 'bold'}}>Doctor's Tip:</Text> Eat balanced meals, drink enough water, and maintain daily movement.
            </Text>
          </View>
        </View>

        {/* 2. Health Milestones Card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Feather name="target" size={24} color={COLORS.textBrown} />
            <Text style={styles.cardTitle}>Health Milestones</Text>
          </View>
          
          {[
            'Comprehensive pre-conception checkup',
            'Taking folic acid supplements',
            'Improving lifestyle and nutrition',
            'Stopping smoking and alcohol',
            'Managing chronic conditions'
          ].map((item, index) => (
            <TouchableOpacity key={index} style={styles.milestoneItem} activeOpacity={0.7}>
              <Text style={styles.milestoneText}>{item}</Text>
              <Feather name="chevron-right" size={20} color={COLORS.textGreen} />
            </TouchableOpacity>
          ))}
        </View>

        {/* 3. Wellbeing Support Card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name="shield-outline" size={24} color={COLORS.textBrown} />
            <Text style={styles.cardTitle}>Wellbeing Support</Text>
          </View>
          
          <View style={styles.wellbeingRow}>
            <TouchableOpacity style={styles.wellbeingBox} activeOpacity={0.7}>
              <Text style={styles.wellbeingText}>Mental{'\n'}Health</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.wellbeingBox} activeOpacity={0.7}>
              <Text style={styles.wellbeingText}>Spiritual{'\n'}Care</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* 4. Practical Tools Card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name="pulse-outline" size={24} color={COLORS.textBrown} />
            <Text style={styles.cardTitle}>Practical Tools</Text>
          </View>
          
          {[
            'Cycle Tracker',
            'Vitamin Checklist',
            'Fertility Tips',
            'Nutrition Guide'
          ].map((item, index) => (
            <TouchableOpacity key={index} style={styles.toolItem} activeOpacity={0.7}>
              <Text style={styles.toolText}>{item}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* --- Quote Section --- */}
        <View style={styles.quoteContainer}>
          <Text style={styles.quoteEnglish}>"Prevention is better than cure."</Text>
          <Text style={styles.quoteArabic}>الصحة أمانة، فاحفظها</Text>
        </View>

      </ScrollView>

      {/* --- Bottom Navigation Bar --- */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem} onPress={()=>navigation.navigate('TelehealthScreen')}>
          <MaterialCommunityIcons name="stethoscope" size={28} color={COLORS.textGreen} />
          <Text style={styles.navText}>Telehealth</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.navItem} onPress={()=>navigation.navigate('EmergencyScreen')}>
          <Feather name="phone-call" size={26} color={COLORS.textGreen} />
          <Text style={styles.navText}>Emergency</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.navItem} onPress={()=>navigation.navigate('ChatScreen')}>
          <Ionicons name="chatbubble-outline" size={26} color={COLORS.textGreen} />
          <Text style={styles.navText}>Chat</Text>
        </TouchableOpacity>
      </View>

    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  
  // Header Styles
  header: { backgroundColor: COLORS.white, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 15, borderBottomWidth: 1, borderBottomColor: COLORS.borderGrey },
  headerLeft: { flexDirection: 'row', alignItems: 'center' },
  backButton: { marginRight: 15 },
  headerTitle: { fontSize: 22, fontWeight: 'bold', color: COLORS.textBrown },
  headerSubtitle: { fontSize: 14, color: COLORS.textGrey, marginTop: 2 },
  profileIconContainer: { width: 45, height: 45, borderRadius: 25, backgroundColor: COLORS.lightMintCard, alignItems: 'center', justifyContent: 'center' },
  
  // Scroll Content
  scrollContent: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 100 }, // Extra padding bottom for fixed nav bar
  
  // Card Styles
  card: { backgroundColor: COLORS.white, borderRadius: 16, padding: 20, marginBottom: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 5, elevation: 2 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  cardTitle: { fontSize: 20, fontWeight: 'bold', color: COLORS.textBrown, marginLeft: 10 },
  cardSubtitle: { fontSize: 16, color: COLORS.textGrey, marginBottom: 15 },
  
  // Health Info Specific
  tipBox: { backgroundColor: COLORS.lightMintCard, padding: 15, borderRadius: 12 },
  tipText: { fontSize: 16, color: COLORS.textGreen, lineHeight: 24 },
  
  // Milestones Specific
  milestoneItem: { backgroundColor: COLORS.lightMintCard, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, borderRadius: 12, marginBottom: 10 },
  milestoneText: { fontSize: 16, color: COLORS.textGreen, fontWeight: '500', flex: 1, paddingRight: 10 },
  
  // Wellbeing Specific
  wellbeingRow: { flexDirection: 'row', justifyContent: 'space-between' },
  wellbeingBox: { flex: 0.48, backgroundColor: COLORS.lightMintCard, paddingVertical: 20, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  wellbeingText: { fontSize: 16, color: COLORS.textGreen, fontWeight: '600', textAlign: 'center', lineHeight: 24 },
  
  // Tools Specific
  toolItem: { backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.borderGrey, padding: 16, borderRadius: 12, marginBottom: 10 },
  toolText: { fontSize: 16, color: COLORS.textGreen, fontWeight: '500' },
  
  // Quote Specific
  quoteContainer: { alignItems: 'center', marginVertical: 30 },
  quoteEnglish: { fontSize: 18, color: COLORS.textGreen, fontWeight: 'bold', textAlign: 'center', marginBottom: 10 },
  quoteArabic: { fontSize: 18, color: COLORS.textGrey, textAlign: 'center' },
  
  // Bottom Navigation Styles
  bottomNav: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: COLORS.bottomNavBg, flexDirection: 'row', justifyContent: 'space-around', paddingVertical: 12, borderTopWidth: 1, borderTopColor: COLORS.borderGrey, paddingBottom: 25 }, // paddingBottom for newer iPhones with home bar
  navItem: { alignItems: 'center' },
  navText: { fontSize: 12, color: COLORS.textGreen, marginTop: 5, fontWeight: '500' },
});

export default GuestDashboardScreen;