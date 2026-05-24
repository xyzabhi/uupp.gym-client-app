import React, { memo, useId, useMemo } from 'react';
import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import Svg, { Defs, LinearGradient, Path, Stop } from 'react-native-svg';
import { COLORS } from '../../theme/colors';
import { theme } from '../../theme/theme';

export type MetricChartPreset = 'workout' | 'water' | 'calories' | 'weight';

type PresetConfig = {
  linePath: string;
  areaPath: string;
  stroke: string;
  topOpacity: number;
  midOpacity: number;
  endOpacity: number;
  a11y: string;
  yTicks: readonly string[];
};

const VIEW_W = 320;
const VIEW_H = 140;
const Y_AXIS_W = 40;
const CHART_INNER_PAD = 8;
const Y_AXIS_MARGIN_LEFT = -16;
const STROKE_W = 2.75;

function closeArea(linePath: string, bottomY: number): string {
  return `${linePath} L 308 ${bottomY} L 12 ${bottomY} Z`;
}

function makePreset(
  linePath: string,
  stroke: string,
  topOpacity: number,
  midOpacity: number,
  endOpacity: number,
  a11y: string,
  yTicks: readonly string[],
): PresetConfig {
  const bottomY = 118;
  return {
    linePath,
    areaPath: closeArea(linePath, bottomY),
    stroke,
    topOpacity,
    midOpacity,
    endOpacity,
    a11y,
    yTicks,
  };
}

const PRESETS: Record<MetricChartPreset, PresetConfig> = {
  workout: makePreset(
    'M 12 98 C 52 32, 88 118, 132 68 S 188 28, 226 52 S 268 18, 308 42',
    COLORS.brand,
    0.38,
    0.1,
    0.02,
    'Sample weekly training volume trend',
    ['12k', '9k', '6k', '3k'],
  ),
  water: makePreset(
    'M 12 92 C 48 118, 92 38, 136 95 S 192 48, 238 88 S 284 55, 308 72',
    COLORS.water,
    0.4,
    0.12,
    0.02,
    'Sample daily water intake trend',
    ['3 L', '2 L', '1 L', '0'],
  ),
  calories: makePreset(
    'M 12 88 C 58 28, 104 108, 146 52 S 196 95, 242 42 S 278 78, 308 58',
    COLORS.orange,
    0.42,
    0.12,
    0.02,
    'Sample daily calories trend',
    ['3200', '2400', '1600', '800'],
  ),
  weight: makePreset(
    'M 12 48 C 72 52, 132 68, 188 82 S 248 92, 308 98',
    COLORS.forest,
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
  const cfg = PRESETS[preset];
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
      accessibilityLabel={cfg.a11y}
    >
      <View style={styles.row}>
        <View style={styles.yAxis}>
          {cfg.yTicks.map((t, i) => (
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
                <Stop
                  offset="0"
                  stopColor={cfg.stroke}
                  stopOpacity={cfg.topOpacity}
                />
                <Stop
                  offset="0.55"
                  stopColor={cfg.stroke}
                  stopOpacity={cfg.midOpacity}
                />
                <Stop
                  offset="1"
                  stopColor={cfg.stroke}
                  stopOpacity={cfg.endOpacity}
                />
              </LinearGradient>
            </Defs>
            <Path d={cfg.areaPath} fill={`url(#${gradientId})`} />
            <Path
              d={cfg.linePath}
              fill="none"
              stroke={cfg.stroke}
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

const styles = StyleSheet.create({
  bordered: {
    width: '100%',
    backgroundColor: COLORS.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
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
    width: Y_AXIS_W,
    marginLeft: Y_AXIS_MARGIN_LEFT,
    marginRight: theme.spacing.sm,
    justifyContent: 'space-between',
    paddingVertical: 4,
    paddingRight: 2,
  },
  yTick: {
    fontSize: 10,
    fontFamily: theme.fonts.medium,
    color: COLORS.textMuted,
    textAlign: 'right',
  },
  plotCell: {
    flex: 1,
    minWidth: 0,
    justifyContent: 'center',
    alignSelf: 'stretch',
    backgroundColor: COLORS.card,
    borderRadius: 8,
    overflow: 'hidden',
  },
});

export default memo(MetricAreaChart);

export const METRIC_CHART_LABELS: Record<MetricChartPreset, string> = {
  workout: 'Weekly volume',
  water: 'Hydration',
  calories: 'Daily calories',
  weight: 'Body weight',
};
