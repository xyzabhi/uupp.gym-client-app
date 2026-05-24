import { Platform } from 'react-native';
import { DARK_COLORS, LIGHT_COLORS, type AppColors } from './colors';
import { fonts } from './fonts';

export type ColorScheme = 'light' | 'dark';

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  '3xl': 32,
} as const;

function homeCardShadow(shadowColor: string) {
  return Platform.select({
    ios: {
      shadowColor,
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.06,
      shadowRadius: 20,
    },
    android: { elevation: 3 },
    default: {},
  });
}

export type AppTheme = {
  scheme: ColorScheme;
  colors: AppColors;
  spacing: typeof spacing;
  fonts: typeof fonts;
  homeCardShadow: ReturnType<typeof homeCardShadow>;
};

export function createAppTheme(scheme: ColorScheme): AppTheme {
  const colors = scheme === 'dark' ? DARK_COLORS : LIGHT_COLORS;
  return {
    scheme,
    colors,
    spacing,
    fonts,
    homeCardShadow: homeCardShadow(colors.shadow) ?? {},
  };
}

/** Static light theme — prefer `useTheme()` in components */
export const theme = createAppTheme('light');
