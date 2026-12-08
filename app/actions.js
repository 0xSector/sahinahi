'use server';
// @purpose Server actions: sign up, log in, log out, rate a title Sahi or Nahi, remove a rating.
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { signUp, logIn, endSession, SESSION_COOKIE } from '../lib/auth.mjs';
import { rateTitle, removeRating } from '../lib/data.mjs';
import { currentUser } from '../lib/session.mjs';

function safeNext(v) {
  const s = String(v || '/');
  return s.startsWith('/') && !s.startsWith('//') ? s : '/';
}

async function setSession(token, maxAge) {
  const jar = await cookies();
  jar.set(SESSION_COOKIE, token, { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', path: '/', maxAge });
}

export async function signupAction(formData) {
  const next = safeNext(formData.get('next'));
  const res = await signUp(formData.get('username'), formData.get('password'));
  if (res.error) redirect(`/signup?error=${encodeURIComponent(res.error)}&next=${encodeURIComponent(next)}`);
  await setSession(res.token, res.maxAge);
  redirect(next);
}

export async function loginAction(formData) {
  const next = safeNext(formData.get('next'));
  const res = await logIn(formData.get('username'), formData.get('password'));
  if (res.error) redirect(`/login?error=${encodeURIComponent(res.error)}&next=${encodeURIComponent(next)}`);
  await setSession(res.token, res.maxAge);
  redirect(next);
}

export async function logoutAction() {
  const jar = await cookies();
  await endSession(jar.get(SESSION_COOKIE)?.value);
  jar.delete(SESSION_COOKIE);
  redirect('/');
}

export async function rateAction(formData) {
  const slug = String(formData.get('slug') || '');
  const user = await currentUser();
  if (!user) redirect(`/login?next=${encodeURIComponent(`/title/${slug}#rate`)}`);
  const verdict = String(formData.get('verdict') || '');
  if (!['sahi', 'nahi'].includes(verdict)) redirect(`/title/${slug}?error=${encodeURIComponent('Pick Sahi or Nahi first.')}#rate`);
  await rateTitle({ slug, userId: user.id, verdict, body: formData.get('body') });
  revalidatePath('/', 'layout');
  redirect(`/title/${slug}?rated=${verdict}#rate`);
}

export async function removeRatingAction(formData) {
  const slug = String(formData.get('slug') || '');
  const user = await currentUser();
  if (!user) redirect('/login');
  await removeRating({ slug, userId: user.id });
  revalidatePath('/', 'layout');
  redirect(`/title/${slug}?removed=1#rate`);
}
