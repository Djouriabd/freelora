import { Redirect } from 'expo-router';
import { useEffect, useState } from 'react';
import { View } from 'react-native';
import Animated, { FadeIn, ZoomIn } from 'react-native-reanimated';

import { Logo, TAGLINE } from '@/components/brand/Logo';
import { LoadingIndicator } from '@/components/ui/LoadingIndicator';
import { Text } from '@/components/ui/Text';
import { useAuth } from '@/contexts/AuthContext';
import { usePreferences } from '@/contexts/PreferencesContext';
import { makeStyles, spacing } from '@/theme';

const SPLASH_MS = 1800;

export default function SplashRoute() {
  const styles = useStyles();
  const { ready, user } = useAuth();
  const { ready: preferencesReady, preferences } = usePreferences();
  const [shownAt] = useState(Date.now);
  const [done, setDone] = useState(false);
  const settled = ready && preferencesReady;

  useEffect(() => {
    if (!settled) return;
    // Always at least a moment, so the route guards are updated before we redirect.
    const wait = Math.max(50, SPLASH_MS - (Date.now() - shownAt));
    const timer = setTimeout(() => setDone(true), wait);
    return () => clearTimeout(timer);
  }, [settled, shownAt]);

  if (done) {
    if (user) return <Redirect href="/home" />;
    return <Redirect href={preferences.onboarded ? '/login' : '/onboarding'} />;
  }

  return (
    <View style={styles.root}>
      <Animated.View entering={ZoomIn.duration(700)}>
        <Logo size={112} />
      </Animated.View>
      <Animated.View entering={FadeIn.delay(350).duration(600)} style={styles.text}>
        <Text variant="display">Freelora</Text>
        <Text color="textMuted">{TAGLINE}</Text>
      </Animated.View>
      <LoadingIndicator />
    </View>
  );
}

const useStyles = makeStyles(({ colors }) => ({
  root: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xxl,
    backgroundColor: colors.background,
  },
  text: { alignItems: 'center' },
}));
