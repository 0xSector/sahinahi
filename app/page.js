// @purpose Homepage: trending chart, new releases, browse by language, Certified Sahi shelf.
import Link from 'next/link';
import Poster from '../components/Poster';
import { TitleGrid } from '../components/TitleCard';
import { Score, CertifiedTag } from '../components/Marks';
import { allTitles, sortTitles, LANGUAGES } from '../lib/data.mjs';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const all = await allTitles();
  const trending = sortTitles(all, 'trending').slice(0, 6);
  const fresh = sortTitles(all, 'newest').slice(0, 6);
  const certified = sortTitles(all.filter((t) => t.certified), 'critic').slice(0, 6);
  const lead = trending[0];
  const counts = Object.fromEntries(LANGUAGES.map((l) => [l, all.filter((t) => t.language === l || t.alsoLanguages.includes(l)).length]));

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-copy">
          <p className="kicker">Indian cinema and OTT, rated in two words</p>
          <h1>Is it <em className="w-sahi">Sahi</em> or <em className="w-nahi">Nahi</em>?</h1>
          <p className="hero-sub">Critic and audience Sahi% for films and series across Hindi, Tamil, Telugu, Malayalam, Kannada, Bengali and Marathi. Rate what you watched and the audience score moves with you.</p>
        </div>
        {lead && (
          <Link href={`/title/${lead.slug}`} className="hero-lead">
            <div className="hero-poster"><Poster title={lead} /></div>
            <div className="hero-lead-text">
              <span className="kicker">Trending #1</span>
              <span className="hero-lead-name">{lead.name}</span>
              <span className="hero-lead-meta">{lead.language} · {lead.kind === 'series' ? lead.platform : lead.year}</span>
              <div className="hero-lead-scores">
                <Score pct={lead.criticPct} label="Critics" />
                <Score pct={lead.audiencePct} label="Audience" />
              </div>
              {lead.certified && <CertifiedTag />}
            </div>
          </Link>
        )}
      </section>

      <section className="section">
        <div className="section-head">
          <h2>Trending now</h2>
          <Link href="/browse?sort=trending" className="more">Full chart</Link>
        </div>
        <ol className="chart">
          {trending.map((t, i) => (
            <li key={t.slug} className="chart-row">
              <span className="chart-rank">{i + 1}</span>
              <Link href={`/title/${t.slug}`} className="chart-thumb" tabIndex={-1} aria-hidden="true"><Poster title={t} /></Link>
              <div className="chart-main">
                <Link href={`/title/${t.slug}`} className="chart-name">{t.name}</Link>
                <span className="chart-meta">{t.language} · {t.kind === 'series' ? `Series · ${t.platform}` : `Film · ${t.year}`}{t.certified ? ' · ' : ''}{t.certified && <CertifiedTag />}</span>
              </div>
              <div className="chart-scores">
                <Score pct={t.criticPct} label="Critics" size="sm" />
                <Score pct={t.audiencePct} label="Audience" size="sm" />
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>New releases</h2>
          <Link href="/browse?sort=newest" className="more">All by date</Link>
        </div>
        <TitleGrid titles={fresh} />
      </section>

      <section className="section languages">
        <h2>Browse by language</h2>
        <ul className="lang-list">
          {LANGUAGES.map((l) => (
            <li key={l}>
              <Link href={`/browse?language=${l}`} className="lang-stub">
                <span className="lang-name">{l}</span>
                <span className="lang-count">{counts[l]} {counts[l] === 1 ? 'title' : 'titles'}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>Certified Sahi</h2>
          <Link href="/browse?certified=1&sort=critic" className="more">Every certified title</Link>
        </div>
        <p className="section-note">Critics at 75% Sahi or better across at least 8 reviews, and audiences at 70% or better. <Link href="/about">The full rule</Link></p>
        <TitleGrid titles={certified} />
      </section>
    </div>
  );
}
