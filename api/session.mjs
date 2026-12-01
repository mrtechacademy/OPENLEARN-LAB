import { createHmac, createPublicKey, randomBytes, timingSafeEqual, verify } from 'node:crypto';

const sessionName = '__Host-openlearn-session';
const nonceName = '__Host-openlearn-sign-in';
const sessionSeconds = 8 * 60 * 60;
const nonceSeconds = 5 * 60;
const origin = 'https://openlearnlab.vercel.app';
const clientId = process.env.GOOGLE_CLIENT_ID;
const secret = process.env.OPENLEARN_SESSION_SECRET;
let keyCache = { keys: [], expires: 0 };

function cookies(request) {
  return Object.fromEntries(
    (request.headers.cookie || '').split(/;\s*/).map((part) => {
      const split = part.indexOf('=');
      return split < 0 ? ['', ''] : [part.slice(0, split), part.slice(split + 1)];
    }),
  );
}

function cookie(name, value, seconds) {
  return `${name}=${value}; Max-Age=${seconds}; Path=/; Secure; HttpOnly; SameSite=Lax`;
}

function signature(value) {
  return createHmac('sha256', secret).update(value).digest('base64url');
}

function safeEquals(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

function encodeSession(user) {
  const payload = Buffer.from(
    JSON.stringify({ user, expires: Date.now() + sessionSeconds * 1000 }),
  ).toString('base64url');
  return `${payload}.${signature(payload)}`;
}

function decodeSession(raw) {
  if (!raw || raw.length > 2500) return null;
  const [payload, signed, extra] = raw.split('.');
  if (extra !== undefined || !safeEquals(signed, signature(payload))) return null;
  try {
    const session = JSON.parse(Buffer.from(payload, 'base64url'));
    return session.expires > Date.now() && session.user?.id ? session.user : null;
  } catch {
    return null;
  }
}

async function googleKey(kid) {
  if (keyCache.expires <= Date.now()) {
    const response = await fetch('https://www.googleapis.com/oauth2/v3/certs', {
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) throw new Error('Google verification unavailable');
    const { keys } = await response.json();
    const maxAge = Number(
      response.headers.get('cache-control')?.match(/max-age=(\d+)/)?.[1] || 300,
    );
    keyCache = { keys, expires: Date.now() + Math.min(maxAge, 3600) * 1000 };
  }
  const jwk = keyCache.keys.find(
    (key) => key.kid === kid && key.kty === 'RSA' && key.alg === 'RS256',
  );
  return jwk ? createPublicKey({ key: jwk, format: 'jwk' }) : null;
}

async function googleUser(credential, nonce) {
  if (typeof credential !== 'string' || credential.length > 8000 || !nonce) return null;
  const [header, payload, signed, extra] = credential.split('.');
  if (!header || !payload || !signed || extra !== undefined) return null;
  let metadata, claims;
  try {
    metadata = JSON.parse(Buffer.from(header, 'base64url'));
    claims = JSON.parse(Buffer.from(payload, 'base64url'));
  } catch {
    return null;
  }
  const now = Date.now() / 1000;
  if (
    metadata?.alg !== 'RS256' ||
    typeof metadata.kid !== 'string' ||
    !['accounts.google.com', 'https://accounts.google.com'].includes(claims?.iss) ||
    claims.aud !== clientId ||
    (claims.azp && claims.azp !== clientId) ||
    !Number.isFinite(claims.exp) ||
    claims.exp <= now ||
    !Number.isFinite(claims.iat) ||
    claims.iat > now + 60 ||
    typeof claims.sub !== 'string' ||
    !claims.sub ||
    !safeEquals(claims.nonce, nonce)
  )
    return null;
  const key = await googleKey(metadata.kid);
  if (
    !key ||
    !verify(
      'RSA-SHA256',
      Buffer.from(`${header}.${payload}`),
      key,
      Buffer.from(signed, 'base64url'),
    )
  )
    return null;
  // Store only an opaque identifier and a short display name. Email stays with Google.
  return {
    id: signature(`google:${claims.sub}`),
    name: String(claims.given_name || 'Learner').slice(0, 40),
  };
}

// Other private API routes verify the same signed, HttpOnly session cookie.
export function authenticatedUser(request) {
  if (!secret || secret.length < 32) return null;
  return decodeSession(cookies(request)[sessionName]);
}

export default async function handler(request, response) {
  response.setHeader('Cache-Control', 'no-store');
  if (request.method !== 'GET' && request.method !== 'POST') {
    response.setHeader('Allow', 'GET, POST');
    return response.status(405).json({ error: 'Method not allowed.' });
  }
  if (!clientId || !secret || secret.length < 32)
    return response.status(503).json({ error: 'Online sign-in setup is incomplete.' });
  const jar = cookies(request);
  if (request.method === 'GET') {
    const user = decodeSession(jar[sessionName]);
    if (request.query?.start !== '1' || user) return response.json({ user });
    const nonce = randomBytes(24).toString('base64url');
    response.setHeader('Set-Cookie', cookie(nonceName, nonce, nonceSeconds));
    return response.json({ user: null, clientId, nonce });
  }
  if (
    request.headers.origin !== origin ||
    !request.headers['content-type']?.startsWith('application/json')
  ) {
    return response.status(403).json({ error: 'Open sign-in from the OpenLearn Lab website.' });
  }
  if (request.body?.action === 'logout') {
    response.setHeader('Set-Cookie', [cookie(sessionName, '', 0), cookie(nonceName, '', 0)]);
    return response.json({ user: null });
  }
  try {
    const user = await googleUser(request.body?.credential, jar[nonceName]);
    if (!user)
      return response
        .status(401)
        .json({ error: 'Google could not verify this sign-in. Open Sign in and try again.' });
    response.setHeader('Set-Cookie', [
      cookie(sessionName, encodeSession(user), sessionSeconds),
      cookie(nonceName, '', 0),
    ]);
    return response.json({ user });
  } catch {
    return response.status(502).json({ error: 'Google verification is temporarily unavailable.' });
  }
}
