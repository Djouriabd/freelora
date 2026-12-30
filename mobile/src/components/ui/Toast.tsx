import { useEffect } from 'react';
import { AccessibilityInfo } from 'react-native';
import Animated, { FadeInUp, FadeOutUp } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { makeStyles, radius, spacing } from '@/theme';

import { Icon } from './Icon';
import { Text } from './Text';

export type ToastTone = 'success' | 'error';

interface Props {
  message: string;
  tone: ToastTone;
  onHide(): void;
}

/** Show with useFeedback().toast(). */
export function Toast({ message, tone, onHide }: Props) {
  const styles = useStyles();
  const { top } = useSafeAreaInsets();
  const color = tone === 'error' ? 'error' : 'onSageSoft';

  useEffect(() => {
    AccessibilityInfo.announceForAccessibility(message);
    const timer = setTimeout(onHide, 4000);
    return () => clearTimeout(timer);
  }, [message, onHide]);

  return (
    <Animated.View
      entering={FadeInUp.duration(250)}
      exiting={FadeOutUp.duration(200)}
      pointerEvents="none"
      style={[styles.toast, styles[tone], { top: top + spacing.md }]}
    >
      <Icon
        name={tone === 'error' ? 'alert-circle-outline' : 'check-circle-outline'}
        color={color}
      />
      <Text variant="label" color={color} style={styles.text}>
        {message}
      </Text>
    </Animated.View>
  );
}

const useStyles = makeStyles(({ colors, shadow }) => ({
  toast: {
    position: 'absolute',
    left: spacing.xl,
    right: spacing.xl,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.lg,
    borderRadius: radius.md,
    ...shadow,
  },
  success: { backgroundColor: colors.sageSoft },
  error: { backgroundColor: colors.errorSoft },
  text: { flex: 1 },
}));
