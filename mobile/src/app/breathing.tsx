import { useKeepAwake } from 'expo-keep-awake';
import { router } from 'expo-router';
import * as Speech from 'expo-speech';
import { useEffect, useRef, useState } from 'react';
import { AppState, View } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { PrimaryButton, TextButton } from '@/components/ui/Button';
import { IconButton } from '@/components/ui/IconButton';
import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';
import { usePreferences } from '@/contexts/PreferencesContext';
import { makeStyles, radius, spacing } from '@/theme';
import { formatClock } from '@/utils/format';

const TOTAL_MS = 120_000;
const PHASE_MS = 4000;
const SMALL = 0.7;
const PHASES = [
  { label: 'Breathe in', hint: 'Let your shoulders soften as the circle gently expands.', scale: 1 },
  { label: 'Hold', hint: 'Rest here for a moment. Nothing to do.', scale: 1 },
  { label: 'Breathe out', hint: 'Let the air go slowly as the circle settles.', scale: SMALL },
];

const close = () => (router.canGoBack() ? router.back() : router.replace('/home'));

export default function Breathing() {
  useKeepAwake();
  const styles = useStyles();
  const { preferences, update } = usePreferences();
  const { voiceCues } = preferences;
  const [elapsed, setElapsed] = useState(0);
  const [paused, setPaused] = useState(false);
  const elapsedRef = useRef(0);
  const scale = useSharedValue(SMALL);

  const done = elapsed >= TOTAL_MS;
  const running = !paused && !done;
  const step = Math.floor(elapsed / PHASE_MS);
  const phase = PHASES[step % PHASES.length];

  useEffect(() => {
    if (!running) return;
    const base = elapsedRef.current;
    const startedAt = Date.now();
    const timer = setInterval(() => {
      elapsedRef.current = Math.min(TOTAL_MS, base + Date.now() - startedAt);
      setElapsed(elapsedRef.current);
    }, 200);
    return () => clearInterval(timer);
  }, [running]);

  useEffect(() => {
    if (!running) {
      cancelAnimation(scale);
      return;
    }
    const remaining = PHASE_MS - (elapsedRef.current % PHASE_MS);
    scale.set(
      withTiming(phase.scale, { duration: remaining, easing: Easing.inOut(Easing.sin) }),
    );
  }, [step, running, phase.scale, scale]);

  useEffect(() => {
    if (running && voiceCues) Speech.speak(phase.label, { language: 'en', rate: 0.8 });
    return () => {
      Speech.stop();
    };
  }, [step, running, voiceCues, phase.label]);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'background') setPaused(true);
    });
    return () => subscription.remove();
  }, []);

  const circleStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.get() }] }));
  const secondsLeft = Math.ceil((TOTAL_MS - elapsed) / 1000);
  const phaseSeconds = Math.ceil((PHASE_MS - (elapsed % PHASE_MS)) / 1000);

  return (
    <Screen
      scroll={false}
      header={
        <View style={styles.header}>
          <IconButton icon="close" label="Close breathing exercise" onPress={close} />
          <Text variant="label" color="textMuted" tabular>
            {formatClock(secondsLeft)} left
          </Text>
          <IconButton
            icon={voiceCues ? 'volume-high' : 'volume-off'}
            label={voiceCues ? 'Turn voice cues off' : 'Turn voice cues on'}
            onPress={() => update({ voiceCues: !voiceCues })}
          />
        </View>
      }
    >
      <View style={styles.title}>
        <Text variant="display" center>
          {done ? 'Nicely done' : 'Calm Breathing'}
        </Text>
        <Text variant="caption" color="textMuted" center>
          {done ? 'You gave yourself two quiet minutes.' : '4s inhale • 4s hold • 4s exhale'}
        </Text>
      </View>

      <View style={styles.stage}>
        <View style={styles.halo} />
        <Animated.View style={[styles.circle, circleStyle]} />
        <View style={styles.cue}>
          <Text
            variant="title"
            color="onSageSoft"
            accessibilityRole="text"
            accessibilityLiveRegion="polite"
          >
            {done ? 'All done' : paused ? 'Paused' : phase.label}
          </Text>
          {!done && (
            <Text variant="label" color="onSageSoft" tabular>
              {phaseSeconds} sec
            </Text>
          )}
        </View>
      </View>

      <Text color="textMuted" center style={styles.hint}>
        {done
          ? 'Take this calm with you, at your own pace.'
          : paused
            ? "Take your time. Continue when you're ready."
            : phase.hint}
      </Text>

      <View style={styles.actions}>
        {done ? (
          <PrimaryButton label="Done" icon="check" onPress={close} />
        ) : (
          <>
            <PrimaryButton
              label={paused ? 'Resume' : 'Pause'}
              icon={paused ? 'play' : 'pause'}
              onPress={() => setPaused((value) => !value)}
            />
            <TextButton label="Finish session" onPress={close} />
          </>
        )}
      </View>
    </Screen>
  );
}

const SIZE = 256;

const useStyles = makeStyles(({ colors }) => ({
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { marginTop: spacing.xl },
  stage: { flex: 1, minHeight: SIZE, alignItems: 'center', justifyContent: 'center' },
  halo: {
    position: 'absolute',
    width: SIZE,
    height: SIZE,
    borderRadius: radius.full,
    backgroundColor: colors.sageSoft,
  },
  circle: {
    position: 'absolute',
    width: SIZE - 24,
    height: SIZE - 24,
    borderRadius: radius.full,
    backgroundColor: colors.sage,
  },
  cue: { alignItems: 'center' },
  hint: { minHeight: 48, paddingHorizontal: spacing.xxl },
  actions: { gap: spacing.xs },
}));
