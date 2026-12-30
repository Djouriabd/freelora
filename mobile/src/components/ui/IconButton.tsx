import { makeStyles, radius } from '@/theme';

import { Icon, type IconName } from './Icon';
import { PressableScale } from './PressableScale';

interface Props {
  icon: IconName;
  /** Read by screen readers. */
  label: string;
  onPress(): void;
  disabled?: boolean;
}

export function IconButton({ icon, label, onPress, disabled }: Props) {
  const styles = useStyles();
  return (
    <PressableScale
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={[styles.button, disabled && styles.disabled]}
    >
      <Icon name={icon} />
    </PressableScale>
  );
}

const useStyles = makeStyles(({ colors, shadow }) => ({
  button: {
    width: 48,
    height: 48,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadow,
  },
  disabled: { opacity: 0.5 },
}));
