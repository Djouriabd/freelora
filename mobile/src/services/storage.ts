import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

import type { AuthResult } from './api';

const AUTH_KEY = 'freelora.auth';

// The login token goes in the Keychain/Keystore. SecureStore has no web
// version, so the browser preview falls back to AsyncStorage.
const secure =
  Platform.OS === 'web'
    ? {
        get: AsyncStorage.getItem,
        set: AsyncStorage.setItem,
        remove: AsyncStorage.removeItem,
      }
    : {
        get: SecureStore.getItemAsync,
        set: SecureStore.setItemAsync,
        remove: SecureStore.deleteItemAsync,
      };

const parse = <T,>(raw: string | null): T | null => {
  try {
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
};

export const authStorage = {
  load: async () => parse<AuthResult>(await secure.get(AUTH_KEY)),
  save: (auth: AuthResult) => secure.set(AUTH_KEY, JSON.stringify(auth)),
  clear: () => secure.remove(AUTH_KEY),
};

export interface Preferences {
  onboarded: boolean;
  hideRecentSession: boolean;
  voiceCues: boolean;
}

export const defaultPreferences: Preferences = {
  onboarded: false,
  hideRecentSession: false,
  voiceCues: false,
};

const PREFS_KEY = 'freelora.preferences';

export const preferencesStorage = {
  load: async (): Promise<Preferences> => ({
    ...defaultPreferences,
    ...parse<Partial<Preferences>>(await AsyncStorage.getItem(PREFS_KEY)),
  }),
  save: (value: Preferences) => AsyncStorage.setItem(PREFS_KEY, JSON.stringify(value)),
};
