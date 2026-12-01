import { env } from '@/config/env';

const TIMEOUT_MS = 30_000;

// POSTs to our server with the Clerk session token.
// Throws on a missing token, no network, a slow server, or an error status.
export async function postToApi(path: string, token: string | null, body?: unknown) {
  if (!token) throw new Error('no session token');

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(`${env.apiUrl}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: controller.signal,
    });
    if (!res.ok) throw new Error(`request failed: ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}
