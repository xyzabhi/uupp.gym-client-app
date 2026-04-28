import { COLORS } from './colors';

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
} as const;

export type AppTheme = typeof theme;
