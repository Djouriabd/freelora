import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { makeStyles, spacing } from '@/theme';

import { Text } from './Text';

function Dot({ delay }: { delay: number }) {
  const styles = useStyles();
  const progress = useSharedValue(0);
  useEffect(() => {
    progress.set(
      withDelay(
        delay,
        withRepeat(withTiming(1, { duration: 750, easing: Easing.inOut(Easing.sin) }), -1, true),
      ),
    );
  }, [delay, progress]);
  const animatedStyle = useAnimatedStyle(() => ({
    opacity: 0.35 + progress.get() * 0.65,
    transform: [{ scale: 0.75 + progress.get() * 0.35 }],
  }));
  return <Animated.View style={[styles.dot, animatedStyle]} />;
}

/** Three softly breathing dots. */
export function LoadingIndicator({ label }: { label?: string }) {
  const styles = useStyles();
  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={label ?? 'Loading'}
      style={styles.row}
    >
      <View style={styles.dots}>
        <Dot delay={0} />
        <Dot delay={220} />
        <Dot delay={440} />
      </View>
      {label && <Text variant="label">{label}</Text>}
    </View>
  );
}

const useStyles = makeStyles(({ colors }) => ({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.md },
  dots: { flexDirection: 'row', gap: 6 },
  dot: { width: 9, height: 9, borderRadius: 5, backgroundColor: colors.primary },
}));
