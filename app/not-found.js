// @purpose 404 page.
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="empty empty-page">
      <h1>Interval. This page is not showing.</h1>
      <p><Link href="/browse">Browse every title</Link> or <Link href="/">go home</Link>.</p>
    </div>
  );
}
