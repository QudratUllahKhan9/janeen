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

// Vector Icons
import Ionicons from 'react-native-vector-icons/Ionicons';
import Feather from 'react-native-vector-icons/Feather';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';

const COLORS = {
  background: '#FFF7F5', // Very light peach/pinkish background
  white: '#FFFFFF',
  redHeader: '#D32F2F',
  redHeaderDark: '#B71C1C',
  textBrown: '#5C3A21',
  textGrey: '#7A8B88',
  textLightGrey: '#9E9E9E',
  
  warningBg: '#FDECEC',
  warningBorder: '#F9C2C2',
  warningText: '#C81E1E',
  
  gridRed: '#FCE4E4',
  gridRedText: '#B71C1C',
  gridOrange: '#FCECD4',
  gridOrangeText: '#E65100',
  gridBlue: '#E4EEFC',
  gridBlueText: '#0D47A1',
  gridGreen: '#E4FCE9',
  gridGreenText: '#1B5E20',

  btnGreenSolid: '#6BA870',
  btnGreenLight: '#DDF0DF',
  btnGreenLightText: '#4A7C59',
  
  badgePink: '#FCE4E4',
  badgePinkText: '#C81E1E',
  
  mapPlaceholder: '#E2EFE3',
};

const EmergencyScreen = ({ navigation }) => {

  const facilities = [
    {
      id: '1',
      name: 'Islamabad General Hospital',
      type: 'Hospital',
      distance: '1.2 km',
      rating: '4.3',
      address: 'Sector G-8/2, Islamabad',
      is247: true,
    },
    {
      id: '2',
      name: 'Shifa International Hospital',
      type: 'Private Hospital',
      distance: '2.8 km',
      rating: '4.7',
      address: 'Sector H-8/4, Islamabad',
      is247: true,
    },
    {
      id: '3',
      name: 'Family Clinic',
      type: 'Clinic',
      distance: '0.8 km',
      rating: '4.1',
      address: 'Blue Area, Islamabad',
      is247: false,
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.redHeader} />

      {/* --- RED HEADER --- */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={28} color={COLORS.white} />
        </TouchableOpacity>
        <View style={styles.headerTextWrap}>
          <Text style={styles.headerTitle}>Emergency & Places</Text>
          <Text style={styles.headerSubtitle}>Quick access to emergency services</Text>
        </View>
        <View style={styles.phoneIconWrap}>
          <Feather name="phone-call" size={22} color={COLORS.white} />
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* --- WARNING BOX --- */}
        <View style={styles.warningBox}>
          <Feather name="alert-circle" size={24} color={COLORS.warningText} style={styles.warningIcon} />
          <View style={styles.warningTextWrap}>
            <Text style={styles.warningTitle}>In case of emergency</Text>
            <Text style={styles.warningSubtitle}>Call emergency services immediately if you're in danger</Text>
          </View>
        </View>

        {/* --- EMERGENCY NUMBERS CARD --- */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Feather name="phone-call" size={22} color={COLORS.textBrown} />
            <Text style={styles.cardTitle}>Emergency Numbers</Text>
          </View>

          <View style={styles.gridContainer}>
            {/* Box 1 */}
            <TouchableOpacity style={[styles.gridBox, { backgroundColor: COLORS.gridRed }]} activeOpacity={0.8}>
              <Text style={styles.gridEmoji}>🚨</Text>
              <Text style={[styles.gridTitle, { color: COLORS.gridRedText }]}>Emergency Services</Text>
              <Text style={[styles.gridSubtitle, { color: COLORS.gridRedText }]}>911</Text>
            </TouchableOpacity>

            {/* Box 2 */}
            <TouchableOpacity style={[styles.gridBox, { backgroundColor: COLORS.gridOrange }]} activeOpacity={0.8}>
              <Text style={styles.gridEmoji}>☠️</Text>
              <Text style={[styles.gridTitle, { color: COLORS.gridOrangeText }]}>Poison Control</Text>
              <Text style={[styles.gridSubtitle, { color: COLORS.gridOrangeText }]}>1-800-222-1222</Text>
            </TouchableOpacity>

            {/* Box 3 */}
            <TouchableOpacity style={[styles.gridBox, { backgroundColor: COLORS.gridBlue }]} activeOpacity={0.8}>
              <Text style={styles.gridEmoji}>🧠</Text>
              <Text style={[styles.gridTitle, { color: COLORS.gridBlueText }]}>Mental Health Crisis</Text>
              <Text style={[styles.gridSubtitle, { color: COLORS.gridBlueText }]}>988</Text>
            </TouchableOpacity>

            {/* Box 4 */}
            <TouchableOpacity style={[styles.gridBox, { backgroundColor: COLORS.gridGreen }]} activeOpacity={0.8}>
              <Text style={styles.gridEmoji}>🏥</Text>
              <Text style={[styles.gridTitle, { color: COLORS.gridGreenText }]}>Local Hospital</Text>
              <Text style={[styles.gridSubtitle, { color: COLORS.gridGreenText }]}>+92-51-111-222</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* --- NEARBY HEALTHCARE SECTION --- */}
        <View style={styles.sectionHeader}>
          <View style={styles.sectionTitleWrap}>
            <Ionicons name="location-outline" size={24} color={COLORS.textBrown} />
            <Text style={styles.sectionTitle}>Nearby Healthcare</Text>
          </View>
          <TouchableOpacity style={styles.openMapBtn}>
            <Text style={styles.openMapText}>Open Map</Text>
          </TouchableOpacity>
        </View>

        {/* Map Placeholder */}
        <View style={styles.mapPlaceholder}>
          <Text style={styles.mapText}>Interactive map here</Text>
          {/* Simulated Map Markers */}
          <View style={[styles.markerRed, { top: 30, left: 40 }]} />
          <Ionicons name="location" size={40} color={COLORS.btnGreenSolid} style={{ position: 'absolute', bottom: -10, alignSelf: 'center' }} />
          <View style={[styles.markerBlue, { bottom: 30, right: 40 }]} />
        </View>

        {/* --- HEALTHCARE FACILITIES LIST --- */}
        <Text style={[styles.sectionTitle, { marginLeft: 5, marginBottom: 15 }]}>Healthcare Facilities</Text>

        {facilities.map((item) => (
          <View key={item.id} style={styles.facilityCard}>
            <View style={styles.facilityHeader}>
              <View style={styles.facilityInfo}>
                <Text style={styles.facilityName}>{item.name}</Text>
                
                <View style={styles.facilityMetaRow}>
                  <Text style={styles.facilityMetaText}>{item.type}</Text>
                  <Text style={styles.metaDot}>•</Text>
                  <Text style={styles.facilityMetaText}>{item.distance}</Text>
                  <Text style={styles.metaDot}>•</Text>
                  <Text style={styles.facilityMetaText}>⭐ {item.rating}</Text>
                </View>
                
                <Text style={styles.facilityAddress}>{item.address}</Text>
              </View>

              {item.is247 && (
                <View style={styles.badge247}>
                  <Text style={styles.badgeText}>24/7</Text>
                </View>
              )}
            </View>

            <View style={styles.facilityActions}>
              <TouchableOpacity style={styles.callBtn} activeOpacity={0.8}>
                <Text style={styles.callBtnText}>Call Now</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.dirBtn} activeOpacity={0.8}>
                <Text style={styles.dirBtnText}>Directions</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}

      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  
  // Header
  header: { backgroundColor: COLORS.redHeader, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15, paddingVertical: 20, paddingBottom: 30 },
  backBtn: { marginRight: 15 },
  headerTextWrap: { flex: 1 },
  headerTitle: { fontSize: 22, fontWeight: 'bold', color: COLORS.white },
  headerSubtitle: { fontSize: 14, color: COLORS.white, opacity: 0.9, marginTop: 2 },
  phoneIconWrap: { width: 44, height: 44, borderRadius: 22, backgroundColor: COLORS.redHeaderDark, alignItems: 'center', justifyContent: 'center' },

  scrollContent: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 40 },

  // Warning Box
  warningBox: { backgroundColor: COLORS.warningBg, borderColor: COLORS.warningBorder, borderWidth: 1, borderRadius: 12, padding: 15, flexDirection: 'row', alignItems: 'flex-start', marginBottom: 20 },
  warningIcon: { marginTop: 2, marginRight: 15 },
  warningTextWrap: { flex: 1 },
  warningTitle: { fontSize: 18, fontWeight: 'bold', color: COLORS.warningText, marginBottom: 5 },
  warningSubtitle: { fontSize: 15, color: COLORS.warningText, lineHeight: 22 },

  // General Card
  card: { backgroundColor: COLORS.white, borderRadius: 16, padding: 20, marginBottom: 25, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 5 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
  cardTitle: { fontSize: 18, fontWeight: 'bold', color: COLORS.textBrown, marginLeft: 10 },

  // Grid
  gridContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  gridBox: { width: '48%', borderRadius: 12, padding: 15, marginBottom: 15, justifyContent: 'center' },
  gridEmoji: { fontSize: 28, marginBottom: 10 },
  gridTitle: { fontSize: 15, fontWeight: 'bold', marginBottom: 5, lineHeight: 20 },
  gridSubtitle: { fontSize: 13 },

  // Section Headers
  sectionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 15, marginLeft: 5 },
  sectionTitleWrap: { flexDirection: 'row', alignItems: 'center' },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: COLORS.textBrown, marginLeft: 8 },
  openMapBtn: { backgroundColor: COLORS.btnGreenSolid, paddingVertical: 8, paddingHorizontal: 15, borderRadius: 8 },
  openMapText: { color: COLORS.white, fontWeight: '600', fontSize: 14 },

  // Map Placeholder
  mapPlaceholder: { backgroundColor: COLORS.mapPlaceholder, height: 160, borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginBottom: 25, position: 'relative', overflow: 'hidden' },
  mapText: { color: COLORS.btnGreenSolid, fontSize: 16, fontWeight: '500' },
  markerRed: { position: 'absolute', width: 20, height: 20, borderRadius: 10, backgroundColor: '#E53935', borderWidth: 4, borderColor: '#FFCDD2' },
  markerBlue: { position: 'absolute', width: 20, height: 20, borderRadius: 10, backgroundColor: '#1E88E5', borderWidth: 4, borderColor: '#BBDEFB' },

  // Facility Card
  facilityCard: { backgroundColor: COLORS.white, borderRadius: 16, padding: 18, marginBottom: 15, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 5 },
  facilityHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 15 },
  facilityInfo: { flex: 1, paddingRight: 10 },
  facilityName: { fontSize: 17, fontWeight: 'bold', color: COLORS.textBrown, marginBottom: 6 },
  facilityMetaRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 6, flexWrap: 'wrap' },
  facilityMetaText: { fontSize: 14, color: COLORS.btnGreenSolid },
  metaDot: { fontSize: 14, color: COLORS.textLightGrey, marginHorizontal: 6 },
  facilityAddress: { fontSize: 14, color: COLORS.btnGreenSolid, opacity: 0.8 },
  
  badge247: { backgroundColor: COLORS.badgePink, paddingVertical: 4, paddingHorizontal: 8, borderRadius: 4 },
  badgeText: { color: COLORS.badgePinkText, fontSize: 12, fontWeight: 'bold' },

  facilityActions: { flexDirection: 'row', justifyContent: 'space-between' },
  callBtn: { flex: 1, backgroundColor: COLORS.btnGreenSolid, paddingVertical: 12, borderRadius: 8, alignItems: 'center', marginRight: 10 },
  callBtnText: { color: COLORS.white, fontSize: 15, fontWeight: '600' },
  dirBtn: { flex: 1, backgroundColor: COLORS.btnGreenLight, paddingVertical: 12, borderRadius: 8, alignItems: 'center' },
  dirBtnText: { color: COLORS.btnGreenLightText, fontSize: 15, fontWeight: '600' },
});

export default EmergencyScreen;