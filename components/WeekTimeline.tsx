import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../hooks/useAppTheme';
import type { AppTheme } from '../theme/theme';
import { ms } from '../utils/responsive';

const WEEKDAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const;

function startOfWeekMonday(d: Date): Date {
  const c = new Date(d);
  c.setHours(12, 0, 0, 0);
  const day = c.getDay();
  const offset = day === 0 ? -6 : 1 - day;
  c.setDate(c.getDate() + offset);
  return c;
}

function indexInWeekMonday(d: Date): number {
  const start = startOfWeekMonday(d);
  const noon = new Date(d);
  noon.setHours(12, 0, 0, 0);
  return Math.round((noon.getTime() - start.getTime()) / 86400000);
}

export type WeekDayItem = {
  weekday: string;
  dayOfMonth: number;
};

export type WeekTimelineProps = {
  referenceDate?: Date;
  selectedIndex?: number;
  defaultSelectedIndex?: number;
  onSelect?: (index: number) => void;
};

export default function WeekTimeline({
  referenceDate = new Date(),
  selectedIndex: selectedIndexProp,
  defaultSelectedIndex,
  onSelect,
}: WeekTimelineProps) {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const todayIdx = indexInWeekMonday(referenceDate);

  const [internalIndex, setInternalIndex] = useState(
    defaultSelectedIndex ?? todayIdx,
  );

  const selectedIndex =
    selectedIndexProp !== undefined ? selectedIndexProp : internalIndex;

  const days: WeekDayItem[] = useMemo(() => {
    const start = startOfWeekMonday(referenceDate);
    return WEEKDAY_LABELS.map((label, i) => {
      const dt = new Date(start);
      dt.setDate(start.getDate() + i);
      return { weekday: label, dayOfMonth: dt.getDate() };
    });
  }, [referenceDate]);

  const setSelected = (idx: number) => {
    if (selectedIndexProp === undefined) {
      setInternalIndex(idx);
    }
    onSelect?.(idx);
  };

  return (
    <View style={styles.row}>
      {days.map((day, i) => {
        const selected = i === selectedIndex;
        return (
          <View
            key={day.weekday}
            style={[styles.col, i > 0 ? styles.colDivider : undefined]}
          >
            <Pressable
              style={({ pressed }) => [
                styles.cell,
                selected ? styles.cellSelected : undefined,
                pressed && !selected ? styles.cellPressed : undefined,
              ]}
              onPress={() => setSelected(i)}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              accessibilityLabel={`${day.weekday} ${day.dayOfMonth}`}
            >
              <Text
                style={[styles.weekday, selected && styles.textSelected]}
                numberOfLines={1}
              >
                {day.weekday}
              </Text>
              <Text
                style={[styles.dateNum, selected && styles.textSelected]}
                numberOfLines={1}
              >
                {day.dayOfMonth}
              </Text>
            </Pressable>
          </View>
        );
      })}
    </View>
  );
}

function createStyles(theme: AppTheme) {
  return StyleSheet.create({
    row: {
      flexDirection: 'row',
      alignItems: 'stretch',
    },
    col: {
      flex: 1,
      minWidth: 0,
    },
    colDivider: {
      borderLeftWidth: StyleSheet.hairlineWidth,
      borderLeftColor: theme.colors.border,
    },
    cell: {
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: 6,
      paddingHorizontal: 4,
      marginHorizontal: 2,
      borderRadius: 12,
    },
    cellSelected: {
      backgroundColor: theme.colors.brand,
    },
    cellPressed: {
      opacity: 0.85,
    },
    weekday: {
      fontSize: ms(12),
      color: theme.colors.textMuted,
      marginBottom: 2,
    },
    dateNum: {
      fontSize: ms(15),
      fontFamily: theme.fonts.semibold,
      color: theme.colors.text,
    },
    textSelected: {
      color: theme.colors.onBrandSurface,
    },
  });
}
