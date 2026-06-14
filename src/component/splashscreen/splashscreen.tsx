import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  StatusBar,
} from 'react-native';
// Note: Make sure to install react-native-vector-icons for this to work.
// E.g., npm install react-native-vector-icons, then link.
// Common glyph maps include Ionicons, MaterialIcons, etc.
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

// Common colors defined for consistency
const COLORS = {
  background: '#F2FAF6', // Light mint green for screen
  headerLangBg: '#A5BEA1', // Sage green for "Select Language" button
  langText: 'white',
  backArrowIcon: '#0A9D6A', // Same green as buttons
  white: 'white',
  title: '#1A535C', // Dark teal
  subtitle: '#666',
  searchInputBg: '#D4F6DC', // Pailer mint for input
  searchIcon: 'gray',
  searchButtonBg: '#0A9D6A',
  searchButtonText: 'white',
  quickStageCardBg: '#F1FAF6', // Light green for cards
  quickStageIcon: '#0A9D6A',
  quickStageText: '#333',
  dividerLine: '#0A9D6A', // Lighter green for lines
};

// Reusable card component for "Quick Stage" options
const QuickStageCard = ({ iconSet: IconSet, iconName, label, customIconStyle }) => {
  return (
    <View style={styles.quickStageCard}>
      {IconSet && iconName && (
        <IconSet
          name={iconName}
          size={36}
          color={COLORS.quickStageIcon}
          style={[styles.quickStageIcon, customIconStyle]}
        />
      )}
      <Text style={styles.quickStageLabel}>{label}</Text>
    </View>
  );
};

const SelectStageScreen = () => {
  // Data for the 'Quick Stage' options, mapping icons to sets
  const quickStagesData = [
    {
      id: '1',
      iconSet: Ionicons,
      iconName: 'heart-outline',
      label: 'Pre-pregnancy',
    },
    { id: '2', iconSet: Ionicons, iconName: 'happy-outline', label: 'Pregnancy' },
    {
      id: '3',
      iconSet: MaterialIcons,
      iconName: 'child-care',
      label: 'Infants',
    },
    { id: '4', iconSet: Ionicons, iconName: 'people-outline', label: 'Toddlers' },
    {
      id: '5',
      iconSet: MaterialCommunityIcons,
      iconName: 'building-block', // Approximation for custom icon
      label: 'Children',
      customIconStyle: { transform: [{ rotate: '-15deg' }] }, // Tilt a bit
    },
    {
      id: '6',
      iconSet: Ionicons,
      iconName: 'person-outline',
      label: 'Teenagers (11–18 years)',
    },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      {/* Header section with Language Dropdown */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.langButton} activeOpacity={0.7}>
          <Text style={styles.langText}>Select Language</Text>
          <Ionicons name="chevron-down" size={16} color={COLORS.langText} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Back arrow centered white card */}
        <View style={styles.backArrowContainer}>
          <TouchableOpacity style={styles.backArrowCard} activeOpacity={0.7}>
            <Ionicons name="arrow-back" size={24} color={COLORS.backArrowIcon} />
          </TouchableOpacity>
        </View>

        {/* Title and Subtitle */}
        <Text style={styles.title}>
          Select your child's age or pregnancy stage
        </Text>
        <Text style={styles.subtitle}>
          We'll provide guidance tailored to this stage
        </Text>

        {/* Search section white card */}
        <View style={styles.searchCard}>
          <View style={styles.searchFieldContainer}>
            <Ionicons
              name="search"
              size={20}
              color={COLORS.searchIcon}
              style={styles.searchIcon}
            />
            <TextInput
              placeholder="Type age, symptoms, or p"
              style={styles.searchInput}
              placeholderTextColor={COLORS.searchIcon}
            />
          </View>
          <TouchableOpacity style={styles.searchButton} activeOpacity={0.7}>
            <Text style={styles.searchButtonText}>Search</Text>
          </TouchableOpacity>
        </View>

        {/* Divider text with a small visual bar below */}
        <View style={styles.dividerContainer}>
          <Text style={styles.dividerText}>Or choose a quick stage</Text>
          <View style={styles.dividerLine} />
        </View>

        {/* Mapping data to QuickStageCard components */}
        {quickStagesData.map(item => (
          <QuickStageCard key={item.id} {...item} />
        ))}

        {/* A simple line at the very bottom as seen in the third image */}
        <View style={styles.bottomBar} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    paddingTop: 10,
    paddingHorizontal: 15,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    position: 'absolute', // Positioned absolutely on top right
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  langButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.headerLangBg,
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 8,
  },
  langText: {
    color: COLORS.langText,
    fontWeight: '500',
    marginRight: 10,
    fontSize: 15,
  },
  scrollContent: {
    paddingTop: 70, // To avoid content overlapping with absolute header
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  backArrowContainer: {
    alignItems: 'center',
    marginVertical: 20,
  },
  backArrowCard: {
    backgroundColor: COLORS.white,
    padding: 15,
    borderRadius: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: COLORS.title,
    textAlign: 'center',
    marginBottom: 10,
    lineHeight: 34,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.subtitle,
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 22,
  },
  searchCard: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 20,
    marginBottom: 30,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
  },
  searchFieldContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.searchInputBg,
    borderRadius: 12,
    marginBottom: 15,
    paddingHorizontal: 15,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
    color: '#000',
  },
  searchButton: {
    backgroundColor: COLORS.searchButtonBg,
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  searchButtonText: {
    color: COLORS.searchButtonText,
    fontSize: 18,
    fontWeight: '600',
  },
  dividerContainer: {
    alignItems: 'center',
    marginVertical: 20,
  },
  dividerText: {
    fontSize: 22,
    fontWeight: '600',
    color: COLORS.title,
    textAlign: 'center',
    marginBottom: 5,
  },
  dividerLine: {
    height: 3,
    backgroundColor: COLORS.dividerLine,
    width: 60,
    borderRadius: 2,
    marginTop: 5,
  },
  quickStageCard: {
    backgroundColor: COLORS.quickStageCardBg,
    borderWidth: 1,
    borderColor: '#E6E6E6', // Light gray border
    borderRadius: 20,
    paddingVertical: 25,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 10,
  },
  quickStageIcon: {
    marginBottom: 15,
  },
  quickStageLabel: {
    fontSize: 18,
    fontWeight: '500',
    color: COLORS.quickStageText,
    textAlign: 'center',
  },
  bottomBar: {
    height: 4,
    backgroundColor: COLORS.dividerLine,
    width: 40,
    alignSelf: 'center',
    borderRadius: 2,
    marginTop: 15,
  },
});

export default SelectStageScreen;