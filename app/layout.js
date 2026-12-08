// @purpose Root layout: Indian Type Foundry faces (Rozha One, Teko, Hind), the masthead with search,
// the native-script language strip, a mobile tab bar, and the footer.
import Link from 'next/link';
import { Rozha_One, Hind, Teko } from 'next/font/google';
import './globals.css';
import { currentUser } from '../lib/session.mjs';
import { logoutAction } from './actions';
import { MarkSprite, Icon } from '../components/Marks';

const display = Rozha_One({ weight: '400', subsets: ['latin', 'devanagari'], variable: '--font-display', display: 'swap' });
const body = Hind({ weight: ['400', '500', '600', '700'], subsets: ['latin', 'devanagari'], variable: '--font-body', display: 'swap' });
const marquee = Teko({ weight: ['500', '600', '700'], subsets: ['latin', 'devanagari'], variable: '--font-marquee', display: 'swap' });

export const metadata = {
  title: { default: 'SahiNahi · Sahi or Nahi for Indian films and shows', template: '%s · SahiNahi' },
  description: 'Critic and audience Sahi% for Bollywood, Tamil, Telugu, Malayalam, Kannada, Bengali and Marathi films and OTT series.',
};

export const viewport = { themeColor: '#1d1314', width: 'device-width', initialScale: 1, viewportFit: 'cover' };

function Logo() {
  return (
    <Link href="/" className="logo" aria-label="SahiNahi home">
      <Icon kind="critic" verdict="sahi" size={34} label="" />
      <span className="logo-stack">
        <span className="logo-word"><span className="logo-sahi">Sahi</span><span className="logo-nahi">Nahi</span></span>
        <span className="logo-hi" lang="hi">सही · नहीं</span>
      </span>
    </Link>
  );
}

export default async function RootLayout({ children }) {
  const user = await currentUser();
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${marquee.variable}`}>
      <body>
        <MarkSprite />
        <a href="#main" className="skip">Skip to content</a>
        <header className="masthead">
          <div className="masthead-inner">
            <Logo />
            <nav className="nav" aria-label="Main">
              <Link href="/">Home</Link>
              <Link href="/browse?sort=newest">New</Link>
              <Link href="/browse?certified=1&sort=critic">Certified</Link>
              <Link href="/about">How it works</Link>
            </nav>
            <form action="/browse" className="search" role="search">
              <label htmlFor="q" className="sr-only">Search titles, cast or director</label>
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M15.5 15.5 21 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
              <input id="q" name="q" type="search" placeholder="Search films, shows, actors" autoComplete="off" />
            </form>
            <div className="account">
              {user ? (
                <>
                  <Link href="/me" className="avatar" title={`@${user.username}`}>{user.username[0].toUpperCase()}</Link>
                  <form action={logoutAction}><button className="ghost-btn" type="submit">Log out</button></form>
                </>
              ) : (
                <>
                  <Link href="/login" className="ghost-btn">Log in</Link>
                  <Link href="/signup" className="cta-btn">Sign up</Link>
                </>
              )}
            </div>
          </div>
        </header>
        <main id="main">{children}</main>
        <footer className="footer">
          <div className="footer-inner">
            <div className="footer-brand">
              <Logo />
              <p><strong>Sahi</strong> means fresh, <strong>Nahi</strong> means rotten. A score is the share of Sahi reviews: critics on the Sahi-meter, audiences on the Janta-meter.</p>
            </div>
            <nav className="footer-links" aria-label="Footer">
              <Link href="/browse">Browse all</Link>
              <Link href="/browse?certified=1">Certified Sahi</Link>
              <Link href="/about">How scores work</Link>
              <Link href="/credits">Image credits</Link>
            </nav>
            <p className="footer-note">Title facts from public sources. Posters from Wikipedia, shown to identify each title; cast photos from Wikimedia Commons under their free licenses (<Link href="/credits">credits</Link>). Critic reviews and starting audience counts are sample data; ratings from signed-in users are real.</p>
          </div>
        </footer>
        <nav className="tabbar" aria-label="Quick">
          <Link href="/"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11 12 4l9 7v9h-6v-6H9v6H3z" /></svg>Home</Link>
          <Link href="/browse"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" /></svg>Browse</Link>
          <Link href="/browse?certified=1&sort=critic"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="10" r="6" /><path d="M8.5 15 7 22l5-3 5 3-1.5-7" /></svg>Certified</Link>
          <Link href={user ? '/me' : '/login'}><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" /><path d="M4 21c1-4.5 4.5-7 8-7s7 2.5 8 7" /></svg>{user ? 'Me' : 'Log in'}</Link>
        </nav>
      </body>
    </html>
  );
}
