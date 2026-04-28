import { Fragment } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { theme } from '../theme/theme';

const GOAL_KCAL = 2250;
const EATEN_KCAL = 1020;
const REMAINING_KCAL = GOAL_KCAL - EATEN_KCAL;

const MACROS = [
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
];

const DONUT_SIZE = 120;
const DONUT_STROKE = 14;

function formatKcal(n: number) {
  return n.toLocaleString('en-US');
}

function CalorieDonut({
  remaining,
  eaten,
  goal,
}: {
  remaining: number;
  eaten: number;
  goal: number;
}) {
  const pct = Math.min(eaten / goal, 1);
  const r = (DONUT_SIZE - DONUT_STROKE) / 2;
  const c = 2 * Math.PI * r;
  const dash = pct * c;
  const cx = DONUT_SIZE / 2;

  return (
    <View style={donutStyles.wrap}>
      <Svg width={DONUT_SIZE + 4} height={DONUT_SIZE + 4}>
        <Circle
          cx={cx + 2}
          cy={cx + 2}
          r={r}
          stroke={theme.colors.border}
          strokeWidth={DONUT_STROKE}
          fill="none"
        />
        <Circle
          cx={cx + 2}
          cy={cx + 2}
          r={r}
          stroke={theme.colors.brand}
          strokeWidth={DONUT_STROKE}
          fill="none"
          strokeDasharray={`${dash} ${c}`}
          strokeLinecap="round"
          transform={`rotate(-90 ${cx + 2} ${cx + 2})`}
        />
      </Svg>
      <View style={donutStyles.center} pointerEvents="none">
        <Text style={donutStyles.remainingValue}>{formatKcal(remaining)}</Text>
        <Text style={donutStyles.remainingCaption}>Remaining</Text>
      </View>
    </View>
  );
}

function MacroColumn(
  props: (typeof MACROS)[number],
) {
  const { label, currentG, goalG, barColor } = props;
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
  return (
    <View style={styles.card}>
      <View style={styles.summaryRow}>
        <View style={styles.summaryLeft}>
          <View
            style={styles.kcalSummaryRow}
            accessibilityLabel={`${formatKcal(REMAINING_KCAL)} kilocalories remaining`}
            accessibilityRole="text"
          >
            <Text style={styles.kcalSummaryNum}>{formatKcal(REMAINING_KCAL)}</Text>
            <Text style={styles.kcalSummaryUnit}> kcal</Text>
          </View>
        </View>
        <CalorieDonut
          remaining={REMAINING_KCAL}
          eaten={EATEN_KCAL}
          goal={GOAL_KCAL}
        />
      </View>

      <View style={styles.macrosCard}>
        {MACROS.map((m, index) => (
          <Fragment key={m.id}>
            {index > 0 ? <View style={styles.macroDivider} /> : null}
            <View style={macroStyles.colOuter}>
              <MacroColumn {...m} />
            </View>
          </Fragment>
        ))}
      </View>
    </View>
  );
}

const donutStyles = StyleSheet.create({
  wrap: {
    width: DONUT_SIZE + 8,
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
    fontSize: 22,
    color: theme.colors.text,
    letterSpacing: -0.4,
  },
  remainingCaption: {
    marginTop: 2,
    fontSize: 12,
    fontFamily: theme.fonts.semibold,
    color: theme.colors.textMuted,
  },
});

const macroStyles = StyleSheet.create({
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
    fontSize: 12,
    fontFamily: theme.fonts.semibold,
    color: theme.colors.textMuted,
    marginBottom: 6,
  },
  macroAmount: {
    fontSize: 13,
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
    height: 8,
    borderRadius: 999,
    backgroundColor: theme.colors.border,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 999,
  },
});

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.card,
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...Platform.select({
      ios: {
        shadowColor: '#0F172A',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.06,
        shadowRadius: 20,
      },
      android: {
        elevation: 3,
      },
      default: {},
    }),
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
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
    fontSize: 68,
    lineHeight: 72,
    color: theme.colors.text,
    letterSpacing: -1.6,
  },
  kcalSummaryUnit: {
    fontFamily: theme.fonts.medium,
    fontSize: 20,
    lineHeight: 26,
    color: theme.colors.textMuted,
    marginLeft: 2,
  },
  macrosCard: {
    flexDirection: 'row',
    alignItems: 'stretch',
    backgroundColor: theme.colors.background,
    borderRadius: 16,
    paddingVertical: 16,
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
