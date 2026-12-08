// @purpose Root layout: fonts, masthead with search and account links, footer.
import Link from 'next/link';
import { Rozha_One, Hind } from 'next/font/google';
import './globals.css';
import { currentUser } from '../lib/session.mjs';
import { logoutAction } from './actions';
import { MarkSprite } from '../components/Marks';

const display = Rozha_One({ weight: '400', subsets: ['latin', 'devanagari'], variable: '--font-display', display: 'swap' });
const body = Hind({ weight: ['400', '500', '600', '700'], subsets: ['latin', 'devanagari'], variable: '--font-body', display: 'swap' });

export const metadata = {
  title: { default: 'SahiNahi: Sahi or Nahi for Indian films and shows', template: '%s · SahiNahi' },
  description: 'Critic and audience Sahi% for Bollywood, Tamil, Telugu, Malayalam, Kannada, Bengali and Marathi films and OTT series.',
};

export const viewport = { themeColor: '#f6efe1', width: 'device-width', initialScale: 1 };

export default async function RootLayout({ children }) {
  const user = await currentUser();
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <MarkSprite />
        <a href="#main" className="skip">Skip to content</a>
        <header className="masthead">
          <div className="masthead-inner">
            <Link href="/" className="logo" aria-label="SahiNahi home">
              <span className="logo-word"><span className="logo-sahi">Sahi</span><span className="logo-nahi">Nahi</span></span>
              <span className="logo-hi" lang="hi">सही · नहीं</span>
            </Link>
            <form action="/browse" className="search" role="search">
              <label htmlFor="q" className="sr-only">Search titles, cast or director</label>
              <input id="q" name="q" type="search" placeholder="Search a title, actor or director" autoComplete="off" />
              <button type="submit">Search</button>
            </form>
            <nav className="nav" aria-label="Main">
              <Link href="/browse">Browse</Link>
              <Link href="/about">How scores work</Link>
              {user ? (
                <>
                  <Link href="/me" className="nav-user">@{user.username}</Link>
                  <form action={logoutAction}><button className="linkish" type="submit">Log out</button></form>
                </>
              ) : (
                <>
                  <Link href="/login">Log in</Link>
                  <Link href="/signup" className="nav-cta">Sign up</Link>
                </>
              )}
            </nav>
          </div>
        </header>
        <main id="main">{children}</main>
        <footer className="footer">
          <p><strong>Sahi</strong> means fresh, <strong>Nahi</strong> means rotten. A title&apos;s score is the share of Sahi reviews.</p>
          <p className="footer-note">Title facts come from public sources. Critic reviews and the starting audience counts are sample data for this demo; ratings from signed-in users are real and update scores live. <Link href="/about">Details</Link></p>
        </footer>
      </body>
    </html>
  );
}
