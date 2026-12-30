import { router, useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { DemoNotice } from '@/components/brand/DemoNotice';
import { AdviceCard } from '@/components/emotion/AdviceCard';
import { ConfidenceRing } from '@/components/emotion/ConfidenceRing';
import { DistributionCard } from '@/components/emotion/DistributionCard';
import { EmotionIcon } from '@/components/emotion/EmotionIcon';
import { SessionGate } from '@/components/emotion/SessionGate';
import { TimelineCard } from '@/components/emotion/TimelineCard';
import { TrendPill } from '@/components/emotion/TrendPill';
import { PrimaryButton, SecondaryButton } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { IconButton } from '@/components/ui/IconButton';
import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';
import { TopBar } from '@/components/ui/TopBar';
import { makeStyles, spacing } from '@/theme';
import { emotionMeta } from '@/utils/emotions';

export default function Results() {
  const styles = useStyles();
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <Screen
      header={
        <TopBar
          title="Here's what we noticed"
          onBack={() => router.dismissTo('/home')}
          right={
            <IconButton
              icon="refresh"
              label="Scan again"
              onPress={() => router.replace('/scan')}
            />
          }
        />
      }
    >
      <DemoNotice />
      <SessionGate id={id}>
        {(session) => (
          <Animated.View entering={FadeInDown.duration(450)} style={styles.stack}>
            <Card tone="blue" style={styles.hero}>
              <View style={styles.between}>
                <Text variant="caption" color="onPrimarySoft">
                  Current State
                </Text>
                <TrendPill trend={session.trend} />
              </View>
              <View style={styles.between}>
                <View style={styles.emotion}>
                  <EmotionIcon emotion={session.emotion} size={52} />
                  <Text variant="display" color="onPrimarySoft">
                    {emotionMeta[session.emotion].label}
                  </Text>
                  <Text variant="label" color="onPrimarySoft">
                    {session.emotion === 'unclear' ? 'No clear emotion' : 'Emotion detected'}
                  </Text>
                </View>
                <ConfidenceRing confidence={session.confidence} />
              </View>
              <Text variant="caption" color="onPrimarySoft">
                This is an estimate, and you know yourself best.
              </Text>
            </Card>
            <TimelineCard timeline={session.timeline} />
            <DistributionCard distribution={session.distribution} />
            <AdviceCard title="AI Recommendations" advice={session.advice} />
            <View style={styles.actions}>
              <PrimaryButton
                label="Begin 2-min breathing"
                icon="weather-windy"
                onPress={() => router.push('/breathing')}
              />
              <SecondaryButton
                label="View Session Summary"
                onPress={() =>
                  router.dismissTo({ pathname: '/session/[id]', params: { id: session.id } })
                }
              />
            </View>
          </Animated.View>
        )}
      </SessionGate>
    </Screen>
  );
}

const useStyles = makeStyles(() => ({
  stack: { gap: spacing.xl },
  hero: { gap: spacing.lg },
  between: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  emotion: { flex: 1, gap: 2 },
  actions: { gap: spacing.md },
}));
