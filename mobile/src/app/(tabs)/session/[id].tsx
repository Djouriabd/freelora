import { router, useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';

import { DemoNotice } from '@/components/brand/DemoNotice';
import { AdviceCard } from '@/components/emotion/AdviceCard';
import { DistributionCard } from '@/components/emotion/DistributionCard';
import { SessionGate } from '@/components/emotion/SessionGate';
import { TimelineCard } from '@/components/emotion/TimelineCard';
import { Card } from '@/components/ui/Card';
import { Icon } from '@/components/ui/Icon';
import { Pill } from '@/components/ui/Pill';
import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';
import { TopBar } from '@/components/ui/TopBar';
import { makeStyles, radius, spacing } from '@/theme';
import { emotionMeta, trendMeta } from '@/utils/emotions';
import { formatPercent, formatSessionDate } from '@/utils/format';

export default function SessionSummary() {
  const styles = useStyles();
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <Screen
      key={id}
      inTabs
      header={
        <TopBar
          title="Session Summary"
          onBack={() => (router.canGoBack() ? router.back() : router.navigate('/history'))}
          right={<Pill label="Completed" />}
        />
      }
    >
      <DemoNotice />
      <SessionGate id={id}>
        {(session) => {
          const trend = trendMeta[session.trend];
          return (
            <>
              <Card tone="blue" style={styles.summary}>
                <View style={styles.between}>
                  <Text variant="caption" color="onPrimarySoft">
                    {formatSessionDate(session.createdAt)}
                  </Text>
                  <Text variant="caption" color="onPrimarySoft" tabular>
                    Duration: {session.durationSeconds} s
                  </Text>
                </View>
                <View style={styles.tiles}>
                  <View accessible style={styles.tile}>
                    <Text variant="caption" color="textMuted">
                      Final State
                    </Text>
                    <Text variant="title" accessibilityRole="text">
                      {emotionMeta[session.emotion].label}
                    </Text>
                    <Text variant="caption" color="textMuted">
                      {formatPercent(session.confidence)} confidence
                    </Text>
                  </View>
                  <View accessible style={styles.tile}>
                    <Text variant="caption" color="textMuted">
                      Trend
                    </Text>
                    <View style={styles.trend}>
                      <Icon name={trend.icon} color="onSageSoft" />
                      <Text variant="title" accessibilityRole="text">
                        {trend.label}
                      </Text>
                    </View>
                    <Text variant="caption" color="textMuted">
                      Over {session.durationSeconds} s
                    </Text>
                  </View>
                </View>
              </Card>
              <TimelineCard timeline={session.timeline} />
              <DistributionCard distribution={session.distribution} />
              <AdviceCard title="Recommendations" advice={session.advice} />
            </>
          );
        }}
      </SessionGate>
    </Screen>
  );
}

const useStyles = makeStyles(({ colors }) => ({
  summary: { gap: spacing.md },
  between: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: spacing.xs },
  tiles: { flexDirection: 'row', gap: spacing.md },
  tile: {
    flex: 1,
    padding: spacing.lg,
    borderRadius: radius.md,
    backgroundColor: colors.card,
    gap: 2,
  },
  trend: { flexDirection: 'row', alignItems: 'center', gap: 6 },
}));
