// import AsyncStorage from '@react-native-async-storage/async-storage';

// async function safeSetItem(key, value) {
//   try {
//     await AsyncStorage.setItem(key, value);
//   } catch (e) {
//     throw e;
//   }
// }

// async function safeGetItem(key) {
//   try {
//     return await AsyncStorage.getItem(key);
//   } catch (e) {
//     throw e;
//   }
// }

// async function safeRemoveItem(key) {
//   try {
//     await AsyncStorage.removeItem(key);
//   } catch (e) {
//     throw e;
//   }
// }

// export const StorageKeys = {
//   OnboardingCompleted: 'onboarding_completed',
//   AuthToken: 'auth_token',
//   UserProfile: 'user_profile',
// };

// // Primitives
// export async function setString(key, value) {
//   return safeSetItem(key, value);
// }

// export async function getString(key) {
//   return safeGetItem(key);
// }

// export async function setBoolean(key, value) {
//   return safeSetItem(key, value ? '1' : '0');
// }

// export async function getBoolean(key) {
//   const v = await safeGetItem(key);
//   if (v === null) return null;
//   return v === '1';
// }

// export async function setNumber(key, value) {
//   return safeSetItem(key, String(value));
// }

// export async function getNumber(key) {
//   const v = await safeGetItem(key);
//   if (v === null) return null;
//   const n = Number(v);
//   return Number.isNaN(n) ? null : n;
// }

// // JSON helpers
// export async function setJSON(key, value) {
//   return safeSetItem(key, JSON.stringify(value));
// }

// export async function getJSON(key) {
//   const v = await safeGetItem(key);
//   if (v === null) return null;
//   try {
//     return JSON.parse(v);
//   } catch {
//     return null;
//   }
// }

// export async function remove(key) {
//   return safeRemoveItem(key);
// }

// // Convenience wrappers for common keys
// export const Onboarding = {
//   setCompleted: () => setBoolean(StorageKeys.OnboardingCompleted, true),
//   isCompleted: () => getBoolean(StorageKeys.OnboardingCompleted),
//   reset: () => remove(StorageKeys.OnboardingCompleted),
// };

// export const Auth = {
//   setToken: (token) => setString(StorageKeys.AuthToken, token),
//   getToken: () => getString(StorageKeys.AuthToken),
//   clearToken: () => remove(StorageKeys.AuthToken),
// };

// export const Profile = {
//   set: (value) => setJSON(StorageKeys.UserProfile, value),
//   get: () => getJSON(StorageKeys.UserProfile),
//   clear: () => remove(StorageKeys.UserProfile),
// };
