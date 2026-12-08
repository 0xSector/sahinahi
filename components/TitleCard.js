// @purpose Title tiles used on the homepage and browse grid: poster, name, meta and both scores.
import Link from 'next/link';
import Poster from './Poster';
import { Score, CertifiedTag } from './Marks';

export function TitleCard({ t }) {
  return (
    <article className="card">
      <Link href={`/title/${t.slug}`} className="card-link" aria-label={t.name}>
        <div className="card-poster">
          <Poster title={t} />
        </div>
        <h3 className="card-name">{t.name}</h3>
      </Link>
      <p className="card-meta">{t.language} · {t.year} · {t.kind === 'series' ? 'Series' : 'Film'}</p>
      {t.certified && <CertifiedTag />}
      <div className="card-scores">
        <Score pct={t.criticPct} label="Critics" size="sm" />
        <Score pct={t.audiencePct} label="Audience" size="sm" />
      </div>
    </article>
  );
}

export function TitleGrid({ titles }) {
  return (
    <div className="grid">
      {titles.map((t) => <TitleCard key={t.slug} t={t} />)}
    </div>
  );
}
