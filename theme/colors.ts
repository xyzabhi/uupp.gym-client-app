/** Core palette — imported by `theme/theme.ts` as `theme.colors` */
export const COLORS = {
  /** App / screen background (safe area, scroll roots) */
  background: '#FFFFFF',
  /** Light fill for rows or chips on top of white (e.g. secondary actions) */
  surfaceSubtle: '#F4F4F5',
  card: '#faf8f5',
  hero: '#ECEAE0',
  text: '#000000',
  textMuted: '#808080',
  brand: '#21a239',
  greenDark: '#15803D',
  greenSoft: '#ecf6ec',
  orange: '#F97316',
  orangeSoft: '#FFEDD5',
  yellow: '#EAB308',
  yellowSoft: '#FEF3C7',
  border: '#E5E7EB',
  inactive: '#94A3B8',
  dark: '#0F172A',
  /** Calorie tracker / macro accents (reference UI) */
  forest: '#2D5A41',
  forestSoft: '#E8F0EC',
  macroFat: '#FFA500',
  macroFatSoft: '#FFF8E7',
  macroProtein: '#FF6347',
  macroProteinSoft: '#FFE4E0',
  /** Hydration UI */
  water: '#0EA5E9',
  waterSoft: '#E0F2FE',
} as const;

export type AppColors = typeof COLORS;
