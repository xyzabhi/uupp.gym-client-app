import { createContext, useContext } from 'react';
import type { TabKey } from '../components/FloatingBottomNav';

export type TabNavigationContextValue = {
  /** Switch the bottom tab (same as tapping the tab bar). */
  setActiveTab: (key: TabKey) => void;
};

export const TabNavigationContext = createContext<TabNavigationContextValue | null>(
  null,
);

export function useTabNavigation(): TabNavigationContextValue | null {
  return useContext(TabNavigationContext);
}
