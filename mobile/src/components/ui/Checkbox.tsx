import { Pressable, View } from 'react-native';

import { makeStyles, spacing } from '@/theme';

import { Icon } from './Icon';
import { Text } from './Text';

interface Props {
  label: string;
  checked: boolean;
  onChange(checked: boolean): void;
  error?: string;
}

export function Checkbox({ label, checked, onChange, error }: Props) {
  const styles = useStyles();
  return (
    <View style={styles.wrapper}>
      <Pressable
        accessibilityRole="checkbox"
        accessibilityLabel={label}
        accessibilityState={{ checked }}
        aria-checked={checked}
        onPress={() => onChange(!checked)}
        style={styles.row}
      >
        <View style={[styles.box, checked && styles.checked, error !== undefined && styles.invalid]}>
          {checked && <Icon name="check" size={18} color="onPrimary" />}
        </View>
        <Text variant="label" style={styles.label}>
          {label}
        </Text>
      </Pressable>
      {error && (
        <Text variant="caption" color="error" accessibilityLiveRegion="polite">
          {error}
        </Text>
      )}
    </View>
  );
}

const useStyles = makeStyles(({ colors }) => ({
  wrapper: { gap: spacing.xs },
  row: { flexDirection: 'row', gap: spacing.md, minHeight: 48, alignItems: 'center' },
  box: {
    width: 26,
    height: 26,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: colors.textMuted,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.card,
  },
  checked: { backgroundColor: colors.primary, borderColor: colors.primary },
  invalid: { borderColor: colors.error },
  label: { flex: 1 },
}));
