import type { ReactNode } from 'react';

import { EmptyState } from '@/components/ui/EmptyState';
import { LoadingIndicator } from '@/components/ui/LoadingIndicator';
import { useSession } from '@/hooks/useSession';
import type { Session } from '@/services/api';

/** Loads one session and handles the loading and error states. */
export function SessionGate({
  id,
  children,
}: {
  id: string;
  children(session: Session): ReactNode;
}) {
  const { session, error, retry } = useSession(id);
  if (session) return children(session);
  if (error) {
    return (
      <EmptyState
        icon="wifi-off"
        title="We couldn't open this session"
        message={error}
        action={{ label: 'Try again', onPress: () => void retry() }}
      />
    );
  }
  return <LoadingIndicator label="Opening your session" />;
}
