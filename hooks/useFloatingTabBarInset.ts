import { useSafeAreaInsets } from 'react-native-safe-area-context';

const NAV_PADDING_TOP = 8;
const BAR_HEIGHT_APPROX = 64;

export function getFloatingTabBarInset(insetsBottom: number): number {
  return NAV_PADDING_TOP + BAR_HEIGHT_APPROX + Math.max(insetsBottom, 12);
}

export function useFloatingTabBarInset(): { tabBarInset: number } {
  const { bottom } = useSafeAreaInsets();
  return { tabBarInset: getFloatingTabBarInset(bottom) };
}
