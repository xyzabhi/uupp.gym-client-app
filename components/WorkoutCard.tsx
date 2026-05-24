import { useMemo } from 'react';
import {
  Image,
  type ImageSourcePropType,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../hooks/useAppTheme';
import type { AppTheme } from '../theme/theme';
import { ms, scale } from '../utils/responsive';

const DEFAULT_IMAGE = require('../assets/images/workouts/pushday3.png');
const BULLET = '\u2022';
const THUMB = scale(72);

export type WorkoutCardProps = {
  title: string;
  bodyPart?: string;
  sets: number | string;
  reps: number | string;
  image?: ImageSourcePropType;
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
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const meta = `${sets} sets ${BULLET} ${reps} reps`;
  const a11y = [title, bodyPart, meta].filter(Boolean).join(', ');

  return (
    <View style={styles.card} accessibilityRole="summary" accessibilityLabel={a11y}>
      <Pressable
        style={({ pressed }) => [styles.menuBtn, pressed && styles.menuBtnPressed]}
        onPress={() => onMenuPress?.()}
        accessibilityRole="button"
        accessibilityLabel="More options"
        hitSlop={8}
      >
        <Ionicons name="ellipsis-horizontal" size={scale(22)} color={theme.colors.textMuted} />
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

function createStyles(theme: AppTheme) {
  return StyleSheet.create({
    card: {
      position: 'relative',
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: theme.spacing.md,
      backgroundColor: theme.colors.card,
      borderRadius: 20,
      padding: theme.spacing.md,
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
      width: THUMB,
      height: THUMB,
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
      fontSize: ms(16),
      fontFamily: theme.fonts.bold,
      color: theme.colors.text,
      letterSpacing: -0.2,
    },
    bodyPart: {
      fontSize: ms(13),
      lineHeight: ms(18),
      fontFamily: theme.fonts.medium,
      color: theme.colors.textMuted,
    },
    meta: {
      fontSize: ms(12),
      fontFamily: theme.fonts.semibold,
      color: theme.colors.textMuted,
      marginTop: 2,
    },
  });
}
