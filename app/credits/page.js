// @purpose Image credits: where every poster and cast photo comes from, with author and license.
import Link from 'next/link';
import { MEDIA } from '../../lib/media.mjs';
import { TITLES } from '../../lib/seed.mjs';

export const metadata = { title: 'Image credits' };

export default function Credits() {
  const photos = new Map();
  for (const t of TITLES) {
    for (const [name, c] of Object.entries(MEDIA[t.slug]?.cast || {})) {
      if (c.photo && !photos.has(name)) photos.set(name, c);
    }
  }
  const people = [...photos.entries()].sort((a, b) => a[0].localeCompare(b[0]));
  return (
    <div className="prose credits">
      <h1>Image credits</h1>
      <p className="lede">Cast photos come from Wikimedia Commons under free licenses, credited below. Posters and title cards come from each title&apos;s Wikipedia article, where they are hosted as non-free images; SahiNahi shows them only to identify the film or show being reviewed. Everything else is drawn in code.</p>
      <h2>Posters and title cards</h2>
      <ul className="credit-list">
        {TITLES.map((t) => {
          const p = MEDIA[t.slug]?.poster;
          return <li key={t.slug}><Link href={`/title/${t.slug}`}>{t.name}</Link> · {p ? <a href={p.file} rel="noopener">file page on Wikipedia</a> : 'drawn in code'}</li>;
        })}
      </ul>
      <h2>Cast photos ({people.length})</h2>
      <ul className="credit-list">
        {people.map(([name, c]) => (
          <li key={name}>{name} · photo by {c.credit.artist} · {c.credit.licenseUrl ? <a href={c.credit.licenseUrl} rel="noopener">{c.credit.license}</a> : c.credit.license} · <a href={c.credit.page} rel="noopener">source</a></li>
        ))}
      </ul>
    </div>
  );
}
