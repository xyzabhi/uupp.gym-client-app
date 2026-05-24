import { FontAwesome5, Ionicons } from '@expo/vector-icons';
import { useMemo } from 'react';
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useTheme } from '../hooks/useAppTheme';
import type { AppTheme } from '../theme/theme';
import { ms, scale } from '../utils/responsive';

const PUSHDAY_IMAGE = require('../assets/images/workouts/pushday3.png');

const BULLET = '\u2022';

type Props = {
  title: string;
  muscles?: string[];
  durationMin?: number;
  calories?: number;
};

export default function TodayWorkOutCard({
  title,
  muscles = [],
  durationMin = 45,
  calories = 320,
}: Props) {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const muscleLine = muscles.join(` ${BULLET} `);

  return (
    <View style={styles.card}>
      <View style={styles.inner}>
        <View style={styles.mainRow}>
          <View style={styles.copy}>
            <View style={styles.kickerRow}>
              <Text style={styles.kicker}>Today&apos;s workout</Text>
              <View style={styles.kickerDot} />
            </View>

            <Text style={styles.title}>{title}</Text>

            {muscleLine.length > 0 ? (
              <Text style={styles.muscles}>{muscleLine}</Text>
            ) : null}

            <View style={styles.stats}>
              <View style={styles.stat}>
                <Ionicons
                  name="time-outline"
                  size={scale(22)}
                  color={theme.colors.text}
                />
                <View style={styles.statStack}>
                  <Text style={styles.statValue}>{durationMin}</Text>
                  <Text style={styles.statUnit}>min</Text>
                </View>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.stat}>
                <Ionicons
                  name="flame-outline"
                  size={scale(22)}
                  color={theme.colors.text}
                />
                <View style={styles.statStack}>
                  <Text style={styles.statValue}>{calories}</Text>
                  <Text style={styles.statUnit}>kcal</Text>
                </View>
              </View>
            </View>

            <Pressable
              style={({ pressed }) => [
                styles.cta,
                pressed && styles.ctaPressed,
              ]}
              accessibilityRole="button"
              accessibilityLabel="Start workout"
            >
              <Text style={styles.ctaLabel}>Start Workout</Text>
              <FontAwesome5 name="arrow-right" size={scale(14)} color={theme.colors.onBrand} />
            </Pressable>
          </View>

          <View style={styles.imageColumn}>
            <View style={styles.imageFrame}>
              <View style={styles.imageScaler}>
                <Image
                  source={PUSHDAY_IMAGE}
                  style={styles.image}
                  resizeMode="contain"
                  accessibilityIgnoresInvertColors
                />
              </View>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}

function createStyles(theme: AppTheme) {
  return StyleSheet.create({
    card: {
      borderRadius: scale(20),
      backgroundColor: theme.colors.card,
      borderWidth: 1,
      borderColor: theme.colors.border,
      overflow: 'hidden',
      ...theme.homeCardShadow,
    },
    inner: {
      backgroundColor: theme.colors.card,
      paddingLeft: scale(18),
      paddingTop: scale(14),
      paddingBottom: scale(10),
      paddingRight: 0,
    },
    mainRow: {
      flexDirection: 'row',
      alignItems: 'stretch',
    },
    copy: {
      flex: 1,
      minWidth: 0,
      paddingRight: 8,
      justifyContent: 'flex-start',
    },
    kickerRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      marginBottom: scale(10),
    },
    kicker: {
      fontSize: ms(11),
      fontFamily: theme.fonts.semibold,
      color: theme.colors.brand,
      textTransform: 'uppercase',
      letterSpacing: 0.6,
    },
    kickerDot: {
      width: scale(6),
      height: scale(6),
      borderRadius: scale(3),
      backgroundColor: theme.colors.brand,
    },
    title: {
      fontSize: ms(36),
      fontFamily: theme.fonts.semibold,
      color: theme.colors.text,
      letterSpacing: -0.6,
      lineHeight: ms(36),
      marginBottom: 8,
    },
    muscles: {
      fontSize: ms(14),
      lineHeight: ms(20),
      color: theme.colors.textMuted,
      fontFamily: theme.fonts.medium,
      marginBottom: scale(18),
    },
    stats: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: scale(20),
      alignSelf: 'stretch',
      paddingRight: scale(14),
    },
    stat: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
      paddingRight: scale(14),
    },
    statDivider: {
      width: StyleSheet.hairlineWidth,
      height: scale(36),
      backgroundColor: theme.colors.textMuted,
    },
    statStack: {
      justifyContent: 'center',
    },
    statValue: {
      fontSize: ms(16),
      fontFamily: theme.fonts.semibold,
      color: theme.colors.text,
      lineHeight: ms(22),
    },
    statUnit: {
      fontSize: ms(12),
      fontFamily: theme.fonts.semibold,
      color: theme.colors.textMuted,
      textAlign: 'center',
    },
    cta: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      alignSelf: 'stretch',
      paddingVertical: scale(15),
      paddingLeft: scale(22),
      paddingRight: scale(18),
      borderRadius: scale(16),
      backgroundColor: theme.colors.brand,
    },
    ctaPressed: {
      opacity: 0.93,
    },
    ctaLabel: {
      fontSize: ms(15),
      fontFamily: theme.fonts.semibold,
      color: theme.colors.onBrand,
    },
    imageColumn: {
      width: scale(172),
      alignSelf: 'stretch',
      flexDirection: 'column',
      marginLeft: 0,
      paddingRight: 4,
    },
    imageFrame: {
      flex: 1,
      width: '100%',
      alignItems: 'center',
      justifyContent: 'flex-end',
    },
    imageScaler: {
      width: '100%',
      flex: 1,
      alignItems: 'center',
      justifyContent: 'flex-end',
      transform: [{ scale: 1.06 }],
      marginBottom: -4,
    },
    image: {
      width: '100%',
      height: '100%',
    },
  });
}
