import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';

import Icon from 'react-native-vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';

/*
==================================================
ANDROID EMULATOR:
http://10.0.2.2:8080

REAL DEVICE:
http://YOUR_PC_IP:8080
==================================================
*/

const API_BASE = 'http://10.57.233.21:8080/api/v1';

const OvulationCalculator = ({ navigation }) => {
  const [shortestCycle, setShortestCycle] =
    useState('');

      const [token, setToken] = useState('');
    
  const [longestCycle, setLongestCycle] =
    useState('');

  const [cycleStartDate, setCycleStartDate] =
    useState('');

  const [result, setResult] =
    useState(null);

  const [loading, setLoading] =
    useState(false);

  const [fetchingData, setFetchingData] =
    useState(true);

  const [error, setError] =
    useState('');

 

  /* ==========================================
     FORMAT DATE
  ========================================== */

  useEffect(() => {
    const fetchToken = async () => {
      try {
        const savedToken = await AsyncStorage.getItem('token');
        if (savedToken) {
          setToken(savedToken);
          console.log('Token Loaded Successfully');
        } else {
          console.log('No token found in AsyncStorage');
        }
      } catch (error) {
        console.error('Failed to load token from AsyncStorage:', error);
      } finally {
        setIsTokenLoaded(true); // Token check complete ho gaya
      }
    };

    fetchToken();
  }, []);


  const formatDate = value => {
    if (!value) return '';

    const date = new Date(value);

    if (isNaN(date.getTime())) {
      return '';
    }

    return date.toLocaleDateString();
  };

  const formatInputDate = value => {
    if (!value) return '';

    const date = new Date(value);

    if (isNaN(date.getTime())) {
      return '';
    }

    return date.toISOString().split('T')[0];
  };

  /* ==========================================
     LOAD USER
  ========================================== */

  useEffect(() => {
    const userToken = token;

    if (userToken) {
      setToken(userToken);

      fetchLastCalculation(userToken);
    } else {
      setFetchingData(false);
    }
  }, []);

  /* ==========================================
     FETCH LAST CALCULATION
  ========================================== */

  const fetchLastCalculation = async authToken => {
    try {
      setFetchingData(true);

      const response = await fetch(
        `${API_BASE}/users/adult/getUser`,
        {
          method: 'GET',

          headers: {
            'Content-Type':
              'application/json',

            Authorization: `Bearer ${authToken}`,
          },
        },
      );

      /*
      =====================================
      SAFE JSON PARSE
      =====================================
      */

      const text = await response.text();

      console.log(
        'GET USER RESPONSE:',
        text,
      );

      let data;

      try {
        data = JSON.parse(text);
      } catch (e) {
        throw new Error(
          'Server returned invalid JSON',
        );
      }

      if (
        data?.success &&
        data?.data?.fertilityData
      ) {
        const fertilityData =
          data.data.fertilityData;

        setShortestCycle(
          fertilityData.shortestCycle
            ? fertilityData.shortestCycle.toString()
            : '',
        );

        setLongestCycle(
          fertilityData.longestCycle
            ? fertilityData.longestCycle.toString()
            : '',
        );

        setCycleStartDate(
          formatInputDate(
            fertilityData.cycleStartDate,
          ),
        );

        setResult({
          fertileWindow: {
            startDay:
              fertilityData.fertileStartDay,

            endDay:
              fertilityData.fertileEndDay,

            startDate: formatDate(
              fertilityData.fertileStartDate,
            ),

            endDate: formatDate(
              fertilityData.fertileEndDate,
            ),
          },

          estimatedOvulation: {
            day:
              fertilityData.estimatedOvulationDay,

            date: formatDate(
              fertilityData.estimatedOvulationDate,
            ),
          },
        });
      }
    } catch (err) {
      console.log(
        'FETCH ERROR:',
        err,
      );

      setError(
        err.message ||
          'Failed to load data',
      );
    } finally {
      setFetchingData(false);
    }
  };

  /* ==========================================
     CALCULATE
  ========================================== */

  const handleSubmit = async () => {
    try {
      setError('');
      setLoading(true);

      if (
        !shortestCycle ||
        !longestCycle ||
        !cycleStartDate
      ) {
        Alert.alert(
          'Validation',
          'Please fill all fields',
        );

        return;
      }

      const response = await fetch(
        `${API_BASE}/users/ovulation`,
        {
          method: 'POST',

          headers: {
            'Content-Type':
              'application/json',

            Authorization: `Bearer ${token}`,
          },

          body: JSON.stringify({
            shortestCycle:
              Number(shortestCycle),

            longestCycle:
              Number(longestCycle),

            cycleStartDate,
          }),
        },
      );

      /*
      =====================================
      SAFE JSON PARSE
      =====================================
      */

      const text = await response.text();

      console.log(
        'OVULATION RESPONSE:',
        text,
      );

      let data;

      try {
        data = JSON.parse(text);
      } catch (e) {
        throw new Error(
          'Server returned invalid JSON',
        );
      }

      if (!response.ok) {
        throw new Error(
          data?.message ||
            'Something went wrong',
        );
      }

      const apiData = data.data;

      setResult({
        fertileWindow: {
          startDay:
            apiData.fertileStartDay,

          endDay:
            apiData.fertileEndDay,

          startDate: formatDate(
            apiData.fertileStartDate,
          ),

          endDate: formatDate(
            apiData.fertileEndDate,
          ),
        },

        estimatedOvulation: {
          day:
            apiData.estimatedOvulationDay,

          date: formatDate(
            apiData.estimatedOvulationDate,
          ),
        },
      });
    } catch (err) {
      console.log(
        'SUBMIT ERROR:',
        err,
      );

      setError(
        err.message ||
          'Something went wrong',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{
        paddingBottom: 40,
      }}
      showsVerticalScrollIndicator={
        false
      }>
      
      {/* HEADER */}

      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() =>
            navigation.goBack()
          }>
          
          <Icon
            name="arrow-back"
            size={24}
            color="#2A2A72"
          />
        </TouchableOpacity>

        <View style={styles.headerRow}>
          <Icon
            name="heart"
            size={24}
            color="#2A2A72"
          />

          <Text style={styles.headerTitle}>
            Ovulation Calculator
          </Text>
        </View>
      </View>

      {/* LOADING */}

      {fetchingData ? (
        <View style={styles.loaderBox}>
          <ActivityIndicator
            size="large"
            color="#2A2A72"
          />

          <Text style={styles.loadingText}>
            Loading your data...
          </Text>
        </View>
      ) : (
        <>
          {/* SHORTEST */}

          <View style={styles.inputBox}>
            <Text style={styles.label}>
              Shortest Cycle (days)
            </Text>

            <View
              style={
                styles.inputContainer
              }>
              
              <Icon
                name="time-outline"
                size={20}
                color="#2A2A72"
              />

              <TextInput
                value={shortestCycle}
                onChangeText={
                  setShortestCycle
                }
                placeholder="e.g. 26"
                placeholderTextColor="#666"
                keyboardType="numeric"
                style={styles.input}
              />
            </View>
          </View>

          {/* LONGEST */}

          <View style={styles.inputBox}>
            <Text style={styles.label}>
              Longest Cycle (days)
            </Text>

            <View
              style={
                styles.inputContainer
              }>
              
              <Icon
                name="time-outline"
                size={20}
                color="#2A2A72"
              />

              <TextInput
                value={longestCycle}
                onChangeText={
                  setLongestCycle
                }
                placeholder="e.g. 30"
                placeholderTextColor="#666"
                keyboardType="numeric"
                style={styles.input}
              />
            </View>
          </View>

          {/* DATE */}

          <View style={styles.inputBox}>
            <Text style={styles.label}>
              First Day of Last Period
            </Text>

            <View
              style={
                styles.inputContainer
              }>
              
              <Icon
                name="calendar-outline"
                size={20}
                color="#2A2A72"
              />

              <TextInput
                value={cycleStartDate}
                onChangeText={
                  setCycleStartDate
                }
                placeholder="YYYY-MM-DD"
                placeholderTextColor="#666"
                style={styles.input}
              />
            </View>
          </View>

          {/* BUTTON */}

          <TouchableOpacity
            style={styles.button}
            onPress={handleSubmit}
            disabled={loading}>
            
            {loading ? (
              <View
                style={
                  styles.loadingRow
                }>
                
                <ActivityIndicator
                  size="small"
                  color="#fff"
                />

                <Text
                  style={
                    styles.buttonText
                  }>
                  Calculating...
                </Text>
              </View>
            ) : (
              <Text
                style={
                  styles.buttonText
                }>
                Calculate
              </Text>
            )}
          </TouchableOpacity>

          {/* ERROR */}

          {error ? (
            <View style={styles.errorBox}>
              <Text
                style={
                  styles.errorText
                }>
                {error}
              </Text>
            </View>
          ) : null}

          {/* EMPTY */}

          {!result && !error ? (
            <View style={styles.emptyBox}>
              
              <Icon
                name="calendar"
                size={50}
                color="#2A2A72"
              />

              <Text style={styles.emptyTitle}>
                No calculation found yet
              </Text>

              <Text style={styles.emptyDesc}>
                Enter your cycle information
                above to get started
              </Text>
            </View>
          ) : null}

          {/* RESULT */}

          {result ? (
            <View style={styles.resultBox}>
              
              <View
                style={
                  styles.resultHeader
                }>
                
                <Icon
                  name="heart"
                  size={22}
                  color="#2A2A72"
                />

                <Text
                  style={
                    styles.resultTitle
                  }>
                  Your Fertility Results
                </Text>
              </View>

              {/* FERTILE */}

              <View style={styles.card}>
                <View
                  style={
                    styles.cardRow
                  }>
                  
                  <Icon
                    name="calendar-outline"
                    size={22}
                    color="#5959af"
                  />

                  <View
                    style={{
                      marginLeft: 12,
                      flex: 1,
                    }}>
                    
                    <Text
                      style={
                        styles.cardTitle
                      }>
                      Fertile Window
                    </Text>

                    <Text
                      style={
                        styles.greenText
                      }>
                      Day{' '}
                      {
                        result
                          .fertileWindow
                          .startDay
                      }{' '}
                      to Day{' '}
                      {
                        result
                          .fertileWindow
                          .endDay
                      }
                    </Text>

                    <Text
                      style={
                        styles.greenSmall
                      }>
                      {
                        result
                          .fertileWindow
                          .startDate
                      }{' '}
                      →{' '}
                      {
                        result
                          .fertileWindow
                          .endDate
                      }
                    </Text>
                  </View>
                </View>
              </View>

              {/* OVULATION */}

              <View style={styles.card}>
                <View
                  style={
                    styles.cardRow
                  }>
                  
                  <Icon
                    name="heart"
                    size={22}
                    color="#5959af"
                  />

                  <View
                    style={{
                      marginLeft: 12,
                      flex: 1,
                    }}>
                    
                    <Text
                      style={
                        styles.cardTitle
                      }>
                      Estimated Ovulation
                    </Text>

                    <Text
                      style={
                        styles.greenText
                      }>
                      Day{' '}
                      {
                        result
                          .estimatedOvulation
                          .day
                      }
                    </Text>

                    <Text
                      style={
                        styles.greenSmall
                      }>
                      {
                        result
                          .estimatedOvulation
                          .date
                      }
                    </Text>
                  </View>
                </View>
              </View>

              {/* NOTE */}

              <View style={styles.noteBox}>
                <Text style={styles.noteText}>
                  💡 Ovulation usually occurs
                  near the middle of the
                  fertile window. This
                  calculation is for planning
                  purposes only and should
                  not replace medical advice.
                </Text>
              </View>
            </View>
          ) : null}
        </>
      )}
    </ScrollView>
  );
};

export default OvulationCalculator;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f0',
    padding: 18,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 25,
  },

  backBtn: {
    padding: 10,
    backgroundColor: '#fff',
    borderRadius: 30,
    marginRight: 14,
  },

  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2A2A72',
    marginLeft: 10,
  },

  loaderBox: {
    marginTop: 80,
    alignItems: 'center',
  },

  loadingText: {
    marginTop: 14,
    color: '#666',
  },

  inputBox: {
    marginBottom: 18,
  },

  label: {
    fontSize: 15,
    fontWeight: '700',
    color: '#2A2A72',
    marginBottom: 8,
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#cdffcd',
    borderRadius: 14,
    paddingHorizontal: 14,
  },

  input: {
    flex: 1,
    height: 55,
    marginLeft: 10,
    color: '#000',
  },

  button: {
    backgroundColor: '#2A2A72',
    height: 55,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    marginLeft: 8,
  },

  loadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  errorBox: {
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FECACA',
    padding: 14,
    borderRadius: 12,
    marginTop: 20,
  },

  errorText: {
    color: '#DC2626',
    textAlign: 'center',
    fontWeight: '600',
  },

  emptyBox: {
    backgroundColor: '#fef6d7',
    padding: 25,
    borderRadius: 18,
    alignItems: 'center',
    marginTop: 25,
  },

  emptyTitle: {
    color: '#2A2A72',
    fontWeight: 'bold',
    marginTop: 14,
    fontSize: 16,
  },

  emptyDesc: {
    color: '#666',
    textAlign: 'center',
    marginTop: 8,
  },

  resultBox: {
    backgroundColor: '#fef6d7',
    borderRadius: 20,
    padding: 18,
    marginTop: 25,
    borderWidth: 2,
    borderColor: '#cdffcd',
  },

  resultHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },

  resultTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2A2A72',
    marginLeft: 10,
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
  },

  cardRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },

  cardTitle: {
    fontWeight: 'bold',
    color: '#5959af',
    marginBottom: 4,
  },

  greenText: {
    color: 'green',
    fontWeight: '600',
  },

  greenSmall: {
    color: 'green',
    marginTop: 5,
    fontSize: 12,
  },

  noteBox: {
    backgroundColor: '#f0f4f0',
    padding: 14,
    borderRadius: 12,
    marginTop: 10,
  },

  noteText: {
    color: '#000',
    fontSize: 12,
    lineHeight: 20,
  },
});