import React, { useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AppScreenHeader from '../components/AppScreenHeader';
import MetricAreaChart, {
  METRIC_CHART_LABELS,
  type MetricChartPreset,
} from '../components/MetricAreaChart';
import { useTheme } from '../hooks/useAppTheme';
import { useFloatingTabBarInset } from '../hooks/useFloatingTabBarInset';
import { useResponsive } from '../hooks/useResponsive';
import { useTabNavigation } from '../hooks/useTabNavigation';
import type { AppTheme } from '../theme/theme';
import { ms, scale } from '../utils/responsive';

const DUMMY_WEEKS = [
  { label: 'This week', value: '4 sessions', note: 'Dummy total' },
  { label: 'Volume', value: '12.4k kg', note: 'Placeholder tonnage' },
  { label: 'Avg. duration', value: '48 min', note: 'Sample average' },
];

const CHART_ORDER: MetricChartPreset[] = [
  'workout',
  'water',
  'calories',
  'weight',
];

const WEEK_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function ProgressScreen() {
  const theme = useTheme();
  const { screenPadding } = useResponsive();
  const { tabBarInset } = useFloatingTabBarInset();
  const styles = useMemo(
    () => createStyles(theme, screenPadding),
    [theme, screenPadding],
  );
  const tabNav = useTabNavigation();

  const goBack = () => {
    tabNav?.setActiveTab('home');
  };

  return (
    <View style={styles.root}>
      <AppScreenHeader
        title="Progress"
        left={
          <Pressable
            onPress={goBack}
            style={styles.headerIconBtn}
            accessibilityRole="button"
            accessibilityLabel="Back to home"
          >
            <Ionicons name="arrow-back" size={scale(24)} color={theme.colors.text} />
          </Pressable>
        }
        right={
          <Pressable
            style={styles.headerIconBtn}
            accessibilityRole="button"
            accessibilityLabel="Calendar"
          >
            <Ionicons name="calendar-outline" size={scale(24)} color={theme.colors.text} />
          </Pressable>
        }
      />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.content, { paddingBottom: tabBarInset }]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.lead}>
          Dummy metrics — plug in real training data when your backend is ready.
        </Text>

        {CHART_ORDER.map((preset) => (
          <View key={preset} style={styles.chartCard}>
            <Text style={styles.chartTitle}>{METRIC_CHART_LABELS[preset]}</Text>
            <MetricAreaChart preset={preset} minHeight={preset === 'weight' ? 128 : 136} />
            <View style={styles.weekAxis}>
              {WEEK_LABELS.map((label) => (
                <Text key={`${preset}-${label}`} style={styles.weekAxisLabel}>
                  {label}
                </Text>
              ))}
            </View>
          </View>
        ))}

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
    </View>
  );
}

function createStyles(theme: AppTheme, screenPadding: number) {
  return StyleSheet.create({
    root: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    headerIconBtn: {
      width: scale(40),
      height: scale(40),
      alignItems: 'center',
      justifyContent: 'center',
    },
    scroll: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    content: {
      paddingHorizontal: screenPadding,
      paddingTop: theme.spacing.md,
      gap: theme.spacing.lg,
    },
    lead: {
      fontSize: ms(15),
      lineHeight: ms(22),
      fontFamily: theme.fonts.regular,
      color: theme.colors.textMuted,
    },
    chartCard: {
      borderRadius: scale(16),
      backgroundColor: theme.colors.background,
      paddingTop: theme.spacing.lg,
      paddingBottom: theme.spacing.sm,
      paddingHorizontal: theme.spacing.md,
    },
    chartTitle: {
      fontSize: ms(15),
      fontFamily: theme.fonts.bold,
      color: theme.colors.text,
      marginBottom: 4,
      paddingHorizontal: 4,
    },
    weekAxis: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingHorizontal: 8,
      marginTop: 4,
    },
    weekAxisLabel: {
      fontSize: ms(11),
      fontFamily: theme.fonts.medium,
      color: theme.colors.textMuted,
      width: scale(32),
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
      borderRadius: scale(14),
      padding: scale(12),
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: theme.colors.border,
    },
    statValue: {
      fontSize: ms(18),
      fontFamily: theme.fonts.bold,
      color: theme.colors.text,
      marginBottom: 4,
    },
    statLabel: {
      fontSize: ms(12),
      fontFamily: theme.fonts.semibold,
      color: theme.colors.textMuted,
      marginBottom: 2,
    },
    statNote: {
      fontSize: ms(11),
      fontFamily: theme.fonts.regular,
      color: theme.colors.textMuted,
    },
    card: {
      backgroundColor: theme.colors.surfaceSubtle,
      borderRadius: scale(16),
      padding: scale(16),
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: theme.colors.border,
    },
    cardTitle: {
      fontSize: ms(14),
      fontFamily: theme.fonts.bold,
      color: theme.colors.text,
      marginBottom: 10,
    },
    cardLine: {
      fontSize: ms(14),
      lineHeight: ms(22),
      fontFamily: theme.fonts.regular,
      color: theme.colors.textMuted,
    },
  });
}
