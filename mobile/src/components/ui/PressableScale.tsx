import * as Haptics from 'expo-haptics';
import type { PropsWithChildren } from 'react';
import { Platform, Pressable, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface Props extends Omit<PressableProps, 'style' | 'children'> {
  style?: StyleProp<ViewStyle>;
  haptic?: boolean;
}

/** Base for everything tappable: shrinks slightly while pressed. */
export function PressableScale({
  style,
  haptic = false,
  onPress,
  children,
  ...rest
}: PropsWithChildren<Props>) {
  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.get() }] }));

  return (
    <AnimatedPressable
      accessibilityRole="button"
      {...rest}
      onPressIn={() => scale.set(withTiming(0.97, { duration: 110 }))}
      onPressOut={() => scale.set(withTiming(1, { duration: 180 }))}
      onPress={(event) => {
        if (haptic && Platform.OS !== 'web') {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
        }
        onPress?.(event);
      }}
      style={[style, animatedStyle]}
    >
      {children}
    </AnimatedPressable>
  );
}
