/** Core palette — imported by `theme/theme.ts` as `theme.colors` */
export const COLORS = {
  /** App / screen background (safe area, scroll roots) */
  background: '#FFFFFF',
  /** Light fill for rows or chips on top of white (e.g. secondary actions) */
  surfaceSubtle: '#F4F4F5',
  card: '#FFFFFF',
  hero: '#ECEAE0',
  text: '#0F172A',
  textMuted: '#64748B',
  brand: '#16A34A',
  greenDark: '#15803D',
  greenSoft: '#DCFCE7',
  orange: '#F97316',
  orangeSoft: '#FFEDD5',
  yellow: '#EAB308',
  yellowSoft: '#FEF3C7',
  border: '#E5E7EB',
  inactive: '#94A3B8',
  dark: '#0F172A',
} as const;

export type AppColors = typeof COLORS;
