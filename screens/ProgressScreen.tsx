import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { theme } from '../theme/theme';

const DUMMY_WEEKS = [
  { label: 'This week', value: '4 sessions', note: 'Dummy total' },
  { label: 'Volume', value: '12.4k kg', note: 'Placeholder tonnage' },
  { label: 'Avg. duration', value: '48 min', note: 'Sample average' },
];

export default function ProgressScreen() {
  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title}>Progress</Text>
      <Text style={styles.lead}>
        Dummy metrics and chart area. Replace with real graphs (weight, reps, PRs) when you connect
        data.
      </Text>

      <View style={styles.chartPlaceholder}>
        <Text style={styles.chartLabel}>Chart placeholder</Text>
        <Text style={styles.chartHint}>
          Imagine a line or bar chart here showing load or consistency over time.
        </Text>
      </View>

      <View style={styles.statsRow}>
        {DUMMY_WEEKS.map((item) => (
          <View key={item.label} style={styles.statCell}>
            <Text style={styles.statValue}>{item.value}</Text>
            <Text style={styles.statLabel}>{item.label}</Text>
            <Text style={styles.statNote}>{item.note}</Text>
          </View>
        ))}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Recent PRs</Text>
        <Text style={styles.cardLine}>· Bench press — 80 kg × 5 (dummy)</Text>
        <Text style={styles.cardLine}>· Squat — 100 kg × 3 (dummy)</Text>
        <Text style={styles.cardLine}>· Row — 60 kg × 8 (dummy)</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 120,
    gap: 16,
  },
  title: {
    fontSize: 28,
    fontFamily: theme.fonts.bold,
    color: theme.colors.text,
  },
  lead: {
    fontSize: 15,
    lineHeight: 22,
    fontFamily: theme.fonts.regular,
    color: theme.colors.textMuted,
  },
  chartPlaceholder: {
    minHeight: 160,
    borderRadius: 16,
    backgroundColor: theme.colors.surfaceSubtle,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  chartLabel: {
    fontSize: 15,
    fontFamily: theme.fonts.bold,
    color: theme.colors.text,
    marginBottom: 8,
  },
  chartHint: {
    fontSize: 13,
    lineHeight: 18,
    fontFamily: theme.fonts.regular,
    color: theme.colors.textMuted,
    textAlign: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  statCell: {
    flexGrow: 1,
    minWidth: '28%',
    backgroundColor: theme.colors.surfaceSubtle,
    borderRadius: 14,
    padding: 12,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.border,
  },
  statValue: {
    fontSize: 18,
    fontFamily: theme.fonts.bold,
    color: theme.colors.text,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    fontFamily: theme.fonts.semibold,
    color: theme.colors.textMuted,
    marginBottom: 2,
  },
  statNote: {
    fontSize: 11,
    fontFamily: theme.fonts.regular,
    color: theme.colors.textMuted,
  },
  card: {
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
    marginBottom: 10,
  },
  cardLine: {
    fontSize: 14,
    lineHeight: 22,
    fontFamily: theme.fonts.regular,
    color: theme.colors.textMuted,
  },
});
