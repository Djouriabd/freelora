import { Manrope_400Regular } from '@expo-google-fonts/manrope/400Regular';
import { Manrope_500Medium } from '@expo-google-fonts/manrope/500Medium';
import { Manrope_600SemiBold } from '@expo-google-fonts/manrope/600SemiBold';
import { Manrope_700Bold } from '@expo-google-fonts/manrope/700Bold';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { ReducedMotionConfig, ReduceMotion } from 'react-native-reanimated';

import { AuthProvider, useAuth } from '@/contexts/AuthContext';
import { FeedbackProvider } from '@/contexts/FeedbackContext';
import { PreferencesProvider, usePreferences } from '@/contexts/PreferencesContext';
import { SessionsProvider } from '@/contexts/SessionsContext';
import { ThemeProvider, useTheme } from '@/theme';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    Manrope_400Regular,
    Manrope_500Medium,
    Manrope_600SemiBold,
    Manrope_700Bold,
  });
  const fontsReady = loaded || error !== null;

  useEffect(() => {
    if (fontsReady) SplashScreen.hide();
  }, [fontsReady]);

  if (!fontsReady) return null;
  return (
    <ThemeProvider>
      <ReducedMotionConfig mode={ReduceMotion.System} />
      <PreferencesProvider>
        <AuthProvider>
          <FeedbackProvider>
            <Navigation />
          </FeedbackProvider>
        </AuthProvider>
      </PreferencesProvider>
    </ThemeProvider>
  );
}

function Navigation() {
  const { colors, scheme } = useTheme();
  const { ready, user } = useAuth();
  const { ready: preferencesReady } = usePreferences();
  const signedIn = user !== null;
  const settled = ready && preferencesReady;

  return (
    <SessionsProvider userId={user?.id ?? null}>
      <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerShown: false,
          animation: 'fade_from_bottom',
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        {/* The splash picks the first screen. After that, the guards move people on login/logout. */}
        <Stack.Screen name="index" options={{ animation: 'fade' }} />
        <Stack.Protected guard={settled && !signedIn} redirectTo={signedIn ? '(tabs)' : 'index'}>
          <Stack.Screen name="onboarding" options={{ animation: 'fade' }} />
          <Stack.Screen name="(auth)/login" options={{ animation: 'fade' }} />
          <Stack.Screen name="(auth)/register" />
          <Stack.Screen name="(auth)/forgot-password" />
        </Stack.Protected>
        <Stack.Protected guard={signedIn} redirectTo={settled ? '(auth)/login' : 'index'}>
          <Stack.Screen name="(tabs)" options={{ animation: 'fade' }} />
          <Stack.Screen name="scan" />
          <Stack.Screen name="results/[id]" options={{ animation: 'fade' }} />
          <Stack.Screen name="breathing" />
        </Stack.Protected>
      </Stack>
    </SessionsProvider>
  );
}
