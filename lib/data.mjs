// @purpose Read and write queries for SahiNahi: titles with live critic and audience scores,
// search and filters, trending and new releases, audience reviews and the rating upsert.
import { db } from './db.mjs';
import { sahiPct, isCertified } from './scores.mjs';
import { MEDIA } from './media.mjs';

const TITLE_SELECT = `
SELECT t.*,
  COALESCE(c.sahi, 0)::int AS critic_sahi, COALESCE(c.total, 0)::int AS critic_total,
  (t.seed_aud_sahi + COALESCE(r.sahi, 0))::int AS aud_sahi,
  (t.seed_aud_sahi + t.seed_aud_nahi + COALESCE(r.total, 0))::int AS aud_total,
  COALESCE(r.total, 0)::int AS user_reviews,
  COALESCE(r.recent, 0)::int AS recent_reviews
FROM titles t
LEFT JOIN (SELECT title_id, count(*) FILTER (WHERE verdict = 'sahi') AS sahi, count(*) AS total
           FROM critic_reviews GROUP BY title_id) c ON c.title_id = t.id
LEFT JOIN (SELECT title_id, count(*) FILTER (WHERE verdict = 'sahi') AS sahi, count(*) AS total,
                  count(*) FILTER (WHERE updated_at > now() - interval '7 days') AS recent
           FROM reviews GROUP BY title_id) r ON r.title_id = t.id`;

function shape(row) {
  const criticPct = sahiPct(row.critic_sahi, row.critic_total);
  const audiencePct = sahiPct(row.aud_sahi, row.aud_total);
  const rd = row.release_date instanceof Date ? row.release_date.toISOString().slice(0, 10) : String(row.release_date).slice(0, 10);
  return {
    id: row.id, slug: row.slug, name: row.name, kind: row.kind, language: row.language,
    alsoLanguages: row.also_languages || [], genres: row.genres || [], releaseDate: rd,
    year: Number(rd.slice(0, 4)), runtimeMin: row.runtime_min, seasons: row.seasons, platform: row.platform,
    director: row.director, cast: row.cast_list || [], logline: row.logline,
    criticSahi: row.critic_sahi, criticTotal: row.critic_total, criticPct,
    audSahi: row.aud_sahi, audTotal: row.aud_total, audiencePct,
    userReviews: row.user_reviews,
    media: MEDIA[row.slug] || null,
    nativeName: MEDIA[row.slug]?.native || null,
    trendScore: row.trend_seed + 5 * row.recent_reviews,
    certified: isCertified({ criticSahi: row.critic_sahi, criticTotal: row.critic_total, audSahi: row.aud_sahi, audTotal: row.aud_total }),
  };
}

export const LANGUAGES = ['Hindi', 'Tamil', 'Telugu', 'Malayalam', 'Kannada', 'Bengali', 'Marathi'];
// Each language's own name for itself, as OTT apps show it.
export const AUTONYM = { Hindi: 'हिन्दी', Tamil: 'தமிழ்', Telugu: 'తెలుగు', Malayalam: 'മലയാളം', Kannada: 'ಕನ್ನಡ', Bengali: 'বাংলা', Marathi: 'मराठी' };
export const LANG_CODE = { Hindi: 'hi', Tamil: 'ta', Telugu: 'te', Malayalam: 'ml', Kannada: 'kn', Bengali: 'bn', Marathi: 'mr' };
export const SORTS = { trending: 'Trending', newest: 'Newest', critic: 'Critic Sahi%', audience: 'Audience Sahi%' };

export async function allTitles() {
  const c = await db();
  const { rows } = await c.query(`${TITLE_SELECT} ORDER BY t.name`);
  return rows.map(shape);
}

export async function genres() {
  const c = await db();
  const { rows } = await c.query('SELECT DISTINCT unnest(genres) AS g FROM titles ORDER BY g');
  return rows.map((r) => r.g);
}

export async function searchTitles({ q = '', language = '', genre = '', kind = '', certified = false, sort = 'trending' } = {}) {
  const c = await db();
  const where = [];
  const params = [];
  const term = String(q).trim();
  if (term) {
    params.push(`%${term.replace(/[%_\\]/g, (m) => '\\' + m)}%`);
    const p = `$${params.length}`;
    where.push(`(t.name ILIKE ${p} OR t.director ILIKE ${p} OR array_to_string(t.cast_list, ' ') ILIKE ${p} OR t.logline ILIKE ${p})`);
  }
  if (language) { params.push(language); where.push(`(t.language = $${params.length} OR $${params.length} = ANY(t.also_languages))`); }
  if (genre) { params.push(genre); where.push(`$${params.length} = ANY(t.genres)`); }
  if (kind === 'film' || kind === 'series') { params.push(kind); where.push(`t.kind = $${params.length}`); }
  const sql = `${TITLE_SELECT} ${where.length ? 'WHERE ' + where.join(' AND ') : ''}`;
  const { rows } = await c.query(sql, params);
  let list = rows.map(shape);
  if (certified) list = list.filter((t) => t.certified);
  return sortTitles(list, sort);
}

export function sortTitles(list, sort) {
  const by = {
    trending: (a, b) => b.trendScore - a.trendScore,
    newest: (a, b) => b.releaseDate.localeCompare(a.releaseDate),
    critic: (a, b) => (b.criticPct ?? -1) - (a.criticPct ?? -1) || b.criticTotal - a.criticTotal,
    audience: (a, b) => (b.audiencePct ?? -1) - (a.audiencePct ?? -1) || b.audTotal - a.audTotal,
  }[sort] || ((a, b) => b.trendScore - a.trendScore);
  return [...list].sort((a, b) => by(a, b) || a.name.localeCompare(b.name));
}

export async function getTitle(slug) {
  const c = await db();
  const { rows } = await c.query(`${TITLE_SELECT} WHERE t.slug = $1`, [slug]);
  return rows[0] ? shape(rows[0]) : null;
}

export async function criticReviews(titleId) {
  const c = await db();
  const { rows } = await c.query(
    `SELECT outlet, verdict, quote, is_sample FROM critic_reviews WHERE title_id = $1 ORDER BY (verdict = 'sahi') DESC, outlet`,
    [titleId],
  );
  return rows;
}

export async function audienceReviews(titleId, limit = 30) {
  const c = await db();
  const { rows } = await c.query(
    `SELECT r.verdict, r.body, r.updated_at, u.username FROM reviews r JOIN users u ON u.id = r.user_id
     WHERE r.title_id = $1 ORDER BY r.updated_at DESC LIMIT $2`,
    [titleId, limit],
  );
  return rows;
}

export async function myReview(titleId, userId) {
  if (!userId) return null;
  const c = await db();
  const { rows } = await c.query('SELECT verdict, body FROM reviews WHERE title_id = $1 AND user_id = $2', [titleId, userId]);
  return rows[0] || null;
}

export async function myReviews(userId) {
  const c = await db();
  const { rows } = await c.query(
    `SELECT r.verdict, r.body, r.updated_at, t.slug, t.name, t.language, t.kind
     FROM reviews r JOIN titles t ON t.id = r.title_id WHERE r.user_id = $1 ORDER BY r.updated_at DESC`,
    [userId],
  );
  return rows;
}

// One rating per user per title; rating again replaces the earlier verdict and text.
export async function rateTitle({ slug, userId, verdict, body = '' }) {
  if (!['sahi', 'nahi'].includes(verdict)) throw new Error('Pick Sahi or Nahi.');
  const text = String(body || '').trim().slice(0, 280);
  const c = await db();
  const { rows } = await c.query('SELECT id FROM titles WHERE slug = $1', [slug]);
  if (!rows[0]) throw new Error('Unknown title.');
  await c.query(
    `INSERT INTO reviews (title_id, user_id, verdict, body) VALUES ($1, $2, $3, $4)
     ON CONFLICT (title_id, user_id) DO UPDATE SET verdict = EXCLUDED.verdict, body = EXCLUDED.body, updated_at = now()`,
    [rows[0].id, userId, verdict, text],
  );
  return getTitle(slug);
}

export async function removeRating({ slug, userId }) {
  const c = await db();
  await c.query('DELETE FROM reviews WHERE user_id = $1 AND title_id = (SELECT id FROM titles WHERE slug = $2)', [userId, slug]);
  return getTitle(slug);
}
