import { useEffect } from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import Animated, {
  Easing,
  useAnimatedProps,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Rect } from 'react-native-svg';

import { SCAN_SECONDS } from '@/hooks/useEmotionScan';
import { useTheme } from '@/theme';

const AnimatedRect = Animated.createAnimatedComponent(Rect);
const STROKE = 3;

/** Face guide: dashed at rest, slowly drawing itself while scanning. */
export function ScanFrame({ scanning }: { scanning: boolean }) {
  const { colors } = useTheme();
  const { height } = useWindowDimensions();
  const h = Math.min(260, height * 0.32);
  const w = h * 0.81;
  const r = (w - STROKE) / 2;
  // Two half circles plus two straight sides.
  const length = 2 * Math.PI * r + 2 * (h - STROKE - 2 * r);

  const progress = useSharedValue(0);
  useEffect(() => {
    progress.set(
      scanning
        ? withTiming(1, { duration: SCAN_SECONDS * 1000, easing: Easing.linear })
        : withTiming(0, { duration: 300 }),
    );
  }, [scanning, progress]);
  const animatedProps = useAnimatedProps(() => ({
    strokeDashoffset: length * (1 - progress.get()),
  }));

  const shape = {
    x: STROKE / 2,
    y: STROKE / 2,
    width: w - STROKE,
    height: h - STROKE,
    rx: r,
    ry: r,
    fill: 'none',
  } as const;

  return (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.center]}>
      <Svg width={w} height={h}>
        <Rect
          {...shape}
          stroke="#FFFFFF"
          strokeOpacity={scanning ? 0.5 : 1}
          strokeWidth={2}
          strokeDasharray={scanning ? undefined : '7 5'}
        />
        {scanning && (
          <AnimatedRect
            {...shape}
            stroke={colors.sage}
            strokeWidth={STROKE + 1}
            strokeLinecap="round"
            strokeDasharray={length}
            animatedProps={animatedProps}
          />
        )}
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({ center: { alignItems: 'center', justifyContent: 'center' } });
