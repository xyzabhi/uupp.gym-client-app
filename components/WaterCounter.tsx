import { Ionicons } from '@expo/vector-icons';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { theme } from '../theme/theme';

const GOAL_ML = 2000;
const STEP_ML = 250;
const INITIAL_ML = 750;

function formatMl(n: number) {
  return `${n.toLocaleString('en-US')} ml`;
}

export default function WaterCounter() {
  const [consumed, setConsumed] = useState(INITIAL_ML);

  const progressAnim = useRef(
    new Animated.Value(Math.min(INITIAL_ML / GOAL_ML, 1)),
  ).current;
  const amountScale = useRef(new Animated.Value(1)).current;
  const skipAmountPulse = useRef(true);

  useEffect(() => {
    const p = Math.min(consumed / GOAL_ML, 1);
    Animated.timing(progressAnim, {
      toValue: p,
      duration: 420,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, [consumed, progressAnim]);

  useEffect(() => {
    if (skipAmountPulse.current) {
      skipAmountPulse.current = false;
      return;
    }
    amountScale.setValue(1);
    Animated.sequence([
      Animated.timing(amountScale, {
        toValue: 1.07,
        duration: 140,
        easing: Easing.out(Easing.quad),
        useNativeDriver: true,
      }),
      Animated.spring(amountScale, {
        toValue: 1,
        friction: 7,
        tension: 160,
        useNativeDriver: true,
      }),
    ]).start();
  }, [consumed, amountScale]);

  const add = useCallback(() => {
    setConsumed((v) => Math.min(v + STEP_ML, GOAL_ML * 2));
  }, []);

  const remove = useCallback(() => {
    setConsumed((v) => Math.max(0, v - STEP_ML));
  }, []);

  const fillWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <View
      style={styles.card}
      accessibilityLabel={`Hydration ${formatMl(consumed)}, goal ${GOAL_ML.toLocaleString('en-US')} milliliters`}
    >
      <Animated.Text
        style={[styles.amountRow, { transform: [{ scale: amountScale }] }]}
      >
        <Text style={styles.amountNumber}>
          {consumed.toLocaleString('en-US')}
        </Text>
        <Text style={styles.amountUnit}> ml</Text>
      </Animated.Text>

      <View style={styles.track}>
        <Animated.View
          style={[
            styles.trackFill,
            {
              width: fillWidth,
            },
          ]}
        />
      </View>

      <View style={styles.actions}>
        <Pressable
          style={({ pressed }) => [
            styles.stepBtn,
            pressed ? styles.stepBtnPressed : undefined,
          ]}
          onPress={remove}
          accessibilityRole="button"
          accessibilityLabel={`Remove ${STEP_ML} milliliters`}
          android_ripple={{ color: 'rgba(14,165,233,0.12)' }}
        >
          <Ionicons name="remove" size={22} color={theme.colors.water} />
        </Pressable>
        <Text style={styles.stepLabel}>{STEP_ML} ml</Text>
        <Pressable
          style={({ pressed }) => [
            styles.stepBtn,
            pressed ? styles.stepBtnPressed : undefined,
          ]}
          onPress={add}
          accessibilityRole="button"
          accessibilityLabel={`Add ${STEP_ML} milliliters`}
          android_ripple={{ color: 'rgba(14,165,233,0.12)' }}
        >
          <Ionicons name="add" size={22} color={theme.colors.water} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginVertical: 0,
    backgroundColor: theme.colors.card,
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...Platform.select({
      ios: {
        shadowColor: '#0F172A',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.06,
        shadowRadius: 20,
      },
      android: { elevation: 3 },
      default: {},
    }),
  },
  amountRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 14,
  },
  amountNumber: {
    fontSize: 42,
    fontFamily: theme.fonts.bold,
    color: theme.colors.text,
    letterSpacing: -1,
  },
  amountUnit: {
    fontSize: 14,
    fontFamily: theme.fonts.medium,
    color: theme.colors.textMuted,
    letterSpacing: 0.2,
    marginLeft: 4,
  },
  track: {
    height: 8,
    borderRadius: 999,
    backgroundColor: theme.colors.waterSoft,
    overflow: 'hidden',
    marginBottom: 16,
  },
  trackFill: {
    height: '100%',
    borderRadius: 999,
    backgroundColor: theme.colors.water,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  stepBtn: {
    width: 48,
    height: 48,
    borderRadius: 999,
    backgroundColor: theme.colors.surfaceSubtle,
    borderWidth: 1,
    borderColor: theme.colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepBtnPressed: {
    backgroundColor: theme.colors.waterSoft,
    borderColor: theme.colors.water,
  },
  stepLabel: {
    fontSize: 13,
    fontFamily: theme.fonts.semibold,
    color: theme.colors.textMuted,
    minWidth: 56,
    textAlign: 'center',
  },
});
