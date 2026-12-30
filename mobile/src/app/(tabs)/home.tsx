import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { DemoNotice } from '@/components/brand/DemoNotice';
import { Logo, TAGLINE } from '@/components/brand/Logo';
import { SessionCard } from '@/components/emotion/SessionCard';
import { AppModal } from '@/components/ui/AppModal';
import { PrimaryButton } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { Icon } from '@/components/ui/Icon';
import { IconButton } from '@/components/ui/IconButton';
import { LoadingIndicator } from '@/components/ui/LoadingIndicator';
import { Pill } from '@/components/ui/Pill';
import { Screen } from '@/components/ui/Screen';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Text } from '@/components/ui/Text';
import { useAuth } from '@/contexts/AuthContext';
import { usePreferences } from '@/contexts/PreferencesContext';
import { useSessions } from '@/contexts/SessionsContext';
import { makeStyles, radius, spacing } from '@/theme';
import { formatToday, partOfDay } from '@/utils/format';
import { quoteOfTheDay } from '@/utils/quotes';

export default function Home() {
  const styles = useStyles();
  const { user } = useAuth();
  const { preferences } = usePreferences();
  const [showNotifications, setShowNotifications] = useState(false);
  const now = new Date();
  const firstName = user?.name.split(' ')[0];

  return (
    <Screen
      inTabs
      header={
        <View style={styles.row}>
          <Logo />
          <View style={styles.fill}>
            <Text variant="heading">Freelora</Text>
            <Text variant="caption">{TAGLINE}</Text>
          </View>
          <IconButton
            icon="bell-outline"
            label="Notifications"
            onPress={() => setShowNotifications(true)}
          />
        </View>
      }
    >
      <DemoNotice />
      <View>
        <Text variant="caption" color="textMuted">
          {formatToday(now)}
        </Text>
        <Text variant="display">
          Good {partOfDay(now)}
          {firstName ? `, ${firstName}` : ''}
        </Text>
        <Text color="textMuted">{"We're ready whenever you are."}</Text>
      </View>

      <Card tone="blue" style={styles.gapLg}>
        <View style={styles.row}>
          <View style={styles.fill}>
            <Text variant="title" color="onPrimarySoft">
              Check in with yourself
            </Text>
            <Text color="onPrimarySoft">
              A gentle facial emotion check-in with calm, supportive guidance.
            </Text>
          </View>
          <View style={styles.smile}>
            <Icon name="emoticon-happy-outline" size={26} color="link" />
          </View>
        </View>
        <PrimaryButton
          label="Start Emotion Scan"
          icon="face-man-shimmer-outline"
          onPress={() => router.push('/scan')}
        />
        <Text variant="caption" color="onPrimarySoft" center>
          Emotional guidance, not a diagnosis.
        </Text>
      </Card>

      {!preferences.hideRecentSession && <RecentSession />}

      <Card tone="sage" style={styles.gapMd}>
        <View style={styles.row}>
          <View style={styles.fill}>
            <SectionHeader title={"Today's Encouragement"} icon="spa-outline" color="onSageSoft" />
          </View>
          <Pill label="Daily" tone="white" />
        </View>
        <Text variant="heading" color="onSageSoft" accessibilityRole="text">
          “{quoteOfTheDay(now)}”
        </Text>
      </Card>

      <AppModal visible={showNotifications} onClose={() => setShowNotifications(false)}>
        <EmptyState
          icon="bell-outline"
          title="All quiet here"
          message="You have no notifications."
          action={{ label: 'Close', onPress: () => setShowNotifications(false) }}
        />
      </AppModal>
    </Screen>
  );
}

function RecentSession() {
  const styles = useStyles();
  const { sessions, error } = useSessions();
  const latest = sessions?.[0];
  const open = () => {
    if (latest) router.navigate({ pathname: '/session/[id]', params: { id: latest.id } });
  };

  return (
    <View style={styles.gapMd}>
      <SectionHeader
        title="Recent Session"
        action={latest && { label: 'View summary', onPress: open }}
      />
      {latest ? (
        <SessionCard session={latest} onPress={open} />
      ) : (
        <Card>
          {sessions === null && !error ? (
            <LoadingIndicator />
          ) : (
            <Text color="textMuted" center>
              {error && sessions === null
                ? error
                : 'Your first check-in will show up here. No rush.'}
            </Text>
          )}
        </Card>
      )}
    </View>
  );
}

const useStyles = makeStyles(({ colors }) => ({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  fill: { flex: 1 },
  gapMd: { gap: spacing.md },
  gapLg: { gap: spacing.lg },
  smile: {
    width: 48,
    height: 48,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.card,
  },
}));
