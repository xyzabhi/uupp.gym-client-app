import React, { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { FontAwesome5, Ionicons } from '@expo/vector-icons';
import { useTheme, useThemeControl } from '../hooks/useAppTheme';
import type { AppTheme } from '../theme/theme';
import { ms, scale } from '../utils/responsive';

const WAVE_EMOJI = '\u{1F44B}';

type Props = {
  name: string;
  streak?: number;
};

export default function HomeScreenHeader({ name, streak = 2 }: Props) {
  const theme = useTheme();
  const { toggleScheme, isDark } = useThemeControl();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <View style={styles.root}>
      <View style={styles.left}>
        <Text style={styles.subtitle}>Welcome back,</Text>
        <View style={styles.nameRow}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.emoji}>{WAVE_EMOJI}</Text>
        </View>
      </View>

      <View style={styles.right}>
        <Pressable
          style={({ pressed }) => [styles.streakPill, pressed && styles.pressed]}
          accessibilityLabel={`Streak ${streak} days`}
        >
          <FontAwesome5
            name="fire-alt"
            size={scale(24)}
            color={theme.colors.orange}
            solid
          />
          <Text style={styles.streakNum}>{streak}</Text>
        </Pressable>

        <Pressable
          onPress={toggleScheme}
          style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}
          accessibilityRole="button"
          accessibilityLabel={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          <Ionicons
            name={isDark ? 'sunny-outline' : 'moon-outline'}
            size={scale(22)}
            color={theme.colors.text}
          />
        </Pressable>

        <Pressable
          style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}
          accessibilityLabel="Notifications"
        >
          <Ionicons
            name="notifications-outline"
            size={scale(24)}
            color={theme.colors.text}
          />
          <View style={styles.bellDot} />
        </Pressable>
      </View>
    </View>
  );
}

function createStyles(theme: AppTheme) {
  return StyleSheet.create({
    root: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      gap: theme.spacing.md,
    },
    left: {
      flex: 1,
      minWidth: 0,
    },
    subtitle: {
      fontSize: ms(14),
      fontFamily: theme.fonts.regular,
      color: theme.colors.textMuted,
    },
    nameRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 4,
      flexWrap: 'wrap',
    },
    name: {
      fontSize: ms(24),
      fontFamily: theme.fonts.semibold,
      color: theme.colors.text,
    },
    emoji: {
      fontSize: ms(26),
      lineHeight: ms(30),
      marginLeft: 8,
    },
    right: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      paddingTop: 2,
    },
    streakPill: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      paddingVertical: 8,
      paddingHorizontal: 12,
      borderRadius: 999,
      backgroundColor: theme.colors.surfaceSubtle,
    },
    streakNum: {
      fontSize: ms(14),
      fontFamily: theme.fonts.semibold,
      color: theme.colors.text,
    },
    iconButton: {
      width: scale(40),
      height: scale(40),
      borderRadius: scale(20),
      alignItems: 'center',
      justifyContent: 'center',
    },
    bellDot: {
      position: 'absolute',
      top: 9,
      right: 10,
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: theme.colors.brand,
      borderWidth: 1.5,
      borderColor: theme.colors.surfaceSubtle,
    },
    pressed: {
      opacity: 0.85,
    },
  });
}
