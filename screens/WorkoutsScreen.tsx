import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import WeekTimeline from '../components/WeekTimeline';
import { useTabNavigation } from '../hooks/useTabNavigation';
import { theme } from '../theme/theme';

const HEADER_ICON = 24;

export default function WorkoutsScreen() {
  const tabNav = useTabNavigation();

  const goBack = () => {
    tabNav?.setActiveTab('home');
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Pressable
          onPress={goBack}
          style={styles.headerIconBtn}
          accessibilityRole="button"
          accessibilityLabel="Back to home"
        >
          <Ionicons name="arrow-back" size={HEADER_ICON} color={theme.colors.text} />
        </Pressable>
        <Text style={styles.title} numberOfLines={1}>
          Workouts
        </Text>
        <Pressable
          style={styles.headerIconBtn}
          accessibilityRole="button"
          accessibilityLabel="Calendar"
        >
          <Ionicons name="calendar-outline" size={HEADER_ICON} color={theme.colors.text} />
        </Pressable>
      </View>

      <View style={styles.timeLineWrap}>
        <WeekTimeline />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  headerIconBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    flex: 1,
    fontSize: 20,
    fontFamily: theme.fonts.bold,
    color: theme.colors.text,
    textAlign: 'center',
  },
  timeLineWrap: {
    paddingHorizontal: 12,
    paddingTop: 2,
  },
});
