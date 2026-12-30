import { useState, type ComponentRef, type Ref } from 'react';
import { Pressable, TextInput, View, type TextInputProps } from 'react-native';

import { fonts, makeStyles, radius, spacing, useTheme } from '@/theme';

import { Icon } from './Icon';
import { Text } from './Text';

interface Props extends Omit<TextInputProps, 'style' | 'ref'> {
  label: string;
  error?: string;
  hint?: string;
  password?: boolean;
  ref?: Ref<ComponentRef<typeof TextInput>>;
}

export function InputField({ label, error, hint, password = false, onFocus, onBlur, ...rest }: Props) {
  const styles = useStyles();
  const { colors } = useTheme();
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(password);
  const note = error ?? hint;

  return (
    <View style={styles.wrapper}>
      <Text variant="label">{label}</Text>
      <View style={[styles.box, focused && styles.focused, error !== undefined && styles.invalid]}>
        <TextInput
          accessibilityLabel={label}
          accessibilityHint={note}
          placeholderTextColor={colors.textMuted}
          maxFontSizeMultiplier={1.6}
          {...rest}
          secureTextEntry={hidden}
          onFocus={(event) => {
            setFocused(true);
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setFocused(false);
            onBlur?.(event);
          }}
          style={styles.input}
        />
        {password && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={hidden ? 'Show password' : 'Hide password'}
            hitSlop={4}
            onPress={() => setHidden((value) => !value)}
            style={styles.toggle}
          >
            <Icon name={hidden ? 'eye-outline' : 'eye-off-outline'} color="textMuted" />
          </Pressable>
        )}
      </View>
      {note && (
        <Text
          variant="caption"
          color={error ? 'error' : 'textMuted'}
          accessibilityLiveRegion={error ? 'polite' : 'none'}
        >
          {note}
        </Text>
      )}
    </View>
  );
}

const useStyles = makeStyles(({ colors }) => ({
  wrapper: { gap: spacing.sm },
  box: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 54,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  focused: { borderColor: colors.primary },
  invalid: { borderColor: colors.error },
  input: {
    flex: 1,
    minWidth: 0,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    fontFamily: fonts.medium,
    fontSize: 16,
    color: colors.text,
    outlineStyle: 'none' as never, // the box shows focus on web
  },
  toggle: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
}));
