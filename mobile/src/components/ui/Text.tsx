import { Text as RNText, StyleSheet, type TextProps } from 'react-native';

import { fonts, useTheme } from '@/theme';
import type { ThemeColors } from '@/theme/colors';

const variants = StyleSheet.create({
  display: { fontFamily: fonts.bold, fontSize: 29, lineHeight: 38, letterSpacing: -0.4 },
  title: { fontFamily: fonts.semibold, fontSize: 21, lineHeight: 29 },
  heading: { fontFamily: fonts.semibold, fontSize: 18, lineHeight: 25 },
  body: { fontFamily: fonts.medium, fontSize: 15, lineHeight: 23 },
  button: { fontFamily: fonts.bold, fontSize: 16, lineHeight: 22 },
  label: { fontFamily: fonts.semibold, fontSize: 14, lineHeight: 20 },
  caption: { fontFamily: fonts.semibold, fontSize: 13, lineHeight: 18 },
});

export interface AppTextProps extends TextProps {
  variant?: keyof typeof variants;
  color?: keyof ThemeColors;
  center?: boolean;
  /** Equal-width digits, for timers and values that line up. */
  tabular?: boolean;
}

export function Text({
  variant = 'body',
  color = 'text',
  center,
  tabular,
  style,
  ...rest
}: AppTextProps) {
  const { colors } = useTheme();
  const isHeading = variant === 'display' || variant === 'title' || variant === 'heading';
  return (
    <RNText
      accessibilityRole={isHeading ? 'header' : undefined}
      maxFontSizeMultiplier={1.6}
      style={[
        variants[variant],
        { color: colors[color] },
        center && styles.center,
        tabular && styles.tabular,
        style,
      ]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  center: { textAlign: 'center' },
  tabular: { fontVariant: ['tabular-nums'] },
});
