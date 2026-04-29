import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTabNavigation } from '../context/TabNavigationContext';
import { theme } from '../theme/theme';

const DUMMY_PLANS = [
  { name: 'Push day', detail: 'Chest, shoulders, triceps · 45 min' },
  { name: 'Pull day', detail: 'Back, biceps · 50 min' },
  { name: 'Leg day', detail: 'Quads, hamstrings, calves · 55 min' },
  { name: 'Full body (light)', detail: 'Circuit · 35 min' },
];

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
  lead: {
    fontSize: 15,
    lineHeight: 22,
    fontFamily: theme.fonts.regular,
    color: theme.colors.textMuted,
    marginBottom: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    backgroundColor: theme.colors.surfaceSubtle,
    borderRadius: 14,
    padding: 14,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.border,
  },
  rowDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.colors.brand,
    marginTop: 6,
  },
  rowText: {
    flex: 1,
  },
  rowTitle: {
    fontSize: 16,
    fontFamily: theme.fonts.bold,
    color: theme.colors.text,
    marginBottom: 4,
  },
  rowDetail: {
    fontSize: 13,
    lineHeight: 18,
    fontFamily: theme.fonts.regular,
    color: theme.colors.textMuted,
  },
  card: {
    marginTop: 8,
    backgroundColor: theme.colors.surfaceSubtle,
    borderRadius: 16,
    padding: 16,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.border,
  },
  cardTitle: {
    fontSize: 14,
    fontFamily: theme.fonts.bold,
    color: theme.colors.text,
    marginBottom: 8,
  },
  cardBody: {
    fontSize: 14,
    lineHeight: 20,
    fontFamily: theme.fonts.regular,
    color: theme.colors.textMuted,
  },
});
