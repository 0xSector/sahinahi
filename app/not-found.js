// @purpose 404 page: the interval card, and the Om Shanti Om line that says the show goes on.
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="empty empty-page nf">
      <p className="kicker">Interval</p>
      <h1>This reel is missing.</h1>
      <p className="nf-line" lang="hi">Picture abhi baaki hai, mere dost.</p>
      <p className="nf-gloss">The movie isn&apos;t over yet, my friend.</p>
      <p><Link href="/browse">Browse every title</Link> or <Link href="/">go home</Link>.</p>
    </div>
  );
}
