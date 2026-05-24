import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { useColorScheme } from 'react-native';
import { createAppTheme, type AppTheme, type ColorScheme } from '../theme/theme';

export type ThemePreference = 'light' | 'dark' | 'system';

type ThemeContextValue = {
  theme: AppTheme;
  preference: ThemePreference;
  setPreference: (pref: ThemePreference) => void;
  toggleScheme: () => void;
  isDark: boolean;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

function resolveScheme(preference: ThemePreference, system: ColorScheme | null | undefined): ColorScheme {
  if (preference === 'system') {
    return system === 'dark' ? 'dark' : 'light';
  }
  return preference;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const systemScheme = useColorScheme();
  const [preference, setPreference] = useState<ThemePreference>('system');

  const scheme = resolveScheme(preference, systemScheme);
  const theme = useMemo(() => createAppTheme(scheme), [scheme]);

  const toggleScheme = useCallback(() => {
    setPreference((prev) => {
      const current = resolveScheme(prev, systemScheme);
      return current === 'dark' ? 'light' : 'dark';
    });
  }, [systemScheme]);

  const value = useMemo(
    () => ({
      theme,
      preference,
      setPreference,
      toggleScheme,
      isDark: scheme === 'dark',
    }),
    [theme, preference, toggleScheme, scheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): AppTheme {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    return createAppTheme('light');
  }
  return ctx.theme;
}

export function useThemeControl(): Pick<
  ThemeContextValue,
  'preference' | 'setPreference' | 'toggleScheme' | 'isDark'
> {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    return {
      preference: 'system',
      setPreference: () => {},
      toggleScheme: () => {},
      isDark: false,
    };
  }
  return {
    preference: ctx.preference,
    setPreference: ctx.setPreference,
    toggleScheme: ctx.toggleScheme,
    isDark: ctx.isDark,
  };
}
