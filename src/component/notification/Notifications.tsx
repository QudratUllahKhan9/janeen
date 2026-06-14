import React, { useEffect, useState, useCallback } from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Alert,
  RefreshControl,
} from 'react-native';

import Icon from 'react-native-vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';

const API_BASE = 'http://10.57.233.21:8080/api/v1';

const Notifications = ({ navigation }) => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notifLoading, setNotifLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const [token, setToken] = useState('');

  const [message, setMessage] = useState({
    type: '',
    text: '',
  });

  const [selectedFrequency, setSelectedFrequency] =
    useState('');

  const [notifications, setNotifications] =
    useState([]);

  /* ------------------------------------------------ */
  /* LOAD TOKEN + INITIAL API */
  /* ------------------------------------------------ */

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    try {
      setLoading(true);

      const savedToken =
        await AsyncStorage.getItem('token');

      if (!savedToken) {
        setLoading(false);
        return;
      }

      setToken(savedToken);

      // BOTH APIs parallel call
      await Promise.all([
        fetchPreference(savedToken),
        fetchNotifications(savedToken),
      ]);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  /* ------------------------------------------------ */
  /* MANUAL REFRESH BUTTON */
  /* ------------------------------------------------ */

  const handleReload = async () => {
    if (!token) return;

    try {
      setRefreshing(true);

      await Promise.all([
        fetchPreference(token),
        fetchNotifications(token),
      ]);

      setMessage({
        type: 'success',
        text: 'Notifications refreshed',
      });

      setTimeout(() => {
        setMessage({
          type: '',
          text: '',
        });
      }, 2000);
    } catch (error) {
      console.log(error);
    } finally {
      setRefreshing(false);
    }
  };

  /* ------------------------------------------------ */
  /* FETCH PREFERENCE */
  /* ------------------------------------------------ */

  const fetchPreference = async authToken => {
    try {
      const res = await fetch(
        `${API_BASE}/users/adult/getUser`,
        {
          headers: {
            Authorization: `Bearer ${authToken}`,
          },
        },
      );

      const data = await res.json();

      if (
        data.success &&
        data.data?.notificationPreferences
      ) {
        const pref =
          data.data.notificationPreferences[0];

        setSelectedFrequency(
          pref?.frequency || '',
        );
      }
    } catch (err) {
      setMessage({
        type: 'error',
        text: 'Failed to load preferences',
      });
    }
  };

  /* ------------------------------------------------ */
  /* SAVE PREFERENCE */
  /* ------------------------------------------------ */

  const handleSavePreference = async (
    frequency,
  ) => {
    try {
      setSaving(true);

      const res = await fetch(
        `${API_BASE}/notifications/preference`,
        {
          method: 'POST',
          headers: {
            'Content-Type':
              'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            frequency,
          }),
        },
      );

      const data = await res.json();

      if (data.success) {
        setSelectedFrequency(frequency);

        setMessage({
          type: 'success',
          text:
            'Notification preference updated',
        });
      } else {
        setMessage({
          type: 'error',
          text:
            data.message ||
            'Failed to save preference',
        });
      }
    } catch (err) {
      setMessage({
        type: 'error',
        text: 'Error saving preference',
      });
    } finally {
      setSaving(false);
    }
  };

  /* ------------------------------------------------ */
  /* FETCH NOTIFICATIONS */
  /* ------------------------------------------------ */

  const fetchNotifications = async authToken => {
    try {
      setNotifLoading(true);

      const res = await fetch(
        `${API_BASE}/notifications`,
        {
          headers: {
            Authorization: `Bearer ${authToken}`,
          },
        },
      );

      const data = await res.json();

      if (data.success) {
        setNotifications(data.data || []);
      }
    } catch (err) {
      console.log(err);
    } finally {
      setNotifLoading(false);
    }
  };

  /* ------------------------------------------------ */
  /* MARK AS READ */
  /* ------------------------------------------------ */

  const markNotificationRead = async id => {
    try {
      await fetch(
        `${API_BASE}/notifications/read/${id}`,
        {
          method: 'PATCH',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      fetchNotifications(token);
    } catch (err) {
      console.log(err);
    }
  };

  /* ------------------------------------------------ */
  /* DELETE NOTIFICATION */
  /* ------------------------------------------------ */

  const deleteNotification = async id => {
    try {
      await fetch(
        `${API_BASE}/notifications/${id}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      fetchNotifications(token);
    } catch (err) {
      console.log(err);
    }
  };

  /* ------------------------------------------------ */
  /* CLEAR ALL */
  /* ------------------------------------------------ */

  const clearAllNotifications = async () => {
    Alert.alert(
      'Clear All',
      'Are you sure?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Yes',
          onPress: async () => {
            try {
              await fetch(
                `${API_BASE}/notifications`,
                {
                  method: 'DELETE',
                  headers: {
                    Authorization: `Bearer ${token}`,
                  },
                },
              );

              fetchNotifications(token);
            } catch (err) {
              console.log(err);
            }
          },
        },
      ],
    );
  };

  /* ------------------------------------------------ */
  /* OPTIONS */
  /* ------------------------------------------------ */

  const notificationTypes = [
    {
      id: 'daily',
      title: 'Daily Reminders',
      description:
        'Get daily health tips and reminders',
      icon: 'time-outline',
    },

    {
      id: 'weekly',
      title: 'Weekly Summary',
      description:
        'Receive weekly progress reports',
      icon: 'calendar-outline',
    },

    {
      id: 'monthly',
      title: 'Monthly Overview',
      description:
        'Monthly reports and reminders',
      icon: 'notifications-outline',
    },
  ];

  /* ------------------------------------------------ */
  /* MAIN LOADER */
  /* ------------------------------------------------ */

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator
          size="large"
          color="#059669"
        />

        <Text style={styles.loadingText}>
          Loading Notifications...
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* HEADER */}

      <View style={styles.header}>
        <TouchableOpacity
          onPress={() =>
            navigation.goBack()
          }>
          <Icon
            name="arrow-back"
            size={26}
            color="#065F46"
          />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>
          Notifications
        </Text>

        {/* RELOAD BUTTON */}

        <TouchableOpacity
          onPress={handleReload}
          disabled={refreshing}>
          {refreshing ? (
            <ActivityIndicator
              size="small"
              color="#059669"
            />
          ) : (
            <Icon
              name="reload"
              size={24}
              color="#059669"
            />
          )}
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleReload}
            colors={['#059669']}
          />
        }>
        {/* MESSAGE */}

        {message.text ? (
          <View
            style={[
              styles.messageBox,
              {
                backgroundColor:
                  message.type === 'success'
                    ? '#DCFCE7'
                    : '#FEE2E2',
              },
            ]}>
            <Icon
              name="alert-circle-outline"
              size={20}
              color={
                message.type === 'success'
                  ? '#166534'
                  : '#991B1B'
              }
            />

            <Text
              style={[
                styles.messageText,
                {
                  color:
                    message.type ===
                    'success'
                      ? '#166534'
                      : '#991B1B',
                },
              ]}>
              {message.text}
            </Text>
          </View>
        ) : null}

        {/* CURRENT PREF */}

        {selectedFrequency ? (
          <View style={styles.currentPrefBox}>
            <Text style={styles.currentTitle}>
              Current Preference
            </Text>

            <Text style={styles.currentText}>
              You receive{' '}
              <Text
                style={{
                  fontWeight: 'bold',
                }}>
                {selectedFrequency}
              </Text>{' '}
              notifications
            </Text>
          </View>
        ) : null}

        {/* OPTIONS */}

        <Text style={styles.sectionTitle}>
          Choose Notification Type
        </Text>

        {notificationTypes.map(item => {
          const active =
            selectedFrequency === item.id;

          return (
            <TouchableOpacity
              key={item.id}
              activeOpacity={0.8}
              disabled={saving}
              onPress={() =>
                handleSavePreference(
                  item.id,
                )
              }
              style={[
                styles.optionCard,
                active &&
                  styles.activeCard,
              ]}>
              <View
                style={styles.optionRow}>
                <View style={styles.iconBox}>
                  <Icon
                    name={item.icon}
                    size={24}
                    color="#059669"
                  />
                </View>

                <View style={{ flex: 1 }}>
                  <Text
                    style={
                      styles.optionTitle
                    }>
                    {item.title}
                  </Text>

                  <Text
                    style={
                      styles.optionDesc
                    }>
                    {item.description}
                  </Text>
                </View>

                {saving && active ? (
                  <ActivityIndicator
                    size="small"
                    color="#059669"
                  />
                ) : active ? (
                  <Icon
                    name="checkmark-circle"
                    size={24}
                    color="#059669"
                  />
                ) : null}
              </View>
            </TouchableOpacity>
          );
        })}

        {/* HEADER */}

        <View style={styles.notificationHeader}>
          <Text style={styles.sectionTitle}>
            Your Notifications
          </Text>

          {notifications.length > 0 ? (
            <TouchableOpacity
              onPress={
                clearAllNotifications
              }>
              <Text
                style={
                  styles.clearText
                }>
                Clear All
              </Text>
            </TouchableOpacity>
          ) : null}
        </View>

        {/* LOADER */}

        {notifLoading ? (
          <ActivityIndicator
            size="large"
            color="#047857"
            style={{
              marginTop: 30,
            }}
          />
        ) : null}

        {/* LIST */}

        {notifications.map(n => (
          <View
            key={n._id}
            style={styles.notificationCard}>
            <Text style={styles.nTitle}>
              {n.title}
            </Text>

            <Text style={styles.nMessage}>
              {n.message}
            </Text>

            <View style={styles.tagRow}>
              <View style={styles.blueTag}>
                <Text
                  style={
                    styles.tagTextBlue
                  }>
                  {n.type}
                </Text>
              </View>

              <View
                style={
                  styles.purpleTag
                }>
                <Text
                  style={
                    styles.tagTextPurple
                  }>
                  {n.category}
                </Text>
              </View>
            </View>

            <Text style={styles.dateText}>
              {new Date(
                n.createdAt,
              ).toLocaleString()}
            </Text>

            <View style={styles.actionRow}>
              {n.isRead !== true ? (
                <TouchableOpacity
                  style={
                    styles.actionBtn
                  }
                  onPress={() =>
                    markNotificationRead(
                      n._id,
                    )
                  }>
                  <Icon
                    name="eye-outline"
                    size={20}
                    color="#047857"
                  />

                  <Text
                    style={
                      styles.readText
                    }>
                    Mark Read
                  </Text>
                </TouchableOpacity>
              ) : (
                <View
                  style={
                    styles.actionBtn
                  }>
                  <Icon
                    name="eye-off-outline"
                    size={20}
                    color="#9CA3AF"
                  />

                  <Text
                    style={
                      styles.grayText
                    }>
                    Read
                  </Text>
                </View>
              )}

              <TouchableOpacity
                style={
                  styles.actionBtn
                }
                onPress={() =>
                  deleteNotification(
                    n._id,
                  )
                }>
                <Icon
                  name="trash-outline"
                  size={20}
                  color="#DC2626"
                />

                <Text
                  style={
                    styles.deleteText
                  }>
                  Delete
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}

        {/* EMPTY */}

        {notifications.length === 0 &&
        !notifLoading ? (
          <Text style={styles.emptyText}>
            No notifications yet.
          </Text>
        ) : null}

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
};

export default Notifications;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 16,
    paddingTop: 18,
  },

  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ECFDF5',
  },

  loadingText: {
    marginTop: 14,
    color: '#065F46',
    fontWeight: '600',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },

  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#065F46',
  },

  messageBox: {
    padding: 14,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },

  messageText: {
    marginLeft: 10,
    fontWeight: '600',
    flex: 1,
  },

  currentPrefBox: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#34D399',
    marginBottom: 20,
  },

  currentTitle: {
    fontWeight: 'bold',
    color: '#065F46',
    marginBottom: 4,
  },

  currentText: {
    color: '#047857',
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#065F46',
    marginBottom: 14,
  },

  optionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },

  activeCard: {
    borderColor: '#059669',
    elevation: 3,
  },

  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  iconBox: {
    width: 50,
    height: 50,
    borderRadius: 14,
    backgroundColor: '#ECFDF5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },

  optionTitle: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#065F46',
  },

  optionDesc: {
    color: '#047857',
    marginTop: 4,
  },

  notificationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },

  clearText: {
    color: '#DC2626',
    fontWeight: '600',
  },

  notificationCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },

  nTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#065F46',
  },

  nMessage: {
    color: '#047857',
    marginTop: 6,
    lineHeight: 22,
  },

  tagRow: {
    flexDirection: 'row',
    marginTop: 14,
  },

  blueTag: {
    backgroundColor: '#DBEAFE',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    marginRight: 10,
  },

  purpleTag: {
    backgroundColor: '#EDE9FE',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },

  tagTextBlue: {
    color: '#1E40AF',
    fontSize: 12,
    fontWeight: '600',
  },

  tagTextPurple: {
    color: '#6D28D9',
    fontSize: 12,
    fontWeight: '600',
  },

  dateText: {
    marginTop: 10,
    color: '#6B7280',
    fontSize: 12,
  },

  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 18,
  },

  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  readText: {
    color: '#047857',
    marginLeft: 5,
    fontWeight: '600',
  },

  grayText: {
    color: '#9CA3AF',
    marginLeft: 5,
    fontWeight: '600',
  },

  deleteText: {
    color: '#DC2626',
    marginLeft: 5,
    fontWeight: '600',
  },

  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    color: '#047857',
    fontSize: 16,
  },
});