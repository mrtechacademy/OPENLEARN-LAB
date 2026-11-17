const storageKey = 'olab-chess-room';

export function getRoomSession() {
  try {
    const session = JSON.parse(sessionStorage.getItem(storageKey) || 'null');
    if (/^[A-F0-9]{12}$/.test(session?.code) && /^[a-f0-9]{64}$/.test(session?.key)) return session;
  } catch {}
  return null;
}

export function saveRoomSession(session) {
  try {
    if (session) sessionStorage.setItem(storageKey, JSON.stringify(session));
    else sessionStorage.removeItem(storageKey);
  } catch {}
}

export async function roomRequest(action, body, session) {
  const headers = { 'Content-Type': 'application/json' };
  if (session) headers.Authorization = 'Bearer ' + session.key;
  const response = await fetch('/api/chess/' + action, {
    method: 'POST', headers, cache: 'no-store',
    body: JSON.stringify(session ? { ...body, code: session.code } : body),
    signal: AbortSignal.timeout(10000),
  });
  const data = await response.json().catch(() => null);
  if (!response.ok || !data) {
    const error = new Error(data?.error || 'Chess rooms are unavailable. Try again or play offline.');
    error.status = response.status;
    throw error;
  }
  return data;
}
