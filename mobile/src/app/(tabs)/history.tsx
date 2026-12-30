import { router } from 'expo-router';
import { useState } from 'react';

import { DemoNotice } from '@/components/brand/DemoNotice';
import { SessionCard } from '@/components/emotion/SessionCard';
import { EmptyState } from '@/components/ui/EmptyState';
import { LoadingIndicator } from '@/components/ui/LoadingIndicator';
import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';
import { TopBar } from '@/components/ui/TopBar';
import { useSessions } from '@/contexts/SessionsContext';

export default function History() {
  const { sessions, error, refresh } = useSessions();
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = async () => {
    setRefreshing(true);
    await refresh();
    setRefreshing(false);
  };

  return (
    <Screen
      inTabs
      header={<TopBar title="Your sessions" />}
      onRefresh={() => void onRefresh()}
      refreshing={refreshing}
    >
      <DemoNotice />
      {sessions !== null && error && (
        <Text variant="label" color="error" center>
          {error}
        </Text>
      )}
      {sessions === null ? (
        error && !refreshing ? (
          <EmptyState
            icon="wifi-off"
            title="We couldn't load your sessions"
            message={error}
            action={{ label: 'Try again', onPress: () => void onRefresh() }}
          />
        ) : (
          <LoadingIndicator label="Loading your sessions" />
        )
      ) : sessions.length === 0 ? (
        <EmptyState
          icon="sprout-outline"
          title="Nothing here yet"
          message="After your first check-in, you can look back at it here."
          action={{ label: 'Start a check-in', onPress: () => router.push('/scan') }}
        />
      ) : (
        sessions.map((session) => (
          <SessionCard
            key={session.id}
            session={session}
            onPress={() =>
              router.navigate({ pathname: '/session/[id]', params: { id: session.id } })
            }
          />
        ))
      )}
    </Screen>
  );
}
