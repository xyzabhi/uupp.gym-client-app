import React, { memo, useId, useMemo } from 'react';
import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import Svg, { Defs, LinearGradient, Path, Stop } from 'react-native-svg';
import { useTheme } from '../../hooks/useAppTheme';
import type { AppColors } from '../../theme/colors';
import type { AppTheme } from '../../theme/theme';
import { ms, scale } from '../../utils/responsive';

export type MetricChartPreset = 'workout' | 'water' | 'calories' | 'weight';

type PresetMeta = {
  linePath: string;
  areaPath: string;
  strokeKey: keyof Pick<AppColors, 'brand' | 'water' | 'orange' | 'forest'>;
  topOpacity: number;
  midOpacity: number;
  endOpacity: number;
  a11y: string;
  yTicks: readonly string[];
};

const VIEW_W = 320;
const VIEW_H = 140;
const CHART_INNER_PAD = 8;
const STROKE_W = 2.75;

function closeArea(linePath: string, bottomY: number): string {
  return `${linePath} L 308 ${bottomY} L 12 ${bottomY} Z`;
}

function makePreset(
  linePath: string,
  strokeKey: PresetMeta['strokeKey'],
  topOpacity: number,
  midOpacity: number,
  endOpacity: number,
  a11y: string,
  yTicks: readonly string[],
): PresetMeta {
  return {
    linePath,
    areaPath: closeArea(linePath, 118),
    strokeKey,
    topOpacity,
    midOpacity,
    endOpacity,
    a11y,
    yTicks,
  };
}

const PRESET_META: Record<MetricChartPreset, PresetMeta> = {
  workout: makePreset(
    'M 12 98 C 52 32, 88 118, 132 68 S 188 28, 226 52 S 268 18, 308 42',
    'brand',
    0.38,
    0.1,
    0.02,
    'Sample weekly training volume trend',
    ['12k', '9k', '6k', '3k'],
  ),
  water: makePreset(
    'M 12 92 C 48 118, 92 38, 136 95 S 192 48, 238 88 S 284 55, 308 72',
    'water',
    0.4,
    0.12,
    0.02,
    'Sample daily water intake trend',
    ['3 L', '2 L', '1 L', '0'],
  ),
  calories: makePreset(
    'M 12 88 C 58 28, 104 108, 146 52 S 196 95, 242 42 S 278 78, 308 58',
    'orange',
    0.42,
    0.12,
    0.02,
    'Sample daily calories trend',
    ['3200', '2400', '1600', '800'],
  ),
  weight: makePreset(
    'M 12 48 C 72 52, 132 68, 188 82 S 248 92, 308 98',
    'forest',
    0.35,
    0.1,
    0.02,
    'Sample body weight trend',
    ['86', '84', '82', '80'],
  ),
};

type Props = {
  preset: MetricChartPreset;
  minHeight?: number;
};

function MetricAreaChart({ preset, minHeight = 136 }: Props) {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const meta = PRESET_META[preset];
  const stroke = theme.colors[meta.strokeKey];
  const { width: windowWidth } = useWindowDimensions();

  const chartH = useMemo(
    () => Math.max(minHeight, Math.min(340, windowWidth - 48) * 0.42),
    [minHeight, windowWidth],
  );

  const rawId = useId();
  const gradientId = `metricFill${rawId.replace(/[^a-zA-Z0-9]/g, '')}`;

  return (
    <View
      style={[styles.bordered, { minHeight: chartH }]}
      accessibilityRole="image"
      accessibilityLabel={meta.a11y}
    >
      <View style={styles.row}>
        <View style={styles.yAxis}>
          {meta.yTicks.map((t, i) => (
            <Text key={i} style={styles.yTick} numberOfLines={1}>
              {t}
            </Text>
          ))}
        </View>
        <View style={styles.plotCell}>
          <Svg
            width="100%"
            height={chartH}
            viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
            preserveAspectRatio="xMidYMid meet"
          >
            <Defs>
              <LinearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0" stopColor={stroke} stopOpacity={meta.topOpacity} />
                <Stop offset="0.55" stopColor={stroke} stopOpacity={meta.midOpacity} />
                <Stop offset="1" stopColor={stroke} stopOpacity={meta.endOpacity} />
              </LinearGradient>
            </Defs>
            <Path d={meta.areaPath} fill={`url(#${gradientId})`} />
            <Path
              d={meta.linePath}
              fill="none"
              stroke={stroke}
              strokeWidth={STROKE_W}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </Svg>
        </View>
      </View>
    </View>
  );
}

function createStyles(theme: AppTheme) {
  return StyleSheet.create({
    bordered: {
      width: '100%',
      backgroundColor: theme.colors.card,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: theme.colors.border,
      paddingVertical: CHART_INNER_PAD,
      paddingHorizontal: CHART_INNER_PAD,
      overflow: 'hidden',
    },
    row: {
      flexDirection: 'row',
      alignItems: 'stretch',
      flex: 1,
    },
    yAxis: {
      width: scale(40),
      marginLeft: theme.spacing.md,
      marginRight: theme.spacing.sm,
      justifyContent: 'space-between',
      paddingVertical: 4,
      paddingRight: 2,
    },
    yTick: {
      fontSize: ms(10),
      fontFamily: theme.fonts.medium,
      color: theme.colors.textMuted,
      textAlign: 'right',
    },
    plotCell: {
      flex: 1,
      minWidth: 0,
      justifyContent: 'center',
      alignSelf: 'stretch',
      backgroundColor: theme.colors.card,
      borderRadius: 8,
      overflow: 'hidden',
    },
  });
}

export default memo(MetricAreaChart);

export const METRIC_CHART_LABELS: Record<MetricChartPreset, string> = {
  workout: 'Weekly volume',
  water: 'Hydration',
  calories: 'Daily calories',
  weight: 'Body weight',
};
