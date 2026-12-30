import {
  createContext,
  use,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren,
} from 'react';

import { defaultPreferences, preferencesStorage, type Preferences } from '@/services/storage';

interface PreferencesValue {
  ready: boolean;
  preferences: Preferences;
  update(changes: Partial<Preferences>): void;
}

const PreferencesContext = createContext<PreferencesValue | null>(null);

export function PreferencesProvider({ children }: PropsWithChildren) {
  const [ready, setReady] = useState(false);
  const [preferences, setPreferences] = useState(defaultPreferences);

  useEffect(() => {
    preferencesStorage
      .load()
      .then(setPreferences)
      .catch(() => {})
      .finally(() => setReady(true));
  }, []);

  const update = useCallback(
    (changes: Partial<Preferences>) => {
      const next = { ...preferences, ...changes };
      setPreferences(next);
      preferencesStorage.save(next).catch(() => {});
    },
    [preferences],
  );

  const value = useMemo(() => ({ ready, preferences, update }), [ready, preferences, update]);
  return <PreferencesContext value={value}>{children}</PreferencesContext>;
}

export function usePreferences() {
  const value = use(PreferencesContext);
  if (!value) throw new Error('usePreferences must be used inside PreferencesProvider');
  return value;
}
