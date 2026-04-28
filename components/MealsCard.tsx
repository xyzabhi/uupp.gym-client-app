import { Ionicons } from '@expo/vector-icons';
import {
  Image,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { theme } from '../theme/theme';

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

/** Circle diameter */
const DIAM = 56;
/** How much each avatar overlaps the previous (horizontal stack). */
const OVERLAP = 22;

function MealChip({ meal }: { meal: Meal }) {
  return (
    <Image
      source={{ uri: meal.imageUrl }}
      style={styles.thumb}
      resizeMode="cover"
      accessibilityIgnoresInvertColors
    />
  );
}

export default function MealsCard() {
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
              <MealChip meal={meal} />
            </View>
          ))}
        </View>

        <Pressable
          style={({ pressed }) => [
            styles.addMealBtn,
            pressed ? styles.addMealBtnPressed : undefined,
          ]}
          accessibilityRole="button"
          accessibilityLabel="Add new meal"
        >
          <Ionicons name="add-circle" size={18} color={theme.colors.background} />
          <Text style={styles.addMealLabel}>Add meal</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginVertical: 16,
    backgroundColor: theme.colors.card,
    borderRadius: 20,
    paddingVertical: 16,
    paddingHorizontal: 18,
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
    width: DIAM,
  },
  thumb: {
    width: DIAM,
    height: DIAM,
    borderRadius: 999,
    backgroundColor: theme.colors.surfaceSubtle,
    borderWidth: 2,
    borderColor: theme.colors.card,
  },
  addMealBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    flexShrink: 0,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: theme.colors.brand,
    borderWidth: 1,
    borderColor: theme.colors.background,
  },
  addMealBtnPressed: {
    opacity: 0.9,
  },
  addMealLabel: {
    fontSize: 14,
    fontFamily: theme.fonts.bold,
    color: theme.colors.background,
  },
});
