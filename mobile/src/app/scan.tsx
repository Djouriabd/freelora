import { CameraView, useCameraPermissions, type CameraType } from 'expo-camera';
import { useKeepAwake } from 'expo-keep-awake';
import { router } from 'expo-router';
import { useCallback, useRef, useState } from 'react';
import { Linking, StyleSheet, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';

import { DemoNotice } from '@/components/brand/DemoNotice';
import { ScanFrame } from '@/components/emotion/ScanFrame';
import { PrimaryButton, SecondaryButton, TextButton } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { IconButton } from '@/components/ui/IconButton';
import { LoadingIndicator } from '@/components/ui/LoadingIndicator';
import { Pill } from '@/components/ui/Pill';
import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';
import { TopBar } from '@/components/ui/TopBar';
import { useFeedback } from '@/contexts/FeedbackContext';
import { useSessions } from '@/contexts/SessionsContext';
import { useEmotionScan } from '@/hooks/useEmotionScan';
import { isDemo, type Session } from '@/services/api';
import { makeStyles, radius, spacing } from '@/theme';

const goHome = () => (router.canGoBack() ? router.back() : router.replace('/home'));

export default function Scan() {
  const [permission, requestPermission] = useCameraPermissions();

  if (permission?.granted) return <Scanner />;
  return (
    <Screen centered header={<TopBar title="Emotion Check-in" onBack={goHome} />}>
      {!permission ? (
        <LoadingIndicator />
      ) : permission.canAskAgain ? (
        <EmptyState
          icon="face-man-shimmer-outline"
          title="Camera access"
          message="Freelora needs your camera for a check-in. Photos are only taken while you scan."
          action={{ label: 'Continue', onPress: () => void requestPermission() }}
        />
      ) : (
        <EmptyState
          icon="face-man-shimmer-outline"
          title="The camera is turned off"
          message="To check in, allow camera access for Freelora in your settings."
          action={{ label: 'Open settings', onPress: () => void Linking.openSettings() }}
        />
      )}
      <TextButton label="Not right now" onPress={goHome} />
    </Screen>
  );
}

function Scanner() {
  useKeepAwake();
  const styles = useStyles();
  const { add } = useSessions();
  const { toast } = useFeedback();
  const camera = useRef<CameraView>(null);
  const [facing, setFacing] = useState<CameraType>('front');
  const [cameraReady, setCameraReady] = useState(false);
  const [cameraError, setCameraError] = useState(false);

  const onFinished = useCallback(
    (session: Session) => {
      add(session);
      router.replace({ pathname: '/results/[id]', params: { id: session.id } });
    },
    [add],
  );
  const onError = useCallback((message: string) => toast(message, 'error'), [toast]);
  const { status, faceMissing, start, stop } = useEmotionScan({ camera, onFinished, onError });
  const idle = status === 'idle';

  return (
    <Screen
      scroll={false}
      header={
        <TopBar
          title="Emotion Check-in"
          onBack={goHome}
          right={
            <IconButton
              icon="camera-flip-outline"
              label="Switch camera"
              disabled={!idle}
              onPress={() => {
                setCameraReady(false);
                setFacing((value) => (value === 'front' ? 'back' : 'front'));
              }}
            />
          }
        />
      }
    >
      <View>
        <Text variant="title" center>
          {idle ? "We're ready whenever you are." : 'Just be as you are.'}
        </Text>
        <Text variant="label" color="textMuted" center>
          Rest your face gently inside the circle. There is no right or wrong expression.
        </Text>
      </View>

      <View style={styles.preview}>
        {cameraError ? (
          <EmptyState
            icon="face-man-shimmer-outline"
            title="We couldn't open the camera"
            message="Close other apps that use the camera, then try again."
          />
        ) : (
          <CameraView
            ref={camera}
            style={StyleSheet.absoluteFill}
            facing={facing}
            mirror={facing === 'front'}
            animateShutter={false}
            onCameraReady={() => setCameraReady(true)}
            onMountError={() => setCameraError(true)}
          />
        )}
        {!cameraError && <ScanFrame scanning={status === 'scanning'} />}
        {!cameraError && (
          <Animated.View key={status} entering={FadeIn.duration(300)} style={styles.status}>
            {idle ? (
              <Pill tone="white" icon="white-balance-sunny" label="Soft light and a centered face help" />
            ) : (
              <View accessibilityLiveRegion="polite" style={styles.analyzing}>
                <LoadingIndicator
                  label={
                    status === 'scanning' && faceMissing
                      ? 'Move gently into the circle'
                      : 'Analyzing...'
                  }
                />
              </View>
            )}
          </Animated.View>
        )}
      </View>

      <View style={styles.center}>
        {isDemo ? (
          <DemoNotice />
        ) : (
          <Pill icon="lock-outline" label="Sent for analysis • Not kept on your phone" />
        )}
      </View>

      <View style={styles.actions}>
        {idle ? (
          <PrimaryButton
            label="Start Scan"
            icon="image-filter-center-focus"
            disabled={!cameraReady || cameraError}
            onPress={() => void start()}
          />
        ) : (
          <SecondaryButton
            label={status === 'finishing' ? 'Finishing up' : 'Stop Scan'}
            icon="stop"
            loading={status === 'finishing'}
            onPress={stop}
          />
        )}
        <TextButton label={idle ? 'Not right now' : 'Cancel'} onPress={goHome} />
      </View>
    </Screen>
  );
}

const useStyles = makeStyles(({ colors, shadow }) => ({
  preview: {
    flex: 1,
    marginHorizontal: spacing.lg,
    borderRadius: radius.lg,
    overflow: 'hidden',
    justifyContent: 'center',
    backgroundColor: colors.slateSoft,
    ...shadow,
  },
  status: {
    position: 'absolute',
    left: spacing.lg,
    right: spacing.lg,
    bottom: spacing.lg,
    alignItems: 'center',
  },
  analyzing: {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: radius.full,
    backgroundColor: colors.card,
  },
  center: { alignItems: 'center' },
  actions: { gap: spacing.xs },
}));
