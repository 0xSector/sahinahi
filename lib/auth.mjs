// @purpose Username + password accounts for SahiNahi: scrypt password hashes, random session
// tokens stored hashed in the database, 30-day sessions. No third-party auth service needed.
import { randomBytes, scrypt as _scrypt, timingSafeEqual, createHash } from 'node:crypto';
import { promisify } from 'node:util';
import { db } from './db.mjs';

const scrypt = promisify(_scrypt);
const SESSION_DAYS = 30;
export const SESSION_COOKIE = 'sn_session';

export function validateCredentials(username, password) {
  const u = String(username || '').trim().toLowerCase();
  if (!/^[a-z0-9_]{3,20}$/.test(u)) return { error: 'Username: 3 to 20 letters, numbers or underscores.' };
  if (String(password || '').length < 8) return { error: 'Password: at least 8 characters.' };
  return { username: u, password: String(password) };
}

async function hashPassword(password) {
  const salt = randomBytes(16);
  const key = await scrypt(password, salt, 32);
  return `scrypt$${salt.toString('hex')}$${key.toString('hex')}`;
}

async function checkPassword(password, stored) {
  const [, saltHex, keyHex] = String(stored).split('$');
  if (!saltHex || !keyHex) return false;
  const key = await scrypt(password, Buffer.from(saltHex, 'hex'), 32);
  const want = Buffer.from(keyHex, 'hex');
  return want.length === key.length && timingSafeEqual(want, key);
}

const tokenHash = (token) => createHash('sha256').update(token).digest('hex');

async function newSession(userId) {
  const token = randomBytes(32).toString('base64url');
  const c = await db();
  await c.query(`INSERT INTO sessions (token_hash, user_id, expires_at) VALUES ($1, $2, now() + interval '${SESSION_DAYS} days')`, [tokenHash(token), userId]);
  return { token, maxAge: SESSION_DAYS * 86400 };
}

export async function signUp(username, password) {
  const v = validateCredentials(username, password);
  if (v.error) return v;
  const c = await db();
  const hash = await hashPassword(v.password);
  const { rows } = await c.query(
    'INSERT INTO users (username, pass_hash) VALUES ($1, $2) ON CONFLICT (username) DO NOTHING RETURNING id',
    [v.username, hash],
  );
  if (!rows[0]) return { error: 'That username is taken.' };
  return { userId: rows[0].id, username: v.username, ...(await newSession(rows[0].id)) };
}

export async function logIn(username, password) {
  const u = String(username || '').trim().toLowerCase();
  const c = await db();
  const { rows } = await c.query('SELECT id, pass_hash FROM users WHERE username = $1', [u]);
  if (!rows[0] || !(await checkPassword(String(password || ''), rows[0].pass_hash))) {
    return { error: 'Wrong username or password.' };
  }
  return { userId: rows[0].id, username: u, ...(await newSession(rows[0].id)) };
}

export async function userForToken(token) {
  if (!token) return null;
  const c = await db();
  const { rows } = await c.query(
    `SELECT u.id, u.username FROM sessions s JOIN users u ON u.id = s.user_id
     WHERE s.token_hash = $1 AND s.expires_at > now()`,
    [tokenHash(token)],
  );
  return rows[0] || null;
}

export async function endSession(token) {
  if (!token) return;
  const c = await db();
  await c.query('DELETE FROM sessions WHERE token_hash = $1', [tokenHash(token)]);
}
