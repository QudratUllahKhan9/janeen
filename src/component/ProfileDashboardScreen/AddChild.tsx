import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  Modal,
  FlatList,
} from 'react-native';

import axios from 'axios';
import Icon from 'react-native-vector-icons/Ionicons';

const AddChildScreen = ({ navigation, route }) => {
  const { id } = route.params || {};

  const [showAgeModal, setShowAgeModal] = useState(false);

  const ageGroups = [
    'Newborn (0–12 months)',
    'Toddler (1–3 years)',
    'Preschooler (3–5 years)',
    'SchoolAge (6–12 years)',
    'Teen (13–17 years)',
    'YoungAdult (18–21 years)',
  ];

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    gender: 'child',
    childStage: '',
    birthDate: '',
    acceptTerms: false,
  });

  const [errors, setErrors] = useState({});

  const handleChange = (name, value) => {
    setFormData({
      ...formData,
      [name]: value,
    });

    setErrors({
      ...errors,
      [name]: '',
    });
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim())
      newErrors.name = 'Full name is required';

    if (!formData.email.trim())
      newErrors.email = 'Email is required';

    if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = 'Enter valid email';

    if (!formData.phone.trim())
      newErrors.phone = 'Phone number is required';

    if (!formData.password)
      newErrors.password = 'Password is required';

    if (formData.password.length < 6)
      newErrors.password =
        'Password must be at least 6 characters';

    if (
      formData.confirmPassword !== formData.password
    ) {
      newErrors.confirmPassword =
        'Passwords do not match';
    }

    if (!formData.birthDate)
      newErrors.birthDate =
        'Birth date is required';

    if (!formData.acceptTerms)
      newErrors.acceptTerms =
        'Accept terms & conditions';

    if (
      formData.gender === 'child' &&
      !formData.childStage
    ) {
      newErrors.childStage =
        'Please select age group';
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    const payload = {
      name: formData.name,
      email: formData.email,
      password: formData.password,
      gender: 'Child',
      category: formData.childStage,
      role: 'child',
      birthDate: formData.birthDate,
      parentId: id,
    };

    const cleanPayload = Object.fromEntries(
      Object.entries(payload).filter(([_, v]) => v)
    );

    try {
      const res = await axios.post(
        'http://10.57.233.21:8080/api/v1/users/child/createChild',
        cleanPayload,
        {
          headers: {
            'Content-Type': 'application/json',
          },
        },
      );

      console.log('Response:', res.data);

      Alert.alert(
        'Success',
        'Child created successfully',
      );

      navigation.navigate('ProfileDashboardScreen');
    } catch (err) {
      console.log(
        'Registration failed:',
        err.response?.data || err.message,
      );

      Alert.alert(
        'Error',
        err.response?.data?.message ||
          'Something went wrong',
      );
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{
        paddingBottom: 50,
      }}
      showsVerticalScrollIndicator={false}>
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}>
          <Icon
            name="arrow-back"
            size={24}
            color="#6c8f3d"
          />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>
          Create Account (Child)
        </Text>
      </View>

      {/* Full Name */}
      <InputField
        label="Full Name"
        icon="person-outline"
        placeholder="Enter full name"
        value={formData.name}
        onChangeText={text =>
          handleChange('name', text)
        }
        error={errors.name}
      />

      {/* Email */}
      <InputField
        label="Email"
        icon="mail-outline"
        placeholder="Enter email"
        value={formData.email}
        onChangeText={text =>
          handleChange('email', text)
        }
        error={errors.email}
      />

      {/* Phone */}
      <InputField
        label="Phone Number"
        icon="call-outline"
        placeholder="Enter phone number"
        keyboardType="phone-pad"
        value={formData.phone}
        onChangeText={text =>
          handleChange('phone', text)
        }
        error={errors.phone}
      />

      {/* Password */}
      <InputField
        label="Password"
        icon="lock-closed-outline"
        placeholder="Enter password"
        secureTextEntry
        value={formData.password}
        onChangeText={text =>
          handleChange('password', text)
        }
        error={errors.password}
      />

      {/* Confirm Password */}
      <InputField
        label="Confirm Password"
        icon="lock-closed-outline"
        placeholder="Re-enter password"
        secureTextEntry
        value={formData.confirmPassword}
        onChangeText={text =>
          handleChange('confirmPassword', text)
        }
        error={errors.confirmPassword}
      />

      {/* Age Group */}
      <Text style={styles.label}>
        Select Age Group
      </Text>

      <TouchableOpacity
        style={styles.selectBox}
        onPress={() => setShowAgeModal(true)}>
        
        <Text
          style={{
            color: formData.childStage
              ? '#000'
              : '#777',
          }}>
          {formData.childStage ||
            'Select Age Group'}
        </Text>

        <Icon
          name="chevron-down"
          size={20}
          color="#000"
        />
      </TouchableOpacity>

      {errors.childStage && (
        <Text style={styles.error}>
          {errors.childStage}
        </Text>
      )}

      {/* Birth Date */}
      <InputField
        label="Birth Date"
        icon="calendar-outline"
        placeholder="YYYY-MM-DD"
        value={formData.birthDate}
        onChangeText={text =>
          handleChange('birthDate', text)
        }
        error={errors.birthDate}
      />

      {/* Terms */}
      <TouchableOpacity
        style={styles.termsContainer}
        onPress={() =>
          handleChange(
            'acceptTerms',
            !formData.acceptTerms,
          )
        }>
        
        <View
          style={[
            styles.checkbox,
            formData.acceptTerms &&
              styles.checkboxActive,
          ]}>
          {formData.acceptTerms && (
            <Icon
              name="checkmark"
              size={14}
              color="#fff"
            />
          )}
        </View>

        <Text style={styles.termsText}>
          I agree to the{' '}
          <Text style={styles.linkText}>
            Terms of Service
          </Text>{' '}
          and{' '}
          <Text style={styles.linkText}>
            Privacy Policy
          </Text>
        </Text>
      </TouchableOpacity>

      {errors.acceptTerms && (
        <Text style={styles.error}>
          {errors.acceptTerms}
        </Text>
      )}

      {/* Submit Button */}
      <TouchableOpacity
        style={styles.button}
        onPress={handleSubmit}>
        <Text style={styles.buttonText}>
          Create Child Account
        </Text>
      </TouchableOpacity>

      {/* AGE MODAL */}
      <Modal
        visible={showAgeModal}
        transparent
        animationType="slide">
        
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            
            <Text style={styles.modalTitle}>
              Select Age Group
            </Text>

            <FlatList
              data={ageGroups}
              keyExtractor={(item, index) =>
                index.toString()
              }
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.optionItem}
                  onPress={() => {
                    handleChange(
                      'childStage',
                      item,
                    );
                    setShowAgeModal(false);
                  }}>
                  
                  <Text
                    style={styles.optionText}>
                    {item}
                  </Text>
                </TouchableOpacity>
              )}
            />

            <TouchableOpacity
              style={styles.closeBtn}
              onPress={() =>
                setShowAgeModal(false)
              }>
              
              <Text style={{ color: '#fff' }}>
                Close
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
};

const InputField = ({
  label,
  icon,
  error,
  ...props
}) => {
  return (
    <View style={{ marginBottom: 18 }}>
      <Text style={styles.label}>
        {label}
      </Text>

      <View
        style={[
          styles.inputContainer,
          error && {
            borderColor: 'red',
          },
        ]}>
        
        <Icon
          name={icon}
          size={20}
          color="#89b089"
          style={{ marginRight: 10 }}
        />

        <TextInput
          placeholderTextColor="#777"
          style={styles.input}
          {...props}
        />
      </View>

      {error && (
        <Text style={styles.error}>
          {error}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#4CAF50',
    padding: 20,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 30,
  },

  backBtn: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 10,
  },

  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    marginLeft: 15,
  },

  label: {
    color: '#fff',
    marginBottom: 8,
    fontWeight: '600',
    fontSize: 15,
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgb(206,247,206)',
    borderWidth: 1,
    borderColor: '#cbd5cb',
    borderRadius: 12,
    paddingHorizontal: 15,
  },

  input: {
    flex: 1,
    height: 52,
    color: '#000',
  },

  selectBox: {
    backgroundColor: 'rgb(206,247,206)',
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  termsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 15,
  },

  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },

  checkboxActive: {
    backgroundColor: '#000',
    borderColor: '#000',
  },

  termsText: {
    flex: 1,
    color: '#fff',
    lineHeight: 22,
  },

  linkText: {
    color: '#000',
    fontWeight: 'bold',
  },

  button: {
    backgroundColor: '#000',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 30,
  },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },

  error: {
    color: 'red',
    marginTop: 5,
    fontWeight: '600',
  },

  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: 20,
  },

  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    maxHeight: '70%',
  },

  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  optionItem: {
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },

  optionText: {
    color: '#000',
    fontSize: 15,
  },

  closeBtn: {
    backgroundColor: '#000',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
});

export default AddChildScreen;