import { createContext, use, type PropsWithChildren } from 'react';
import { StyleSheet, type TextStyle, type ViewStyle } from 'react-native';

import { darkColors, lightColors, type ThemeColors } from './colors';

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 24, xxxl: 32 } as const;
export const radius = { sm: 12, md: 20, lg: 24, full: 999 } as const;

/** One family everywhere: Manrope. Weights are separate font files. */
export const fonts = {
  regular: 'Manrope_400Regular',
  medium: 'Manrope_500Medium',
  semibold: 'Manrope_600SemiBold',
  bold: 'Manrope_700Bold',
} as const;

export interface Theme {
  scheme: 'light' | 'dark';
  colors: ThemeColors;
  shadow: { boxShadow: string };
}

const buildTheme = (scheme: Theme['scheme'], colors: ThemeColors): Theme => ({
  scheme,
  colors,
  shadow: { boxShadow: `0px 8px 24px ${colors.shadow}` },
});

export const themes = {
  light: buildTheme('light', lightColors),
  dark: buildTheme('dark', darkColors),
};

const ThemeContext = createContext<Theme>(themes.light);

export function ThemeProvider({ children }: PropsWithChildren) {
  // Light only for now. To ship dark mode, choose from useColorScheme() here
  // and set "userInterfaceStyle": "automatic" in app.json.
  return <ThemeContext value={themes.light}>{children}</ThemeContext>;
}

export const useTheme = () => use(ThemeContext);

type NamedStyles = Record<string, ViewStyle | TextStyle>;

/** Theme-aware StyleSheet, created once per theme. */
export function makeStyles<const T extends NamedStyles>(factory: (theme: Theme) => T) {
  const cache = new Map<Theme, T>();
  return function useStyles(): T {
    const theme = useTheme();
    let styles = cache.get(theme);
    if (!styles) {
      styles = StyleSheet.create(factory(theme)) as T;
      cache.set(theme, styles);
    }
    return styles;
  };
}
