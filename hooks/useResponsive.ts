import { ms, scale, screenDimensions, screenPadding, vs } from '../utils/responsive';

export function useResponsive() {
  const { width, height } = screenDimensions();
  return {
    width,
    height,
    s: scale,
    ms,
    vs,
    screenPadding: screenPadding(),
  };
}
