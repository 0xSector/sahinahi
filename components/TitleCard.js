// @purpose Poster cards (with a score strip under the poster, as Indian ticketing apps show it),
// the Top 10 card with its giant numeral, and the grid wrapper.
import Link from 'next/link';
import Poster from './Poster';
import { Pill, CertSeal } from './Marks';

export function TitleCard({ t, sizes, priority }) {
  return (
    <article className="card">
      <Link href={`/title/${t.slug}`} className="card-link">
        <div className="card-frame">
          <Poster t={t} sizes={sizes} priority={priority} />
          {t.certified && <span className="card-seal"><CertSeal size={30} /></span>}
          <div className="card-strip">
            <Pill kind="critic" pct={t.criticPct} title={`Critics ${t.criticPct}% Sahi`} />
            <Pill kind="janta" pct={t.audiencePct} title={`Audience ${t.audiencePct}% Sahi`} />
          </div>
        </div>
        <h3 className="card-name">{t.name}</h3>
      </Link>
      <p className="card-meta">{t.language} · {t.kind === 'series' ? t.platform : t.year}</p>
    </article>
  );
}

export function TopCard({ t, rank }) {
  return (
    <article className="top">
      <Link href={`/title/${t.slug}`} className="top-link" aria-label={`#${rank} ${t.name}`}>
        <span className="top-num" aria-hidden="true">{rank}</span>
        <div className="card-frame top-frame">
          <Poster t={t} sizes="160px" />
          {t.certified && <span className="card-seal"><CertSeal size={26} /></span>}
          <div className="card-strip">
            <Pill kind="critic" pct={t.criticPct} />
            <Pill kind="janta" pct={t.audiencePct} />
          </div>
        </div>
      </Link>
    </article>
  );
}

export function TitleGrid({ titles }) {
  return (
    <div className="grid">
      {titles.map((t, i) => <TitleCard key={t.slug} t={t} priority={i < 6} sizes="(max-width: 600px) 46vw, (max-width: 1100px) 22vw, 190px" />)}
    </div>
  );
}
