// @purpose Section rails (OTT-style horizontal shelves) and the native-script language tabs.
import Link from 'next/link';
import { RailScroller } from './Scroller';
import { TitleCard, TopCard } from './TitleCard';
import { AUTONYM, LANG_CODE, LANGUAGES } from '../lib/data.mjs';

export function RailHead({ title, sub, href, more = 'See all' }) {
  return (
    <div className="rail-head">
      <h2>{title}{sub && <span className="rail-sub">{sub}</span>}</h2>
      {href && <Link href={href} className="rail-more">{more} <span aria-hidden="true">→</span></Link>}
    </div>
  );
}

export function Rail({ title, sub, href, titles }) {
  if (!titles.length) return null;
  return (
    <section className="rail">
      <RailHead title={title} sub={sub} href={href} />
      <RailScroller label={title}>
        {titles.map((t) => <div role="listitem" className="rail-item" key={t.slug}><TitleCard t={t} sizes="180px" /></div>)}
      </RailScroller>
    </section>
  );
}

export function TopRail({ titles }) {
  return (
    <section className="rail rail-top">
      <RailHead title="Top 10 in India" sub="this week" href="/browse?sort=trending" more="Full chart" />
      <RailScroller label="Top 10 in India">
        {titles.map((t, i) => <div role="listitem" className="rail-item rail-item-top" key={t.slug}><TopCard t={t} rank={i + 1} /></div>)}
      </RailScroller>
    </section>
  );
}

// Language tabs written in each language's own script.
export function LangTabs({ active = '', base = '/browse', params = {}, counts }) {
  const href = (lang) => {
    const q = new URLSearchParams({ ...params, ...(lang ? { language: lang } : {}) });
    if (!lang) q.delete('language');
    const s = q.toString();
    return s ? `${base}?${s}` : base;
  };
  return (
    <nav className="langs" aria-label="Languages">
      <Link href={href('')} className={`lang ${!active ? 'is-on' : ''}`} aria-current={!active ? 'page' : undefined}>
        <span className="lang-script" lang="hi">सब</span><span className="lang-en">All</span>
      </Link>
      {LANGUAGES.map((l) => (
        <Link key={l} href={href(l)} className={`lang ${active === l ? 'is-on' : ''}`} aria-current={active === l ? 'page' : undefined}>
          <span className="lang-script" lang={LANG_CODE[l]}>{AUTONYM[l]}</span>
          <span className="lang-en">{l}{counts ? ` · ${counts[l]}` : ''}</span>
        </Link>
      ))}
    </nav>
  );
}
