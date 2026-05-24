import { Dimensions, PixelRatio } from 'react-native';

/** Design reference width (iPhone 14 / common mobile baseline). */
export const BASE_WIDTH = 390;

const { width: SCREEN_W, height: SCREEN_H } = Dimensions.get('window');

/** Horizontal scale — clamped so small phones aren't tiny and tablets aren't huge. */
export function scale(size: number, factor = 0.35): number {
  const ratio = SCREEN_W / BASE_WIDTH;
  const scaled = size + (size * (ratio - 1)) * factor;
  return PixelRatio.roundToNearestPixel(Math.max(size * 0.88, Math.min(scaled, size * 1.12)));
}

/** Moderate scale for typography. */
export function ms(size: number): number {
  return scale(size, 0.25);
}

/** Vertical scale (use sparingly). */
export function vs(size: number): number {
  const ratio = SCREEN_H / 844;
  const scaled = size * ratio;
  return PixelRatio.roundToNearestPixel(Math.max(size * 0.9, Math.min(scaled, size * 1.08)));
}

/** Screen horizontal padding — consistent across tabs (16–24). */
export function screenPadding(): number {
  if (SCREEN_W < 360) return 16;
  if (SCREEN_W >= 428) return 24;
  return 20;
}

export function screenDimensions() {
  return { width: SCREEN_W, height: SCREEN_H };
}
