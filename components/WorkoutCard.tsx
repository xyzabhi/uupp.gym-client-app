import {
  Image,
  type ImageSourcePropType,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../theme/theme';

const DEFAULT_IMAGE = require('../assets/images/workouts/pushday3.png');

const BULLET = '\u2022';

export type WorkoutCardProps = {
  title: string;
  /** e.g. muscle groups or focus area */
  bodyPart?: string;
  sets: number | string;
  reps: number | string;
  image?: ImageSourcePropType;
  /** Called when the ⋯ menu is pressed. */
  onMenuPress?: () => void;
};

export default function WorkoutCard({
  title,
  bodyPart,
  sets,
  reps,
  image = DEFAULT_IMAGE,
  onMenuPress,
}: WorkoutCardProps) {
  const meta = `${sets} sets ${BULLET} ${reps} reps`;
  const a11y = [title, bodyPart, meta].filter(Boolean).join(', ');

  return (
    <View
      style={styles.card}
      accessibilityRole="summary"
      accessibilityLabel={a11y}
    >
      <Pressable
        style={({ pressed }) => [
          styles.menuBtn,
          pressed && styles.menuBtnPressed,
        ]}
        onPress={() => onMenuPress?.()}
        accessibilityRole="button"
        accessibilityLabel="More options"
        hitSlop={8}
      >
        <Ionicons
          name="ellipsis-horizontal"
          size={22}
          color={theme.colors.textMuted}
        />
      </Pressable>
      <View style={styles.thumbWrap}>
        <Image
          source={image}
          style={styles.thumb}
          resizeMode="cover"
          accessibilityIgnoresInvertColors
        />
      </View>
      <View style={styles.copy}>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        {bodyPart ? (
          <Text style={styles.bodyPart} numberOfLines={2}>
            {bodyPart}
          </Text>
        ) : null}
        <Text style={styles.meta}>{meta}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    position: 'relative',
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 14,
    backgroundColor: theme.colors.card,
    borderRadius: 20,
    padding: 14,
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...theme.homeCardShadow,
  },
  menuBtn: {
    position: 'absolute',
    top: 10,
    right: 10,
    zIndex: 2,
    padding: 6,
    borderRadius: 8,
  },
  menuBtnPressed: {
    opacity: 0.65,
  },
  thumbWrap: {
    width: 72,
    height: 72,
    borderRadius: 14,
    overflow: 'hidden',
    backgroundColor: theme.colors.surfaceSubtle,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  thumb: {
    width: '100%',
    height: '100%',
  },
  copy: {
    flex: 1,
    minWidth: 0,
    justifyContent: 'flex-start',
    gap: 4,
    paddingRight: 32,
    paddingTop: 2,
  },
  title: {
    fontSize: 16,
    fontFamily: theme.fonts.bold,
    color: theme.colors.text,
    letterSpacing: -0.2,
  },
  bodyPart: {
    fontSize: 13,
    lineHeight: 18,
    fontFamily: theme.fonts.medium,
    color: theme.colors.textMuted,
  },
  meta: {
    fontSize: 12,
    fontFamily: theme.fonts.semibold,
    color: theme.colors.textMuted,
    marginTop: 2,
  },
});
