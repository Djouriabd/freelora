import { ActivityIndicator, View } from 'react-native';

import { makeStyles, radius, spacing, useTheme } from '@/theme';
import type { ThemeColors } from '@/theme/colors';

import { Icon, type IconName } from './Icon';
import { PressableScale } from './PressableScale';
import { Text } from './Text';

interface ButtonProps {
  label: string;
  onPress(): void;
  icon?: IconName;
  loading?: boolean;
  disabled?: boolean;
}

type Variant = 'primary' | 'secondary' | 'text' | 'danger';

const foreground: Record<Variant, keyof ThemeColors> = {
  primary: 'onPrimary',
  secondary: 'text',
  text: 'link',
  danger: 'error',
};

function BaseButton({
  variant,
  label,
  onPress,
  icon,
  loading = false,
  disabled = false,
}: ButtonProps & { variant: Variant }) {
  const styles = useStyles();
  const { colors } = useTheme();
  const color = foreground[variant];
  const inactive = disabled || loading;

  return (
    <PressableScale
      haptic={variant === 'primary'}
      accessibilityLabel={label}
      accessibilityState={{ disabled: inactive, busy: loading }}
      disabled={inactive}
      onPress={onPress}
      style={[styles.base, styles[variant], disabled && !loading && styles.disabled]}
    >
      <View style={styles.content}>
        {loading ? (
          <ActivityIndicator color={colors[color]} />
        ) : (
          icon && <Icon name={icon} size={20} color={color} />
        )}
        <Text variant="button" color={color} style={styles.label}>
          {label}
        </Text>
      </View>
    </PressableScale>
  );
}

export const PrimaryButton = (props: ButtonProps) => <BaseButton variant="primary" {...props} />;
export const SecondaryButton = (props: ButtonProps) => <BaseButton variant="secondary" {...props} />;
export const TextButton = (props: ButtonProps) => <BaseButton variant="text" {...props} />;
export const DangerButton = (props: ButtonProps) => <BaseButton variant="danger" {...props} />;

const useStyles = makeStyles(({ colors, shadow }) => ({
  base: {
    minHeight: 52,
    borderRadius: radius.full,
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
  },
  primary: { backgroundColor: colors.primary, ...shadow },
  secondary: { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border },
  text: { minHeight: 48 },
  danger: { backgroundColor: colors.errorSoft },
  disabled: { opacity: 0.5 },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  label: { flexShrink: 1, textAlign: 'center' },
}));
