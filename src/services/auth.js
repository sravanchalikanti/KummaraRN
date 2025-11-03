import api from './api.js';

// Same shape as TS types but in JS
// GoogleAuthPayload: { idToken: string, email?: string, name?: string, photo?: string }
// BackendSession: { token: string, user?: { id: string, email?: string, name?: string, photo?: string } }

export async function sendGoogleAuthToBackend(endpoint, payload, extraHeaders = {}) {
  const res = await api.post(
    endpoint,
    payload,
    {
      headers: {
        'Content-Type': 'application/json',
        ...extraHeaders,
      },
    }
  );
  return res.data;
}
