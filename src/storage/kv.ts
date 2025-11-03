import AsyncStorage from '@react-native-async-storage/async-storage';

export type KVValue = string | number | boolean | object | null;

export const StorageKeys = {
  OnboardingCompleted: 'onboarding_completed',
  AuthToken: 'auth_token',
  UserProfile: 'user_profile',
} as const;

async function safeSetItem(key: string, value: string): Promise<void> {
  try {
    await AsyncStorage.setItem(key, value);
  } catch (e) {
    // No console noise in library; propagate for caller to handle/log
    throw e;
  }
}

async function safeGetItem(key: string): Promise<string | null> {
  try {
    return await AsyncStorage.getItem(key);
  } catch (e) {
    throw e;
  }
}

async function safeRemoveItem(key: string): Promise<void> {
  try {
    await AsyncStorage.removeItem(key);
  } catch (e) {
    throw e;
  }
}

// Primitives
export async function setString(key: string, value: string): Promise<void> {
  return safeSetItem(key, value);
}

export async function getString(key: string): Promise<string | null> {
  return safeGetItem(key);
}

export async function setBoolean(key: string, value: boolean): Promise<void> {
  return safeSetItem(key, value ? '1' : '0');
}

export async function getBoolean(key: string): Promise<boolean | null> {
  const v = await safeGetItem(key);
  if (v === null) return null;
  return v === '1';
}

export async function setNumber(key: string, value: number): Promise<void> {
  return safeSetItem(key, String(value));
}

export async function getNumber(key: string): Promise<number | null> {
  const v = await safeGetItem(key);
  if (v === null) return null;
  const n = Number(v);
  return Number.isNaN(n) ? null : n;
}

// JSON helpers
export async function setJSON<T = unknown>(key: string, value: T): Promise<void> {
  return safeSetItem(key, JSON.stringify(value));
}

export async function getJSON<T = unknown>(key: string): Promise<T | null> {
  const v = await safeGetItem(key);
  if (v === null) return null;
  try {
    return JSON.parse(v) as T;
  } catch {
    return null;
  }
}

export async function remove(key: string): Promise<void> {
  return safeRemoveItem(key);
}

// Convenience wrappers for common keys
export const Onboarding = {
  setCompleted: () => setBoolean(StorageKeys.OnboardingCompleted, true),
  isCompleted: () => getBoolean(StorageKeys.OnboardingCompleted),
  reset: () => remove(StorageKeys.OnboardingCompleted),
};

export const Auth = {
  setToken: (token: string) => setString(StorageKeys.AuthToken, token),
  getToken: () => getString(StorageKeys.AuthToken),
  clearToken: () => remove(StorageKeys.AuthToken),
};

export const Profile = {
  set: <T extends object>(value: T) => setJSON(StorageKeys.UserProfile, value),
  get: <T = unknown>() => getJSON<T>(StorageKeys.UserProfile),
  clear: () => remove(StorageKeys.UserProfile),
};
