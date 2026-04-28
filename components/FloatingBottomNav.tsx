import React from 'react';
import { View, Pressable, StyleSheet, Platform, ViewStyle } from 'react-native';
import { FontAwesome6, Octicons } from '@expo/vector-icons';
import { BicepsFlexed } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS } from '../theme/colors';
import { theme } from '../theme/theme';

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

/** Progress tab: solid black when active, lighter gray when inactive */
const PROGRESS_ACTIVE_COLOR = '#000000';
const PROGRESS_INACTIVE_COLOR = '#C4CDD6';

type Props = {
  tabs?: TabItem[];
  activeKey: TabKey;
  onChange: (key: TabKey) => void;
  style?: ViewStyle;
};

function TabIcon({ tab, isActive }: { tab: TabItem; isActive: boolean }) {
  const size = 26;

  if (tab.key === 'home') {
    const color = isActive ? COLORS.text : COLORS.inactive;
    return (
      <Octicons
        name={isActive ? 'home-fill' : 'home'}
        size={size}
        color={color}
      />
    );
  }

  if (tab.key === 'workouts') {
    const color = isActive ? COLORS.text : COLORS.inactive;
    return (
      <BicepsFlexed
        size={size}
        color={color}
        strokeWidth={isActive ? 2.5 : 2}
      />
    );
  }

  if (tab.key === 'progress') {
    const color = isActive ? PROGRESS_ACTIVE_COLOR : PROGRESS_INACTIVE_COLOR;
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
              <TabIcon tab={tab} isActive={isActive} />
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 20,
    paddingTop: 8,
    alignItems: 'center',
  },
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    width: '100%',
    maxWidth: 320,
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.card,
    ...Platform.select({
      ios: {
        shadowColor: '#0F172A',
        shadowOpacity: 0.08,
        shadowRadius: 20,
        shadowOffset: { width: 0, height: 8 },
      },
      android: { elevation: 10 },
      default: {
        shadowColor: '#0F172A',
        shadowOpacity: 0.08,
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
