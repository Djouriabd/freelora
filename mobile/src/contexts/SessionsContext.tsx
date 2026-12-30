import {
  createContext,
  use,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PropsWithChildren,
} from 'react';

import { api, errorMessage, type Session } from '@/services/api';

interface SessionsValue {
  /** null until the first load finishes. Newest first. */
  sessions: Session[] | null;
  error: string | null;
  refresh(): Promise<void>;
  add(session: Session): void;
  clear(): Promise<void>;
}

const SessionsContext = createContext<SessionsValue | null>(null);

const newestFirst = (list: Session[]) =>
  [...list].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());

/** Clears itself when userId changes, so one person's sessions never show for another. */
export function SessionsProvider({
  userId,
  children,
}: PropsWithChildren<{ userId: string | null }>) {
  const [sessions, setSessions] = useState<Session[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [owner, setOwner] = useState(userId);
  const currentUser = useRef(userId);

  if (owner !== userId) {
    setOwner(userId);
    setSessions(null);
    setError(null);
  }

  const refresh = useCallback(async () => {
    const requestedBy = currentUser.current;
    try {
      const list = await api.listSessions();
      if (requestedBy !== currentUser.current) return;
      setSessions(newestFirst(list));
      setError(null);
    } catch (cause) {
      if (requestedBy !== currentUser.current) return;
      setError(errorMessage(cause));
    }
  }, []);

  useEffect(() => {
    currentUser.current = userId;
    // State is only set after the request resolves.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (userId !== null) void refresh();
  }, [userId, refresh]);

  const add = useCallback((session: Session) => {
    setSessions((current) =>
      newestFirst([session, ...(current ?? []).filter(({ id }) => id !== session.id)]),
    );
  }, []);

  const clear = useCallback(async () => {
    await api.deleteHistory();
    setSessions([]);
  }, []);

  const value = useMemo(
    () => ({ sessions, error, refresh, add, clear }),
    [sessions, error, refresh, add, clear],
  );
  return <SessionsContext value={value}>{children}</SessionsContext>;
}

export function useSessions() {
  const value = use(SessionsContext);
  if (!value) throw new Error('useSessions must be used inside SessionsProvider');
  return value;
}
