import { Ionicons } from '@expo/vector-icons';
import { useMemo } from 'react';
import {
  Image,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useTheme } from '../hooks/useAppTheme';
import type { AppTheme } from '../theme/theme';
import { ms, scale } from '../utils/responsive';

type Meal = {
  id: string;
  name: string;
  imageUrl: string;
};

const DUMMY_MEALS: Meal[] = [
  {
    id: '1',
    name: 'Breakfast',
    imageUrl:
      'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400&auto=format&fit=crop&q=80',
  },
  {
    id: '2',
    name: 'Lunch',
    imageUrl:
      'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&auto=format&fit=crop&q=80',
  },
  {
    id: '3',
    name: 'Snack',
    imageUrl:
      'https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?w=400&auto=format&fit=crop&q=80',
  },
];

/** Daily meal slots goal; logged count from entries below. */
const MEALS_GOAL = 5;
const MEALS_LOGGED = DUMMY_MEALS.length;

/** How much each avatar overlaps the previous (horizontal stack). */
const OVERLAP = 22;

type MealChipProps = {
  meal: Meal;
  diam: number;
  styles: ReturnType<typeof createStyles>;
};

function MealChip({ meal, diam, styles }: MealChipProps) {
  return (
    <Image
      source={{ uri: meal.imageUrl }}
      style={[styles.thumb, { width: diam, height: diam }]}
      resizeMode="cover"
      accessibilityIgnoresInvertColors
    />
  );
}

export default function MealsCard() {
  const theme = useTheme();
  const diam = scale(56);
  const styles = useMemo(() => createStyles(theme, diam), [theme, diam]);

  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <View style={styles.stack}>
          {DUMMY_MEALS.map((meal, index) => (
            <View
              key={meal.id}
              style={[
                styles.stackSlot,
                index > 0 ? { marginLeft: -OVERLAP } : undefined,
                { zIndex: index },
                Platform.OS === 'android' ? { elevation: index } : undefined,
              ]}
              accessibilityLabel={meal.name}
              accessibilityRole="image"
            >
              <MealChip meal={meal} diam={diam} styles={styles} />
            </View>
          ))}
        </View>

        <Pressable
          style={({ pressed }) => [
            styles.addMealBtn,
            pressed && styles.addMealBtnPressed,
          ]}
          accessibilityRole="button"
          accessibilityLabel="Add new meal"
        >
          <View style={styles.addIconCircle}>
            <Ionicons name="add" size={scale(22)} color={theme.colors.onBrand} />
          </View>
          <Text style={styles.addMealLabel}>Add meal</Text>
        </Pressable>
      </View>
    </View>
  );
}

function createStyles(theme: AppTheme, diam: number) {
  return StyleSheet.create({
    card: {
      backgroundColor: theme.colors.card,
      borderRadius: scale(20),
      padding: scale(18),
      borderWidth: 1,
      borderColor: theme.colors.border,
      ...theme.homeCardShadow,
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 12,
    },
    stack: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
      minWidth: 0,
    },
    stackSlot: {
      width: diam,
    },
    thumb: {
      borderRadius: 999,
      backgroundColor: theme.colors.surfaceSubtle,
      borderWidth: 2,
      borderColor: theme.colors.card,
    },
    addMealBtn: {
      alignItems: 'center',
      justifyContent: 'center',
      gap: scale(6),
      flexShrink: 0,
      minWidth: scale(64),
      paddingVertical: scale(2),
    },
    addMealBtnPressed: {
      opacity: 0.82,
      transform: [{ scale: 0.97 }],
    },
    addIconCircle: {
      width: scale(44),
      height: scale(44),
      borderRadius: scale(22),
      backgroundColor: theme.colors.brand,
      alignItems: 'center',
      justifyContent: 'center',
      ...theme.homeCardShadow,
    },
    addMealLabel: {
      fontSize: ms(12),
      fontFamily: theme.fonts.medium,
      color: theme.colors.textMuted,
      letterSpacing: 0.1,
    },
  });
}
