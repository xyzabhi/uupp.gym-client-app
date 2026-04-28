import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../theme/colors';

const DUMMY_PLANS = [
  { name: 'Push day', detail: 'Chest, shoulders, triceps · 45 min' },
  { name: 'Pull day', detail: 'Back, biceps · 50 min' },
  { name: 'Leg day', detail: 'Quads, hamstrings, calves · 55 min' },
  { name: 'Full body (light)', detail: 'Circuit · 35 min' },
];

export default function WorkoutsScreen() {
  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title}>Workouts</Text>
      <Text style={styles.lead}>
        Dummy list of plans. Swap these rows for API-driven programs or user-created routines.
      </Text>

      {DUMMY_PLANS.map((plan) => (
        <View key={plan.name} style={styles.row}>
          <View style={styles.rowDot} />
          <View style={styles.rowText}>
            <Text style={styles.rowTitle}>{plan.name}</Text>
            <Text style={styles.rowDetail}>{plan.detail}</Text>
          </View>
        </View>
      ))}

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Start session</Text>
        <Text style={styles.cardBody}>
          Placeholder CTA area — e.g. &quot;Resume last workout&quot; or &quot;Build custom&quot;
          when you wire navigation.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 120,
    gap: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.text,
  },
  lead: {
    fontSize: 15,
    lineHeight: 22,
    color: COLORS.textMuted,
    marginBottom: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    backgroundColor: COLORS.surfaceSubtle,
    borderRadius: 14,
    padding: 14,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.border,
  },
  rowDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.brand,
    marginTop: 6,
  },
  rowText: {
    flex: 1,
  },
  rowTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 4,
  },
  rowDetail: {
    fontSize: 13,
    lineHeight: 18,
    color: COLORS.textMuted,
  },
  card: {
    marginTop: 8,
    backgroundColor: COLORS.surfaceSubtle,
    borderRadius: 16,
    padding: 16,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.border,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 8,
  },
  cardBody: {
    fontSize: 14,
    lineHeight: 20,
    color: COLORS.textMuted,
  },
});
