import { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BicepsFlexed } from 'lucide-react-native';
import { useTheme } from '../hooks/useAppTheme';
import type { AppTheme } from '../theme/theme';
import { ms, scale } from '../utils/responsive';

export type WorkoutSummaryCardProps = {
  time: string;
  burns: string;
  exerciseCount: string;
  level: string;
};

export default function WorkoutSummaryCard({
  time,
  burns,
  exerciseCount,
  level,
}: WorkoutSummaryCardProps) {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const iconSize = scale(20);

  return (
    <View
      style={styles.card}
      accessibilityRole="summary"
      accessibilityLabel={`Workout summary, level ${level}, ${time} minutes, ${burns} kilocalories, ${exerciseCount} sets`}
    >
      <View style={styles.levelRow}>
        <Text style={styles.levelKicker}>Level</Text>
        <Text style={styles.levelValue}>{level}</Text>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.stat}>
          <Ionicons name="time-outline" size={iconSize} color={theme.colors.text} />
          <View style={styles.statStack}>
            <Text style={styles.statValue}>{time}</Text>
            <Text style={styles.statUnit}>min</Text>
          </View>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.stat}>
          <Ionicons name="flame-outline" size={iconSize} color={theme.colors.text} />
          <View style={styles.statStack}>
            <Text style={styles.statValue}>{burns}</Text>
            <Text style={styles.statUnit}>kcal</Text>
          </View>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.stat}>
          <BicepsFlexed
            size={iconSize}
            color={theme.colors.text}
            strokeWidth={2}
          />
          <View style={styles.statStack}>
            <Text style={styles.statValue}>{exerciseCount}</Text>
            <Text style={styles.statUnit}>exercises</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

function createStyles(theme: AppTheme) {
  return StyleSheet.create({
    card: {
      backgroundColor: theme.colors.card,
      borderRadius: scale(20),
      paddingVertical: scale(12),
      paddingHorizontal: scale(14),
      borderWidth: 1,
      borderColor: theme.colors.border,
      ...theme.homeCardShadow,
    },
    levelRow: {
      flexDirection: 'row',
      alignItems: 'baseline',
      justifyContent: 'space-between',
      marginBottom: 8,
      paddingBottom: 6,
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: theme.colors.border,
    },
    levelKicker: {
      fontSize: ms(10),
      fontFamily: theme.fonts.semibold,
      color: theme.colors.brand,
      textTransform: 'uppercase',
      letterSpacing: 0.4,
    },
    levelValue: {
      fontSize: ms(14),
      fontFamily: theme.fonts.semibold,
      color: theme.colors.text,
    },
    statsRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      alignSelf: 'stretch',
    },
    stat: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 6,
      minWidth: 0,
      paddingHorizontal: 2,
    },
    statDivider: {
      width: StyleSheet.hairlineWidth,
      height: scale(28),
      backgroundColor: theme.colors.textMuted,
    },
    statStack: {
      justifyContent: 'center',
      alignItems: 'center',
    },
    statValue: {
      fontSize: ms(15),
      fontFamily: theme.fonts.semibold,
      color: theme.colors.text,
      lineHeight: ms(18),
      textAlign: 'center',
    },
    statUnit: {
      fontSize: ms(11),
      fontFamily: theme.fonts.semibold,
      color: theme.colors.textMuted,
      marginTop: 0,
      textAlign: 'center',
    },
  });
}
