export type GoogleAuthPayload = {
  idToken: string;
  email?: string | null;
  name?: string | null;
  photo?: string | null;
};

export type BackendSession = {
  token: string; // your app's session/JWT
  user?: {
    id: string;
    email?: string;
    name?: string;
    photo?: string;
  };
};

export async function sendGoogleAuthToBackend(
  endpoint: string,
  payload: GoogleAuthPayload,
  extraHeaders?: Record<string, string>
): Promise<BackendSession> {
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(extraHeaders || {}),
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Backend auth failed (${res.status}): ${text}`);
  }

  return (await res.json()) as BackendSession;
}
