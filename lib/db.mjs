// @purpose Database adapter for SahiNahi. Uses Postgres (Neon on Vercel) when DATABASE_URL is
// set, otherwise an embedded PGlite instance so local dev and tests need no server. Runs the
// idempotent schema migration and catalogue seed once per process before the first query.
import { TITLES, criticRows } from './seed.mjs';

const SCHEMA = `
CREATE TABLE IF NOT EXISTS titles (
  id SERIAL PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  kind TEXT NOT NULL CHECK (kind IN ('film','series')),
  language TEXT NOT NULL,
  also_languages TEXT[] NOT NULL DEFAULT '{}',
  genres TEXT[] NOT NULL DEFAULT '{}',
  release_date DATE NOT NULL,
  runtime_min INT,
  seasons INT,
  platform TEXT,
  director TEXT NOT NULL,
  cast_list TEXT[] NOT NULL DEFAULT '{}',
  logline TEXT NOT NULL,
  seed_aud_sahi INT NOT NULL DEFAULT 0,
  seed_aud_nahi INT NOT NULL DEFAULT 0,
  trend_seed INT NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS critic_reviews (
  id SERIAL PRIMARY KEY,
  title_id INT NOT NULL REFERENCES titles(id) ON DELETE CASCADE,
  outlet TEXT NOT NULL,
  verdict TEXT NOT NULL CHECK (verdict IN ('sahi','nahi')),
  quote TEXT NOT NULL,
  is_sample BOOLEAN NOT NULL DEFAULT TRUE,
  UNIQUE (title_id, outlet)
);
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  username TEXT UNIQUE NOT NULL,
  pass_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT PRIMARY KEY,
  user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at TIMESTAMPTZ NOT NULL
);
CREATE TABLE IF NOT EXISTS reviews (
  id SERIAL PRIMARY KEY,
  title_id INT NOT NULL REFERENCES titles(id) ON DELETE CASCADE,
  user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  verdict TEXT NOT NULL CHECK (verdict IN ('sahi','nahi')),
  body TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (title_id, user_id)
);
CREATE INDEX IF NOT EXISTS reviews_title_idx ON reviews (title_id, updated_at DESC);
`;

let clientPromise;
let readyPromise;

async function makeClient() {
  if (process.env.DATABASE_URL) {
    const { default: pg } = await import('pg');
    const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL, max: 3 });
    return { query: (text, params) => pool.query(text, params), exec: (text) => pool.query(text), end: () => pool.end() };
  }
  const { PGlite } = await import('@electric-sql/pglite');
  const db = new PGlite(process.env.PGLITE_DIR || undefined);
  return { query: (text, params) => db.query(text, params), exec: (text) => db.exec(text), end: () => db.close() };
}

export async function seedCatalogue(client) {
  for (const t of TITLES) {
    const { rows } = await client.query(
      `INSERT INTO titles (slug, name, kind, language, also_languages, genres, release_date, runtime_min, seasons,
         platform, director, cast_list, logline, seed_aud_sahi, seed_aud_nahi, trend_seed)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16)
       ON CONFLICT (slug) DO UPDATE SET name=EXCLUDED.name, kind=EXCLUDED.kind, language=EXCLUDED.language,
         also_languages=EXCLUDED.also_languages, genres=EXCLUDED.genres, release_date=EXCLUDED.release_date,
         runtime_min=EXCLUDED.runtime_min, seasons=EXCLUDED.seasons, platform=EXCLUDED.platform,
         director=EXCLUDED.director, cast_list=EXCLUDED.cast_list, logline=EXCLUDED.logline,
         seed_aud_sahi=EXCLUDED.seed_aud_sahi, seed_aud_nahi=EXCLUDED.seed_aud_nahi, trend_seed=EXCLUDED.trend_seed
       RETURNING id`,
      [t.slug, t.name, t.kind, t.language, t.alsoLanguages, t.genres, t.releaseDate, t.runtimeMin ?? null,
        t.seasons ?? null, t.platform ?? null, t.director, t.cast, t.logline, t.audience[0], t.audience[1], t.trend],
    );
    const titleId = rows[0].id;
    await client.query('DELETE FROM critic_reviews WHERE title_id = $1 AND is_sample', [titleId]);
    for (const r of criticRows(t)) {
      await client.query(
        `INSERT INTO critic_reviews (title_id, outlet, verdict, quote, is_sample) VALUES ($1,$2,$3,$4,TRUE)
         ON CONFLICT (title_id, outlet) DO NOTHING`,
        [titleId, r.outlet, r.verdict, r.quote],
      );
    }
  }
}

async function prepare(client) {
  await client.exec(SCHEMA);
  const { rows } = await client.query('SELECT count(*)::int AS n FROM titles');
  const { rows: cr } = await client.query('SELECT count(*)::int AS n FROM critic_reviews');
  const expectCritic = TITLES.reduce((a, t) => a + t.critic[0] + t.critic[1], 0);
  if (rows[0].n !== TITLES.length || cr[0].n !== expectCritic || process.env.SEED_FORCE === '1') {
    await seedCatalogue(client);
  }
}

export async function db() {
  if (!clientPromise) clientPromise = makeClient();
  const client = await clientPromise;
  if (!readyPromise) readyPromise = prepare(client).catch((e) => { readyPromise = undefined; throw e; });
  await readyPromise;
  return client;
}

// Tests use this to start from an empty embedded database.
export async function resetForTests() {
  if (clientPromise) (await clientPromise).end?.();
  clientPromise = undefined;
  readyPromise = undefined;
}
