import { Platform } from 'react-native';
import { COLORS } from './colors';
import { fonts } from './fonts';

/**
 * iOS shadow + Android elevation for standard home cards (matches across surface widgets).
 */
const HOME_CARD_SHADOW = Platform.select({
  ios: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.06,
    shadowRadius: 20,
  },
  android: { elevation: 3 },
  default: {},
});

/**
 * App design tokens. Use `theme.colors` for colors (includes `background`, etc.)
 * and `theme.spacing` for layout rhythm.
 */
export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  '3xl': 32,
} as const;

export const theme = {
  colors: COLORS,
  spacing,
  fonts,
  homeCardShadow: HOME_CARD_SHADOW ?? {},
} as const;

export type AppTheme = typeof theme;
