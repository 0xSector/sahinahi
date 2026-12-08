// @purpose Homepage: spotlight carousel, Top 10, new releases, language tiles, Certified Sahi shelf,
// where critics and audiences split, and a shelf per big language.
import Link from 'next/link';
import Poster, { Backdrop, PALETTES } from '../components/Poster';
import { Spotlight, SpotNav } from '../components/Scroller';
import Interval from '../components/Interval';
import { Rail, TopRail, RailHead } from '../components/Rail';
import { Meter, Certificate, Icon } from '../components/Marks';
import { allTitles, sortTitles, LANGUAGES, AUTONYM, LANG_CODE } from '../lib/data.mjs';
import { posterSrc } from '../lib/media-paths.mjs';

export const dynamic = 'force-dynamic';

function fmtRuntime(t) {
  return t.kind === 'series' ? `${t.seasons} ${t.seasons === 1 ? 'season' : 'seasons'}` : `${Math.floor(t.runtimeMin / 60)}h ${t.runtimeMin % 60}m`;
}

function Slide({ t, rank, first, stack, thumbs }) {
  return (
    <article className="slide" aria-roledescription="slide" aria-label={`${rank} of 5: ${t.name}`}>
      <Backdrop t={t} priority={first} />
      <div className="slide-inner">
        <div className="slide-copy">
          <span className="marquee-sign"><span>Now showing</span><b>#{rank} in India</b></span>
          {t.nativeName && <p className="slide-native" lang={t.media?.nativeLang}>{t.nativeName}</p>}
          <h2 className={`slide-title ${t.name.length > 12 ? 'slide-title-long' : ''}`}>{t.name}</h2>
          <ul className="chips" aria-label="Details">
            <li>{t.language}</li>
            <li>{t.kind === 'series' ? t.platform : t.year}</li>
            <li>{fmtRuntime(t)}</li>
            <li>{t.genres.join(' · ')}</li>
          </ul>
          <p className="slide-logline">{t.logline}</p>
          <div className="slide-scores">
            <Meter kind="critic" pct={t.criticPct} sahi={t.criticSahi} total={t.criticTotal} size="md" />
            <Meter kind="janta" pct={t.audiencePct} sahi={t.audSahi} total={t.audTotal} size="md" />
          </div>
          <div className="slide-actions">
            <Link href={`/title/${t.slug}#rate`} className="cta-btn cta-lg">Rate it Sahi or Nahi</Link>
            <Link href={`/title/${t.slug}`} className="ghost-btn ghost-lg">Details</Link>
          </div>
        </div>
        <div className="slide-visual">
        <div className="fan">
          {stack.map((s, k) => (
            <div key={s.slug} className={`fan-back fan-back-${k + 1}`} aria-hidden="true"><Poster t={s} sizes="240px" /></div>
          ))}
          <Link href={`/title/${t.slug}`} className="slide-poster" tabIndex={-1} aria-hidden="true">
            <Poster t={t} sizes="(max-width: 860px) 60vw, 340px" priority={first} />
          </Link>
          {t.certified && <div className="fan-cert"><Certificate t={t} compact /></div>}
        </div>
        <SpotNav index={rank - 1} thumbs={thumbs} />
        </div>
      </div>
    </article>
  );
}

function SplitCard({ t }) {
  const gap = t.audiencePct - t.criticPct;
  return (
    <Link href={`/title/${t.slug}`} className="vs">
      <div className="vs-poster"><Poster t={t} sizes="96px" /></div>
      <div className="vs-body">
        <span className="vs-name">{t.name}</span>
        <span className="vs-gap">{gap > 0 ? `Audiences ${gap} points warmer` : `Critics ${-gap} points warmer`}</span>
        <div className="vs-bars">
          <div className="vs-row"><Icon kind="critic" verdict={t.criticPct >= 60 ? 'sahi' : 'nahi'} size={18} /><span className="vs-bar"><i style={{ width: `${t.criticPct}%` }} className="vs-critic" /></span><b>{t.criticPct}%</b></div>
          <div className="vs-row"><Icon kind="janta" verdict={t.audiencePct >= 60 ? 'sahi' : 'nahi'} size={18} /><span className="vs-bar"><i style={{ width: `${t.audiencePct}%` }} className="vs-janta" /></span><b>{t.audiencePct}%</b></div>
        </div>
      </div>
    </Link>
  );
}

export default async function Home() {
  const all = await allTitles();
  const trending = sortTitles(all, 'trending');
  const spot = trending.slice(0, 5);
  const thumbs = spot.map((t) => ({ slug: t.slug, name: t.name, src: posterSrc(t.slug), mode: t.media?.poster?.mode || 'art' }));
  const fresh = sortTitles(all, 'newest').slice(0, 12);
  const certified = sortTitles(all.filter((t) => t.certified), 'critic');
  const splits = [...all].sort((a, b) => Math.abs(b.audiencePct - b.criticPct) - Math.abs(a.audiencePct - a.criticPct)).slice(0, 3);
  const series = sortTitles(all.filter((t) => t.kind === 'series'), 'audience');
  const south = sortTitles(all.filter((t) => ['Tamil', 'Telugu', 'Malayalam', 'Kannada'].includes(t.language)), 'trending');
  const counts = Object.fromEntries(LANGUAGES.map((l) => [l, all.filter((t) => t.language === l || t.alsoLanguages.includes(l)).length]));

  return (
    <div className="home">
      <Spotlight>
        {spot.map((t, i) => (
          <Slide key={t.slug} t={t} rank={i + 1} first={i === 0} thumbs={thumbs}
            stack={[spot[(i + 1) % spot.length], spot[(i + 2) % spot.length]]} />
        ))}
      </Spotlight>

      <div className="shelves">
        <TopRail titles={trending.slice(0, 10)} />

        <Rail title="New releases" sub="theatres and OTT" href="/browse?sort=newest" titles={fresh} />

        <section className="rail">
          <RailHead title="Pick a language" sub="अपनी भाषा चुनें" href="/browse" more="Browse all" />
          <ul className="lang-tiles">
            {LANGUAGES.map((l) => {
              const [a, b] = PALETTES[l];
              return (
                <li key={l}>
                  <Link href={`/browse?language=${l}`} className="lang-tile" style={{ '--a': a, '--b': b }}>
                    <span className="lang-tile-script" lang={LANG_CODE[l]}>{AUTONYM[l]}</span>
                    <span className="lang-tile-en">{l}</span>
                    <span className="lang-tile-n">{counts[l]} {counts[l] === 1 ? 'title' : 'titles'}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        <Interval />

        <Rail title="Certified Sahi" sub="critics and audiences agree" href="/browse?certified=1&sort=critic" titles={certified} />

        <section className="rail">
          <RailHead title="Critics vs Janta" sub="where they split" href="/about" more="How scores work" />
          <div className="vs-grid">{splits.map((t) => <SplitCard key={t.slug} t={t} />)}</div>
        </section>

        <Rail title="South Indian blockbusters" sub="Tamil · Telugu · Malayalam · Kannada" href="/browse?sort=trending" titles={south} />
        <Rail title="OTT series" sub="binge-worthy, by audience score" href="/browse?kind=series&sort=audience" titles={series} />
      </div>
    </div>
  );
}
