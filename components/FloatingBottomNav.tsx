import React, { useMemo } from 'react';
import { View, Pressable, StyleSheet, Platform, ViewStyle } from 'react-native';
import { FontAwesome6, Octicons } from '@expo/vector-icons';
import { BicepsFlexed } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../hooks/useAppTheme';
import type { AppTheme } from '../theme/theme';
import { scale } from '../utils/responsive';

export type TabKey = 'home' | 'workouts' | 'progress';

type HomeTab = { key: 'home' };
type ProgressTab = { key: 'progress' };
type WorkoutsTab = { key: 'workouts' };

export type TabItem = HomeTab | ProgressTab | WorkoutsTab;

export const DEFAULT_TABS: TabItem[] = [
  { key: 'home' },
  { key: 'workouts' },
  { key: 'progress' },
];

const TAB_LABELS: Record<TabKey, string> = {
  home: 'Home',
  workouts: 'Workouts',
  progress: 'Progress',
};

type Props = {
  tabs?: TabItem[];
  activeKey: TabKey;
  onChange: (key: TabKey) => void;
  style?: ViewStyle;
};

function TabIcon({
  tab,
  isActive,
  colors,
}: {
  tab: TabItem;
  isActive: boolean;
  colors: AppTheme['colors'];
}) {
  const size = scale(26);

  if (tab.key === 'home') {
    const color = isActive ? colors.text : colors.inactive;
    return (
      <Octicons
        name={isActive ? 'home-fill' : 'home'}
        size={size}
        color={color}
      />
    );
  }

  if (tab.key === 'workouts') {
    const color = isActive ? colors.text : colors.inactive;
    return (
      <BicepsFlexed
        size={size}
        color={color}
        strokeWidth={isActive ? 2.5 : 2}
      />
    );
  }

  if (tab.key === 'progress') {
    const color = isActive ? colors.text : colors.inactive;
    return (
      <FontAwesome6
        name="chart-simple"
        iconStyle="solid"
        size={size}
        color={color}
      />
    );
  }

  return null;
}

export default function FloatingBottomNav({
  tabs = DEFAULT_TABS,
  activeKey,
  onChange,
  style,
}: Props) {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const insets = useSafeAreaInsets();
  const paddingBottom = Math.max(insets.bottom, 12);

  return (
    <View pointerEvents="box-none" style={[styles.wrapper, { paddingBottom }, style]}>
      <View style={styles.bar}>
        {tabs.map((tab) => {
          const isActive = tab.key === activeKey;
          return (
            <Pressable
              key={tab.key}
              onPress={() => onChange(tab.key)}
              android_ripple={{ color: 'rgba(22,163,74,0.12)', borderless: true, radius: 32 }}
              style={({ pressed }) => [styles.tab, pressed && styles.tabPressed]}
              accessibilityRole="tab"
              accessibilityState={{ selected: isActive }}
              accessibilityLabel={TAB_LABELS[tab.key]}
            >
              <TabIcon tab={tab} isActive={isActive} colors={theme.colors} />
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

function createStyles(theme: AppTheme) {
  return StyleSheet.create({
    wrapper: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      paddingHorizontal: theme.spacing.xl,
      paddingTop: theme.spacing.sm,
      alignItems: 'center',
    },
    bar: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-evenly',
      width: '100%',
      maxWidth: 320,
      paddingHorizontal: theme.spacing.md,
      paddingVertical: theme.spacing.md,
      borderRadius: 28,
      borderWidth: 1,
      borderColor: theme.colors.border,
      backgroundColor: theme.colors.card,
      ...Platform.select({
        ios: {
          shadowColor: theme.colors.shadow,
          shadowOpacity: 0.12,
          shadowRadius: 20,
          shadowOffset: { width: 0, height: 8 },
        },
        android: { elevation: 10 },
        default: {
          shadowColor: theme.colors.shadow,
          shadowOpacity: 0.12,
          shadowRadius: 20,
        },
      }),
    },
    tab: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: 6,
      gap: 4,
    },
    tabPressed: {
      opacity: 0.7,
    },
  });
}
