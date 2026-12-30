import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedProps,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';

import { Text } from '@/components/ui/Text';
import { makeStyles, radius, spacing, useTheme } from '@/theme';
import { formatPercent } from '@/utils/format';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const SIZE = 72;
const STROKE = 7;
const R = (SIZE - STROKE) / 2;
const LENGTH = 2 * Math.PI * R;

/** Circular progress showing how sure the analysis is. */
export function ConfidenceRing({ confidence }: { confidence: number }) {
  const styles = useStyles();
  const { colors } = useTheme();
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.set(withTiming(confidence, { duration: 900, easing: Easing.out(Easing.cubic) }));
  }, [confidence, progress]);
  const animatedProps = useAnimatedProps(() => ({
    strokeDashoffset: LENGTH * (1 - progress.get()),
  }));

  return (
    <View
      accessible
      accessibilityLabel={`Confidence ${formatPercent(confidence)}`}
      style={styles.box}
    >
      <Text variant="caption" color="textMuted">
        Confidence
      </Text>
      <View style={styles.ring}>
        <Svg width={SIZE} height={SIZE} style={styles.svg}>
          <Circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={R}
            stroke={colors.track}
            strokeWidth={STROKE}
            fill="none"
          />
          <AnimatedCircle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={R}
            stroke={colors.primary}
            strokeWidth={STROKE}
            strokeLinecap="round"
            strokeDasharray={LENGTH}
            animatedProps={animatedProps}
            fill="none"
          />
        </Svg>
        <Text variant="heading" tabular maxFontSizeMultiplier={1.1}>
          {formatPercent(confidence)}
        </Text>
      </View>
    </View>
  );
}

const useStyles = makeStyles(({ colors }) => ({
  box: {
    alignItems: 'center',
    gap: spacing.xs,
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.card,
  },
  ring: { width: SIZE, height: SIZE, alignItems: 'center', justifyContent: 'center' },
  svg: { position: 'absolute', transform: [{ rotate: '-90deg' }] },
}));
