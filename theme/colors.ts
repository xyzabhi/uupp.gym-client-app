/** Semantic color tokens — light and dark palettes share the same keys. */
export type AppColors = {
  background: string;
  surfaceSubtle: string;
  card: string;
  hero: string;
  text: string;
  textMuted: string;
  brand: string;
  greenDark: string;
  greenSoft: string;
  orange: string;
  orangeSoft: string;
  yellow: string;
  yellowSoft: string;
  border: string;
  inactive: string;
  dark: string;
  forest: string;
  forestSoft: string;
  macroFat: string;
  macroFatSoft: string;
  macroProtein: string;
  macroProteinSoft: string;
  water: string;
  waterSoft: string;
  /** Text/icons on brand-colored buttons */
  onBrand: string;
  /** Selected pill text on brand background */
  onBrandSurface: string;
  shadow: string;
};

export const LIGHT_COLORS: AppColors = {
  background: '#FFFFFF',
  surfaceSubtle: '#F4F4F5',
  card: '#FAF8F5',
  hero: '#ECEAE0',
  text: '#000000',
  textMuted: '#808080',
  brand: '#21A239',
  greenDark: '#15803D',
  greenSoft: '#ECF6EC',
  orange: '#F97316',
  orangeSoft: '#FFEDD5',
  yellow: '#EAB308',
  yellowSoft: '#FEF3C7',
  border: '#E5E7EB',
  inactive: '#94A3B8',
  dark: '#0F172A',
  forest: '#2D5A41',
  forestSoft: '#E8F0EC',
  macroFat: '#FFA500',
  macroFatSoft: '#FFF8E7',
  macroProtein: '#FF6347',
  macroProteinSoft: '#FFE4E0',
  water: '#0EA5E9',
  waterSoft: '#E0F2FE',
  onBrand: '#FFFFFF',
  onBrandSurface: '#FFFFFF',
  shadow: '#0F172A',
};

export const DARK_COLORS: AppColors = {
  background: '#0F1114',
  surfaceSubtle: '#1A1D22',
  card: '#1E2228',
  hero: '#252A32',
  text: '#F4F4F5',
  textMuted: '#9CA3AF',
  brand: '#34D058',
  greenDark: '#22C55E',
  greenSoft: '#142819',
  orange: '#FB923C',
  orangeSoft: '#2A1F14',
  yellow: '#FACC15',
  yellowSoft: '#2A2410',
  border: '#2D333B',
  inactive: '#64748B',
  dark: '#F8FAFC',
  forest: '#6EE7A0',
  forestSoft: '#152820',
  macroFat: '#FFB347',
  macroFatSoft: '#2A2210',
  macroProtein: '#FF7F6E',
  macroProteinSoft: '#2A1814',
  water: '#38BDF8',
  waterSoft: '#0C2433',
  onBrand: '#0F1114',
  onBrandSurface: '#0F1114',
  shadow: '#000000',
};

/** @deprecated Use `useTheme().colors` — kept for gradual migration */
export const COLORS = LIGHT_COLORS;
