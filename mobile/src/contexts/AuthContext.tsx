import {
  createContext,
  use,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren,
} from 'react';

import { api, isDemo, setUnauthorizedHandler, type AuthResult, type User } from '@/services/api';
import { authStorage } from '@/services/storage';

interface AuthValue {
  ready: boolean;
  user: User | null;
  login(email: string, password: string): Promise<void>;
  register(name: string, email: string, password: string): Promise<void>;
  logout(): Promise<void>;
  deleteAccount(): Promise<void>;
}

const AuthContext = createContext<AuthValue | null>(null);

export function AuthProvider({ children }: PropsWithChildren) {
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  const signIn = useCallback(async (auth: AuthResult) => {
    await authStorage.save(auth);
    api.setToken(auth.token);
    setUser(auth.user);
  }, []);

  const logout = useCallback(async () => {
    api.setToken(null);
    setUser(null);
    await authStorage.clear();
  }, []);

  useEffect(() => {
    setUnauthorizedHandler(() => void logout());

    const restore = async () => {
      const saved = await authStorage.load().catch(() => null);
      // A demo login must not carry over once a real backend is configured.
      const usable = saved && (saved.token === 'demo') === isDemo ? saved : null;
      if (usable) {
        api.setToken(usable.token);
        setUser(usable.user);
      }
      setReady(true);
      if (!usable) return;
      // Refresh in the background so opening the app offline still works.
      const fresh = await api.me().catch(() => null);
      if (fresh) setUser((current) => (current?.id === fresh.id ? fresh : current));
    };
    void restore();
  }, [logout]);

  const value = useMemo<AuthValue>(
    () => ({
      ready,
      user,
      login: async (email, password) => signIn(await api.login(email, password)),
      register: async (name, email, password) => signIn(await api.register(name, email, password)),
      logout,
      deleteAccount: async () => {
        await api.deleteAccount();
        await logout();
      },
    }),
    [ready, user, signIn, logout],
  );

  return <AuthContext value={value}>{children}</AuthContext>;
}

export function useAuth() {
  const value = use(AuthContext);
  if (!value) throw new Error('useAuth must be used inside AuthProvider');
  return value;
}
