// @purpose Read the signed-in user from the session cookie inside server components and actions.
import { cookies } from 'next/headers';
import { SESSION_COOKIE, userForToken } from './auth.mjs';

export async function currentUser() {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  try { return await userForToken(token); } catch { return null; }
}
