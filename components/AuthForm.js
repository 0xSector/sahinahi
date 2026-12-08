// @purpose Shared log-in / sign-up form markup.
import Link from 'next/link';

export default function AuthForm({ mode, action, error, next }) {
  const isSignup = mode === 'signup';
  return (
    <div className="auth">
      <h1>{isSignup ? 'Create your account' : 'Log in'}</h1>
      <p className="page-sub">{isSignup ? 'Pick a username to rate titles Sahi or Nahi. No email needed.' : 'Welcome back. Your ratings are waiting.'}</p>
      {error && <p className="flash flash-err" role="alert">{String(error).slice(0, 120)}</p>}
      <form action={action} className="auth-form">
        <input type="hidden" name="next" value={next || '/'} />
        <label htmlFor="username">Username</label>
        <input id="username" name="username" required minLength={3} maxLength={20} pattern="[A-Za-z0-9_]{3,20}" autoComplete="username" autoCapitalize="none" />
        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" required minLength={8} autoComplete={isSignup ? 'new-password' : 'current-password'} />
        {isSignup && <p className="hint">3 to 20 letters, numbers or underscores. Password of 8 characters or more.</p>}
        <button type="submit" className="btn">{isSignup ? 'Sign up' : 'Log in'}</button>
      </form>
      <p className="auth-alt">
        {isSignup
          ? <>Already have an account? <Link href={`/login?next=${encodeURIComponent(next || '/')}`}>Log in</Link></>
          : <>New here? <Link href={`/signup?next=${encodeURIComponent(next || '/')}`}>Create an account</Link></>}
      </p>
    </div>
  );
}
