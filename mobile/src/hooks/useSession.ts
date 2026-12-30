import { useCallback, useEffect, useState } from 'react';

import { useSessions } from '@/contexts/SessionsContext';
import { api, errorMessage, type Session } from '@/services/api';

/** Uses the loaded history first and asks the backend only when needed. */
export function useSession(id: string) {
  const { sessions } = useSessions();
  const cached = sessions?.find((session) => session.id === id);
  const [result, setResult] = useState<{ id: string; session?: Session; error?: string } | null>(
    null,
  );
  const isCached = cached !== undefined;

  const load = useCallback(async () => {
    try {
      setResult({ id, session: await api.getSession(id) });
    } catch (cause) {
      setResult({ id, error: errorMessage(cause) });
    }
  }, [id]);

  useEffect(() => {
    // State is only set after the request resolves.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (!isCached) void load();
  }, [isCached, load]);

  const current = result?.id === id ? result : null;
  return { session: cached ?? current?.session, error: current?.error, retry: load };
}
