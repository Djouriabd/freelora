import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import type { ComponentProps } from 'react';

import { useTheme } from '@/theme';
import type { ThemeColors } from '@/theme/colors';

export type IconName = ComponentProps<typeof MaterialCommunityIcons>['name'];

interface Props {
  name: IconName;
  size?: number;
  color?: keyof ThemeColors;
}

/** Decorative by default: the control around it carries the label. */
export function Icon({ name, size = 22, color = 'text' }: Props) {
  const { colors } = useTheme();
  return (
    <MaterialCommunityIcons
      name={name}
      size={size}
      color={colors[color]}
      aria-hidden
      importantForAccessibility="no"
    />
  );
}
