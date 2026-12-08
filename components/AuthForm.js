// @purpose Log-in / sign-up screen: a dimmed wall of posters behind a single form card.
import Link from 'next/link';
import Poster from './Poster';
import { allTitles } from '../lib/data.mjs';

export default async function AuthForm({ mode, action, error, next }) {
  const isSignup = mode === 'signup';
  const wall = await allTitles();
  return (
    <div className="auth-screen">
      <div className="poster-wall" aria-hidden="true">
        {[...wall, ...wall].slice(0, 32).map((t, i) => <div key={i} className="wall-cell"><Poster t={t} sizes="120px" /></div>)}
      </div>
      <div className="auth-card">
        <p className="kicker" lang="hi">{isSignup ? 'स्वागत है' : 'फिर से स्वागत है'}</p>
        <h1>{isSignup ? 'Join the janta' : 'Welcome back'}</h1>
        <p className="page-sub">{isSignup ? 'Pick a username and start rating films and shows Sahi or Nahi. No email, no phone number.' : 'Log in to rate and to see your ratings.'}</p>
        {error && <p className="flash flash-err" role="alert">{String(error).slice(0, 120)}</p>}
        <form action={action} className="auth-form">
          <input type="hidden" name="next" value={next || '/'} />
          <label htmlFor="username">Username</label>
          <input id="username" name="username" required minLength={3} maxLength={20} pattern="[A-Za-z0-9_]{3,20}" autoComplete="username" autoCapitalize="none" />
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" required minLength={8} autoComplete={isSignup ? 'new-password' : 'current-password'} />
          {isSignup && <p className="hint">3 to 20 letters, numbers or underscores. Password of 8 characters or more.</p>}
          <button type="submit" className="cta-btn cta-lg">{isSignup ? 'Create account' : 'Log in'}</button>
        </form>
        <p className="auth-alt">
          {isSignup
            ? <>Already have an account? <Link href={`/login?next=${encodeURIComponent(next || '/')}`}>Log in</Link></>
            : <>New here? <Link href={`/signup?next=${encodeURIComponent(next || '/')}`}>Create an account</Link></>}
        </p>
      </div>
    </div>
  );
}
