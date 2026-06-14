import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';

// Vector Icons Imports
import Ionicons from 'react-native-vector-icons/Ionicons';
import Feather from 'react-native-vector-icons/Feather';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

// --- Colors Theme ---
const COLORS = {
  white: '#FFFFFF',
  textBrown: '#7A3B12',
  textGreen: '#007A5E',
  lightGreenBg: '#DFF6E9', // Bottom section background
  
  // Consultation Cards
  cardBorderUnselected: '#BBE6D6',
  cardBgSelected: '#F0FAF5',
  cardBorderSelected: '#00B386',
  
  // Action Cards
  urgentBg: '#FDECEC',
  urgentBorder: '#F9C2C2',
  urgentTextPrimary: '#C81E1E',
  urgentTextSecondary: '#E05D5D',
  
  scheduleBg: '#EAF2FF',
  scheduleBorder: '#BDD4FF',
  scheduleTextPrimary: '#1A56DB',
  scheduleTextSecondary: '#5E8BFF',
};

const TelehealthScreen = ({ navigation }) => {
  // State to track which consultation type is selected
  const [selectedType, setSelectedType] = useState('Text Chat');

  // Reusable Component for Consultation Cards
  const ConsultationCard = ({ title, subtitle, iconName, iconSet: IconSet, iconColor }) => {
    const isSelected = selectedType === title;
    return (
      <TouchableOpacity
        style={[
          styles.consultCard,
          isSelected ? styles.consultCardSelected : styles.consultCardUnselected
        ]}
        onPress={() => setSelectedType(title)}
        activeOpacity={0.7}
      >
        <IconSet name={iconName} size={32} color={iconColor} style={styles.cardIcon} />
        <Text style={[styles.consultTitle, isSelected && styles.consultTitleSelected]}>
          {title}
        </Text>
        <Text style={styles.consultSubtitle}>{subtitle}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* --- TOP SECTION (White Background) --- */}
        <View style={styles.topSection}>
          
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
              <Ionicons name="arrow-back" size={26} color={COLORS.textGreen} />
            </TouchableOpacity>
            
            <View style={styles.headerTextContainer}>
              <Text style={styles.headerTitle}>Telehealth</Text>
              <Text style={styles.headerSubtitle}>Connect with professionals</Text>
            </View>

            <View style={styles.headerIconContainer}>
              <MaterialCommunityIcons name="stethoscope" size={24} color={COLORS.textGreen} />
            </View>
          </View>

          {/* Consultation Selection */}
          <Text style={styles.sectionTitle}>Choose consultation type:</Text>
          
          <View style={styles.consultRow}>
            <ConsultationCard 
              title="Text Chat" 
              subtitle="Quick and convenient" 
              iconName="chatbubble-ellipses" 
              iconSet={Ionicons} 
              iconColor="#D8B4E2" 
            />
            <ConsultationCard 
              title="Voice Call" 
              subtitle="Audio consultation" 
              iconName="call" 
              iconSet={Ionicons} 
              iconColor="#E84393" 
            />
            <ConsultationCard 
              title="Video Call" 
              subtitle="Face-to-face meeting" 
              iconName="videocam" 
              iconSet={Ionicons} 
              iconColor="#636E72" 
            />
          </View>
        </View>

        {/* --- BOTTOM SECTION (Light Green Background) --- */}
        <View style={styles.bottomSection}>
          <View style={styles.actionCardContainer}>
            
            <Text style={styles.sectionTitle}>Quick Actions</Text>
            
            <View style={styles.actionRow}>
              {/* Urgent Care Card */}
              <TouchableOpacity style={[styles.actionCard, styles.urgentCard]} activeOpacity={0.8}>
                <Feather name="alert-circle" size={28} color={COLORS.urgentTextPrimary} style={styles.actionIcon} />
                <Text style={styles.urgentTitle}>Urgent Care</Text>
                <Text style={styles.urgentSubtitle}>Available 24/7</Text>
              </TouchableOpacity>

              {/* Schedule Later Card */}
              <TouchableOpacity style={[styles.actionCard, styles.scheduleCard]} activeOpacity={0.8}>
                <Feather name="calendar" size={28} color={COLORS.scheduleTextPrimary} style={styles.actionIcon} />
                <Text style={styles.scheduleTitle}>Schedule Later</Text>
                <Text style={styles.scheduleSubtitle}>Book appointment</Text>
              </TouchableOpacity>
            </View>

          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  scrollContent: {
    flexGrow: 1,
  },
  
  // --- Top Section Styles ---
  topSection: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 30,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 35,
  },
  backButton: {
    marginRight: 15,
  },
  headerTextContainer: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.textBrown,
  },
  headerSubtitle: {
    fontSize: 15,
    color: COLORS.textGreen,
    marginTop: 2,
  },
  headerIconContainer: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: '#E8F7F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.textBrown,
    marginBottom: 15,
  },
  
  // Consultation Cards
  consultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  consultCard: {
    flex: 1,
    paddingVertical: 15,
    paddingHorizontal: 5,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  consultCardUnselected: {
    backgroundColor: COLORS.white,
    borderColor: COLORS.cardBorderUnselected,
  },
  consultCardSelected: {
    backgroundColor: COLORS.cardBgSelected,
    borderColor: COLORS.cardBorderSelected,
  },
  cardIcon: {
    marginBottom: 10,
  },
  consultTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textGreen,
    textAlign: 'center',
  },
  consultTitleSelected: {
    color: COLORS.textGreen, 
  },
  consultSubtitle: {
    fontSize: 11,
    color: COLORS.textGreen,
    textAlign: 'center',
    marginTop: 5,
    paddingHorizontal: 2,
  },

  // --- Bottom Section Styles ---
  bottomSection: {
    backgroundColor: COLORS.lightGreenBg,
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 30,
    paddingBottom: 40,
  },
  actionCardContainer: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 5,
  },
  actionCard: {
    flex: 1,
    paddingVertical: 20,
    paddingHorizontal: 10,
    borderRadius: 12,
    borderWidth: 1.5,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  actionIcon: {
    marginBottom: 10,
  },
  
  // Urgent Card Specific
  urgentCard: {
    backgroundColor: COLORS.urgentBg,
    borderColor: COLORS.urgentBorder,
  },
  urgentTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.urgentTextPrimary,
    textAlign: 'center',
  },
  urgentSubtitle: {
    fontSize: 13,
    color: COLORS.urgentTextSecondary,
    textAlign: 'center',
    marginTop: 4,
  },

  // Schedule Card Specific
  scheduleCard: {
    backgroundColor: COLORS.scheduleBg,
    borderColor: COLORS.scheduleBorder,
  },
  scheduleTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.scheduleTextPrimary,
    textAlign: 'center',
  },
  scheduleSubtitle: {
    fontSize: 13,
    color: COLORS.scheduleTextSecondary,
    textAlign: 'center',
    marginTop: 4,
  },
});

export default TelehealthScreen;