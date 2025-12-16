import React, { createContext, useContext, useMemo } from 'react';
import { useColorScheme } from 'react-native';
import {
  DarkTheme as NavigationDarkTheme,
  DefaultTheme as NavigationDefaultTheme,
  Theme as NavigationTheme,
} from '@react-navigation/native';

import { darkTheme, lightTheme, Theme } from './theme';

type ThemeContextValue = {
  theme: Theme;
  isDark: boolean;
  navigationTheme: NavigationTheme;
};

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

type ThemeProviderProps = {
  children: React.ReactNode;
};

export function ThemeProvider({ children }: ThemeProviderProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const value = useMemo<ThemeContextValue>(() => {
    const theme = isDark ? darkTheme : lightTheme;

    const navigationTheme: NavigationTheme = {
      ...(isDark ? NavigationDarkTheme : NavigationDefaultTheme),
      colors: {
        ...(isDark
          ? NavigationDarkTheme.colors
          : NavigationDefaultTheme.colors),
        background: theme.colors.background,
        card: theme.colors.surface,
        border: theme.colors.border,
        text: theme.colors.text,
        primary: theme.colors.primary,
      },
    };

    return { theme, isDark, navigationTheme };
  }, [isDark]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }

  return ctx;
}
