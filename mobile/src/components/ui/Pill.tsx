import { View } from 'react-native';

import { makeStyles, radius, spacing } from '@/theme';
import type { ThemeColors } from '@/theme/colors';

import { Icon, type IconName } from './Icon';
import { Text } from './Text';

interface Props {
  label: string;
  icon?: IconName;
  tone?: 'sage' | 'white' | 'amber';
}

const foreground: Record<NonNullable<Props['tone']>, keyof ThemeColors> = {
  sage: 'onSageSoft',
  white: 'text',
  amber: 'onAmberSoft',
};

export function Pill({ label, icon, tone = 'sage' }: Props) {
  const styles = useStyles();
  return (
    <View style={[styles.pill, styles[tone]]}>
      {icon && <Icon name={icon} size={16} color={foreground[tone]} />}
      <Text variant="caption" color={foreground[tone]} style={styles.label}>
        {label}
      </Text>
    </View>
  );
}

const useStyles = makeStyles(({ colors }) => ({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: 5,
  },
  sage: { backgroundColor: colors.sageSoft },
  white: { backgroundColor: colors.card },
  amber: { backgroundColor: colors.amberSoft },
  label: { flexShrink: 1 },
}));
