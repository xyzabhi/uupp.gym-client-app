import { FontAwesome5, Ionicons } from '@expo/vector-icons';
import {
  Image,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { theme } from '../theme/theme';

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
                  size={22}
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
                  size={22}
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
              <FontAwesome5 name="arrow-right" size={14} color="#FFFFFF" />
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

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    backgroundColor: theme.colors.card,
    borderWidth: 1,
    borderColor: theme.colors.border,
    overflow: 'hidden',
    marginVertical: 16,
    ...Platform.select({
      ios: {
        shadowColor: '#0F172A',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.08,
        shadowRadius: 24,
      },
      android: {
        elevation: 5,
      },
      default: {},
    }),
  },
  inner: {
    backgroundColor: theme.colors.card,
    paddingLeft: 18,
    paddingTop: 14,
    paddingBottom: 10,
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
    marginBottom: 10,
  },
  kicker: {
    fontSize: 11,
    fontFamily: theme.fonts.semibold,
    color: theme.colors.brand,
    textTransform: 'uppercase',
  },
  kickerDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: theme.colors.brand,
  },
  title: {
    fontSize: 36,
    fontFamily: theme.fonts.semibold,
    color: theme.colors.text,
    letterSpacing: -0.6,
    lineHeight: 36,
    marginBottom: 8,
  },
  muscles: {
    fontSize: 14,
    lineHeight: 20,
    color: theme.colors.textMuted,
    fontFamily: theme.fonts.medium,
    marginBottom: 18,
  },
  stats: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
    alignSelf: 'stretch',
    paddingRight: 14,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingRight: 14,
  },
  statDivider: {
    width: StyleSheet.hairlineWidth,
    height: 36,
    backgroundColor: theme.colors.textMuted,
  },
  statStack: {
    justifyContent: 'center',
  },
  statValue: {
    fontSize: 16,
    fontFamily: theme.fonts.semibold,
    color: theme.colors.text,
    lineHeight: 32,
  },
  statUnit: {
    fontSize: 12,
    fontFamily: theme.fonts.semibold,
    color: theme.colors.textMuted,
    marginTop: 2,
    textAlign: 'center',
  },
  cta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    alignSelf: 'stretch',
    paddingVertical: 15,
    paddingLeft: 22,
    paddingRight: 18,
    borderRadius: 16,
    backgroundColor: theme.colors.brand,
  },
  ctaPressed: {
    opacity: 0.93,
  },
  ctaLabel: {
    fontSize: 15,
    fontFamily: theme.fonts.semibold,
    color: '#FFFFFF',
  },
  imageColumn: {
    width: 172,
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
