import { authenticatedUser } from './session.mjs';

const appOrigin = 'https://openlearnlab.vercel.app';
const maxBytes = 1200000;
let initialized;

export function validSnapshot(value) {
  if (
    !value ||
    value.version !== 1 ||
    !value.core ||
    typeof value.core !== 'object' ||
    Array.isArray(value.core)
  )
    return false;
  if (
    !value.core.learned ||
    typeof value.core.learned !== 'object' ||
    Array.isArray(value.core.learned)
  )
    return false;
  if (value.portfolio && !Array.isArray(value.portfolio)) return false;
  return (
    JSON.stringify(value).length <= maxBytes &&
    !Object.keys(value).some(
      (key) =>
        !['version', 'core', 'portfolio', 'academy', 'builders', 'display', 'savedAt'].includes(
          key,
        ),
    )
  );
}

async function database() {
  const connection = process.env.DATABASE_URL || process.env.POSTGRES_URL;
  if (!connection)
    throw Object.assign(Error('Private Neon saving is not connected yet.'), { status: 503 });
  let url;
  try {
    url = new URL(connection);
  } catch {
    throw Object.assign(Error('The private database connection needs checking.'), { status: 503 });
  }
  if (!['postgres:', 'postgresql:'].includes(url.protocol) || !url.hostname.endsWith('.neon.tech'))
    throw Object.assign(Error('The private Neon connection needs checking.'), { status: 503 });
  const { neon } = await import('@neondatabase/serverless');
  const sql = neon(connection);
  initialized ||= sql`CREATE TABLE IF NOT EXISTS openlearn_progress (
    user_id text PRIMARY KEY,
    snapshot jsonb NOT NULL,
    revision bigint NOT NULL DEFAULT 1,
    updated_at timestamptz NOT NULL DEFAULT now(),
    CONSTRAINT openlearn_snapshot_object CHECK (jsonb_typeof(snapshot) = 'object')
  )`.catch((error) => {
    initialized = null;
    throw error;
  });
  await initialized;
  return sql;
}

export function makeHandler({
  getUser = authenticatedUser,
  getDatabase = database,
  configured = () => Boolean(process.env.DATABASE_URL || process.env.POSTGRES_URL),
} = {}) {
  return async (request, response) => {
    response.setHeader('Cache-Control', 'no-store');
    response.setHeader('X-Content-Type-Options', 'nosniff');
    const method = request.method;
    if (!['GET', 'PUT'].includes(method)) {
      response.setHeader('Allow', 'GET, PUT');
      return response.status(405).json({ error: 'Method not allowed.' });
    }
    if (method === 'GET' && request.query?.status === '1')
      return response.json({ configured: configured(), provider: 'Neon' });
    const user = getUser(request);
    if (!user?.id)
      return response.status(401).json({ error: 'Sign in to save learning between devices.' });
    if (!configured())
      return response.status(503).json({ error: 'Private Neon saving is not connected yet.' });
    if (
      method === 'PUT' &&
      (request.headers.origin !== appOrigin ||
        !request.headers['content-type']?.startsWith('application/json'))
    )
      return response.status(403).json({ error: 'Save from the OpenLearn Lab website.' });
    try {
      const sql = await getDatabase();
      if (method === 'GET') {
        const rows =
          await sql`SELECT snapshot, revision, updated_at FROM openlearn_progress WHERE user_id = ${user.id}`;
        const row = rows[0];
        return response.json(
          row
            ? { snapshot: row.snapshot, revision: Number(row.revision), updated: row.updated_at }
            : { snapshot: null, revision: 0 },
        );
      }
      let body = request.body;
      if (typeof body === 'string') {
        if (Buffer.byteLength(body) > maxBytes)
          return response
            .status(413)
            .json({
              error:
                'This save is too large. Download a backup and keep fewer portfolio snapshots.',
            });
        body = JSON.parse(body);
      }
      if (Buffer.byteLength(JSON.stringify(body || {})) > maxBytes)
        return response
          .status(413)
          .json({
            error: 'This save is too large. Download a backup and keep fewer portfolio snapshots.',
          });
      const revision = body?.revision;
      if (body?.account !== user.id)
        return response
          .status(409)
          .json({ error: 'Your signed-in account changed. Reload before saving.' });
      if (!Number.isSafeInteger(revision) || revision < 0 || !validSnapshot(body?.snapshot))
        return response.status(400).json({ error: 'This learning save is not valid.' });
      // The account key comes exclusively from the verified cookie, never from submitted JSON.
      let rows;
      if (revision === 0)
        rows =
          await sql`INSERT INTO openlearn_progress (user_id,snapshot) VALUES (${user.id},${JSON.stringify(body.snapshot)}::jsonb) ON CONFLICT (user_id) DO NOTHING RETURNING revision, updated_at`;
      else
        rows =
          await sql`UPDATE openlearn_progress SET snapshot=${JSON.stringify(body.snapshot)}::jsonb,revision=revision+1,updated_at=now() WHERE user_id=${user.id} AND revision=${revision} RETURNING revision,updated_at`;
      if (!rows.length)
        return response
          .status(409)
          .json({ error: 'Another device saved a newer copy. Choose which copy to keep.' });
      return response.json({ revision: Number(rows[0].revision), updated: rows[0].updated_at });
    } catch (error) {
      if (error instanceof SyntaxError)
        return response.status(400).json({ error: 'This learning save is not valid JSON.' });
      return response
        .status(error.status || 503)
        .json({
          error:
            error.status === 503
              ? error.message
              : 'Your cloud save could not finish. Your device copy is still available.',
        });
    }
  };
}

export default makeHandler();
