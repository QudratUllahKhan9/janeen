import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Feather from 'react-native-vector-icons/Feather';

const COLORS = {
  background: '#F8FAF9', 
  white: '#FFFFFF', 
  textDark: '#333333',
  textBrown: '#694931', 
  textGrey: '#666666', 
  fabGreen: '#4ADE80',
  primaryBlue: '#21438F', 
  lightBlueBg: '#F3F7FA', 
  borderColor: '#E2E8F0'
};

const ProfileDashboardScreen = ({ navigation, route }) => {
  const params = route?.params || {};
  const userData = params.user || { 
    name: 'Ali Khan', 
    email: 'alikid1@example.com', 
    gender: 'Child', 
    category: 'Toddler (1–3 years)' 
  };
  
  const isChild = userData.gender?.toLowerCase() === 'child';
  
  // States for expandable sections
  const [isCognitiveExpanded, setIsCognitiveExpanded] = useState(true);
  const [isSafetyExpanded, setIsSafetyExpanded] = useState(true); // New state for Safety section

  const Section = ({ title, icon, children }) => (
    <View style={styles.whiteCard}>
      <Text style={styles.cardTitle}>{icon} {title}</Text>
      <View style={styles.cardDivider} />
      {children}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {isChild ? (
          <>
            <Section title="Basic Information" icon="👤">
              <View style={styles.infoRow}><Text style={styles.bold}>Name:</Text><Text style={styles.infoText}> {userData.name}</Text></View>
              <View style={styles.infoRow}><Text style={styles.bold}>Email:</Text><Text style={styles.infoText}> {userData.email}</Text></View>
              <View style={styles.infoRow}><Text style={styles.bold}>Gender:</Text><Text style={styles.infoText}> Male</Text></View>
              <View style={styles.infoRow}><Text style={styles.bold}>Age:</Text><Text style={styles.infoText}> {userData.category}</Text></View>
              <View style={styles.infoRow}><Text style={styles.bold}>Height:</Text><Text style={styles.infoText}> cm</Text></View>
              <View style={styles.infoRow}><Text style={styles.bold}>Weight:</Text><Text style={styles.infoText}> kg</Text></View>
              <View style={styles.infoRow}><Text style={styles.bold}>Blood Group:</Text></View>
            </Section>

            <Section title="Developmental Milestones" icon="📈">
               <Text style={styles.listItemText}>• Walks, runs, and climbs with confidence</Text>
               <Text style={styles.listItemText}>• Begins forming simple sentences</Text>
               <Text style={styles.listItemText}>• Understands instructions and routines</Text>
            </Section>

            <Section title="Feeding & Nutrition" icon="🍽️">
               <Text style={styles.paragraphText}>3 meals + 2 snacks daily. Encourage self-feeding with spoon and fork.</Text>
            </Section>

            <Section title="Sleep Patterns" icon="😴">
               <Text style={styles.paragraphText}>10–14 hours of total sleep per day. Consistent bedtime routines help.</Text>
            </Section>

            {/* Cognitive & Learning Activities Section */}
            <View style={styles.accordionContainer}>
              <TouchableOpacity 
                style={styles.accordionHeader} 
                onPress={() => setIsCognitiveExpanded(!isCognitiveExpanded)}
                activeOpacity={0.8}
              >
                <View style={styles.accordionTitleRow}>
                  <Text style={styles.accordionIcon}>🧠</Text>
                  <Text style={styles.accordionTitle}>Cognitive & Learning Activities</Text>
                </View>
                <Feather 
                  name={isCognitiveExpanded ? "chevron-up" : "chevron-down"} 
                  size={24} 
                  color={COLORS.primaryBlue} 
                />
              </TouchableOpacity>

              {isCognitiveExpanded && (
                <View style={styles.accordionBody}>
                  <Text style={styles.bulletItem}>Read simple storybooks daily</Text>
                  <Text style={styles.bulletItem}>Play naming games for colors and objects</Text>
                  <Text style={styles.bulletItem}>Encourage pretend play (kitchen, doctor set, etc.)</Text>
                  <Text style={styles.bulletItem}>Play puzzles or stacking toys</Text>
                  <Text style={styles.bulletItem}>Outdoor play for motor skill development</Text>
                  <Text style={styles.bulletItem}>Count objects to develop basic math sense</Text>
                </View>
              )}
            </View>

            {/* Safety Guidance Section */}
            <View style={styles.accordionContainer}>
              <TouchableOpacity 
                style={styles.accordionHeader} 
                onPress={() => setIsSafetyExpanded(!isSafetyExpanded)}
                activeOpacity={0.8}
              >
                <View style={styles.accordionTitleRow}>
                  <Text style={styles.accordionIcon}>🛡️</Text>
                  <Text style={styles.accordionTitle}>Safety Guidance</Text>
                </View>
                <Feather 
                  name={isSafetyExpanded ? "chevron-up" : "chevron-down"} 
                  size={24} 
                  color={COLORS.primaryBlue} 
                />
              </TouchableOpacity>

              {isSafetyExpanded && (
                <View style={styles.accordionBody}>
                  <Text style={styles.bulletItem}>Secure furniture to avoid tipping</Text>
                  <Text style={styles.bulletItem}>Use safety gates for stairs</Text>
                  <Text style={styles.bulletItem}>Avoid small choking hazards</Text>
                  <Text style={styles.bulletItem}>Supervise near water and bathrooms</Text>
                  <Text style={styles.bulletItem}>Keep medicines and cleaning products locked</Text>
                  <Text style={styles.bulletItem}>Teach simple safety words like 'stop'</Text>
                </View>
              )}
            </View>
          </>
        ) : (
          <View style={styles.whiteCard}><Text>Adult Dashboard View...</Text></View>
        )}
      </ScrollView>

      {/* Floating Chat Button */}
      <TouchableOpacity style={styles.fab} activeOpacity={0.9} onPress={() => navigation.navigate('ChatScreen')}>
        <Ionicons name="chatbubble-outline" size={24} color={COLORS.white} style={styles.fabIcon} />
        <Text style={styles.fabText}>Chat with us</Text>
      </TouchableOpacity>

    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: COLORS.background 
  },
  scrollContent: { 
    padding: 16, 
    paddingBottom: 100 
  },
  whiteCard: { 
    backgroundColor: COLORS.white, 
    borderRadius: 16, 
    padding: 20, 
    marginBottom: 16, 
    borderWidth: 1,
    borderColor: '#F0F0F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2 
  },
  cardTitle: { 
    fontSize: 18, 
    fontWeight: '700', 
    color: COLORS.textDark, 
    marginBottom: 8 
  },
  cardDivider: {
    height: 1,
    backgroundColor: '#F0F0F0',
    marginBottom: 12
  },
  infoRow: { 
    flexDirection: 'row', 
    paddingVertical: 6,
    justifyContent: 'space-between' 
  },
  bold: { 
    fontWeight: '600', 
    color: COLORS.textGrey 
  },
  infoText: {
    color: COLORS.textDark,
    fontWeight: '500'
  },
  listItemText: {
    color: COLORS.textDark,
    fontSize: 15,
    lineHeight: 24,
    marginBottom: 4
  },
  paragraphText: {
    color: COLORS.textDark,
    fontSize: 15,
    lineHeight: 22
  },
  
  // Expandable Section Styles
  accordionContainer: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.borderColor,
    overflow: 'hidden'
  },
  accordionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.lightBlueBg,
    paddingVertical: 18,
    paddingHorizontal: 16,
  },
  accordionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  accordionIcon: {
    fontSize: 18,
    marginRight: 8,
  },
  accordionTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: COLORS.primaryBlue,
    flexShrink: 1,
  },
  accordionBody: {
    padding: 20,
    backgroundColor: COLORS.white,
  },
  bulletItem: {
    fontSize: 15,
    color: '#475569',
    lineHeight: 24,
    marginBottom: 14,
  },

  // Floating Chat Button Styles
  fab: { 
    position: 'absolute', 
    bottom: 25, 
    right: 20, 
    backgroundColor: COLORS.fabGreen, 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingVertical: 14,
    paddingHorizontal: 20, 
    borderRadius: 30, 
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 5,
  },
  fabIcon: {
    marginRight: 8
  },
  fabText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold'
  }
});

export default ProfileDashboardScreen;