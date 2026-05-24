import { Fragment, useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { useTheme } from '../hooks/useAppTheme';
import type { AppTheme } from '../theme/theme';
import { ms, scale } from '../utils/responsive';

const GOAL_KCAL = 2250;
const EATEN_KCAL = 1020;
const REMAINING_KCAL = GOAL_KCAL - EATEN_KCAL;

function formatKcal(n: number) {
  return n.toLocaleString('en-US');
}

type MacroItem = {
  id: string;
  label: string;
  currentG: number;
  goalG: number;
  barColor: string;
};

type DonutStyles = ReturnType<typeof createDonutStyles>;
type MacroStyles = ReturnType<typeof createMacroStyles>;

function CalorieDonut({
  remaining,
  eaten,
  goal,
  donutSize,
  donutStroke,
  theme,
  styles: donutStyles,
}: {
  remaining: number;
  eaten: number;
  goal: number;
  donutSize: number;
  donutStroke: number;
  theme: AppTheme;
  styles: DonutStyles;
}) {
  const pct = Math.min(eaten / goal, 1);
  const r = (donutSize - donutStroke) / 2;
  const c = 2 * Math.PI * r;
  const dash = pct * c;
  const cx = donutSize / 2;

  return (
    <View style={donutStyles.wrap}>
      <Svg width={donutSize + 4} height={donutSize + 4}>
        <Circle
          cx={cx + 2}
          cy={cx + 2}
          r={r}
          stroke={theme.colors.border}
          strokeWidth={donutStroke}
          fill="none"
        />
        <Circle
          cx={cx + 2}
          cy={cx + 2}
          r={r}
          stroke={theme.colors.brand}
          strokeWidth={donutStroke}
          fill="none"
          strokeDasharray={`${dash} ${c}`}
          strokeLinecap="round"
          transform={`rotate(-90 ${cx + 2} ${cx + 2})`}
        />
      </Svg>
      <View style={donutStyles.center} pointerEvents="none">
        <Text style={donutStyles.remainingValue}>
          {formatKcal(remaining)}
          <Text style={donutStyles.remainingUnit}> kcal</Text>
        </Text>
        <Text style={donutStyles.remainingCaption}>Remaining</Text>
      </View>
    </View>
  );
}

function MacroColumn({
  label,
  currentG,
  goalG,
  barColor,
  styles: macroStyles,
}: MacroItem & { styles: MacroStyles }) {
  const fill = Math.min(currentG / goalG, 1);
  return (
    <View style={macroStyles.col}>
      <Text style={macroStyles.macroLabel}>{label}</Text>
      <Text style={macroStyles.macroAmount}>
        <Text style={macroStyles.macroCurrent}>{currentG}g</Text>
        <Text style={macroStyles.macroSep}> / </Text>
        <Text style={macroStyles.macroGoal}>{goalG}g</Text>
      </Text>
      <View style={macroStyles.barTrack}>
        <View
          style={[
            macroStyles.barFill,
            { width: `${fill * 100}%`, backgroundColor: barColor },
          ]}
        />
      </View>
    </View>
  );
}

export default function CalorieTrackerCard() {
  const theme = useTheme();
  const donutSize = scale(120);
  const donutStroke = scale(14);
  const styles = useMemo(() => createStyles(theme), [theme]);
  const donutStyles = useMemo(
    () => createDonutStyles(theme, donutSize),
    [theme, donutSize],
  );
  const macroStyles = useMemo(() => createMacroStyles(theme), [theme]);

  const macros = useMemo<MacroItem[]>(
    () => [
      {
        id: 'carbs',
        label: 'Carbs',
        currentG: 120,
        goalG: 281,
        barColor: theme.colors.brand,
      },
      {
        id: 'fats',
        label: 'Fats',
        currentG: 38,
        goalG: 75,
        barColor: theme.colors.macroFat,
      },
      {
        id: 'proteins',
        label: 'Proteins',
        currentG: 82,
        goalG: 169,
        barColor: theme.colors.macroProtein,
      },
    ],
    [theme],
  );

  return (
    <View style={styles.card}>
      <View style={styles.summaryRow}>
        <View style={styles.summaryLeft}>
          <View
            style={styles.kcalSummaryRow}
            accessibilityLabel={`${formatKcal(REMAINING_KCAL)} kilocalories remaining`}
            accessibilityRole="text"
          >
            <Text style={styles.kcalSummaryNum}>
              {formatKcal(REMAINING_KCAL)}
              <Text style={styles.kcalSummaryUnit}> kcal</Text>
            </Text>
          </View>
        </View>
        <CalorieDonut
          remaining={REMAINING_KCAL}
          eaten={EATEN_KCAL}
          goal={GOAL_KCAL}
          donutSize={donutSize}
          donutStroke={donutStroke}
          theme={theme}
          styles={donutStyles}
        />
      </View>

      <View style={styles.macrosCard}>
        {macros.map((m, index) => (
          <Fragment key={m.id}>
            {index > 0 ? <View style={styles.macroDivider} /> : null}
            <View style={macroStyles.colOuter}>
              <MacroColumn {...m} styles={macroStyles} />
            </View>
          </Fragment>
        ))}
      </View>
    </View>
  );
}

function createDonutStyles(theme: AppTheme, donutSize: number) {
  return StyleSheet.create({
    wrap: {
      width: donutSize + 8,
      alignItems: 'center',
      justifyContent: 'center',
    },
    center: {
      position: 'absolute',
      alignItems: 'center',
      justifyContent: 'center',
    },
    remainingValue: {
      fontFamily: theme.fonts.bold,
      fontSize: ms(20),
      color: theme.colors.text,
      letterSpacing: -0.4,
    },
    remainingUnit: {
      fontFamily: theme.fonts.medium,
      fontSize: ms(11),
      color: theme.colors.textMuted,
    },
    remainingCaption: {
      marginTop: 2,
      fontSize: ms(12),
      fontFamily: theme.fonts.semibold,
      color: theme.colors.textMuted,
    },
  });
}

function createMacroStyles(theme: AppTheme) {
  return StyleSheet.create({
    colOuter: {
      flex: 1,
      minWidth: 0,
    },
    col: {
      flex: 1,
      alignItems: 'center',
      paddingHorizontal: 8,
      paddingVertical: 4,
    },
    macroLabel: {
      fontSize: ms(12),
      fontFamily: theme.fonts.semibold,
      color: theme.colors.textMuted,
      marginBottom: 6,
    },
    macroAmount: {
      fontSize: ms(13),
      marginBottom: 10,
    },
    macroCurrent: {
      fontFamily: theme.fonts.semibold,
      color: theme.colors.text,
    },
    macroSep: {
      fontFamily: theme.fonts.medium,
      color: theme.colors.textMuted,
    },
    macroGoal: {
      fontFamily: theme.fonts.medium,
      color: theme.colors.textMuted,
    },
    barTrack: {
      width: '100%',
      height: scale(8),
      borderRadius: 999,
      backgroundColor: theme.colors.border,
      overflow: 'hidden',
    },
    barFill: {
      height: '100%',
      borderRadius: 999,
    },
  });
}

function createStyles(theme: AppTheme) {
  return StyleSheet.create({
    card: {
      backgroundColor: theme.colors.card,
      borderRadius: scale(20),
      padding: scale(18),
      borderWidth: 1,
      borderColor: theme.colors.border,
      ...theme.homeCardShadow,
    },
    summaryRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: scale(20),
      gap: 12,
    },
    summaryLeft: {
      flex: 1,
      minWidth: 0,
      justifyContent: 'center',
    },
    kcalSummaryRow: {
      flexDirection: 'row',
      alignItems: 'baseline',
      flexWrap: 'wrap',
    },
    kcalSummaryNum: {
      fontFamily: theme.fonts.bold,
      fontSize: ms(68),
      lineHeight: ms(72),
      color: theme.colors.text,
      letterSpacing: -1.6,
    },
    kcalSummaryUnit: {
      fontFamily: theme.fonts.medium,
      fontSize: ms(20),
      color: theme.colors.textMuted,
    },
    macrosCard: {
      flexDirection: 'row',
      alignItems: 'stretch',
      backgroundColor: theme.colors.background,
      borderRadius: scale(16),
      paddingVertical: scale(16),
      paddingHorizontal: 4,
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
    macroDivider: {
      width: StyleSheet.hairlineWidth,
      backgroundColor: theme.colors.border,
      marginVertical: 4,
    },
  });
}
