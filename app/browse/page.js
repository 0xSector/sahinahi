// @purpose Browse and search: native-script language tabs, genre and type chips, sort, certified
// toggle and free-text search, all as plain links and GET forms.
import Link from 'next/link';
import { TitleGrid } from '../../components/TitleCard';
import { LangTabs } from '../../components/Rail';
import { searchTitles, genres as listGenres, LANGUAGES, SORTS, AUTONYM, allTitles } from '../../lib/data.mjs';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Browse' };

export default async function Browse({ searchParams }) {
  const sp = await searchParams;
  const q = String(sp.q || '').slice(0, 80);
  const language = LANGUAGES.includes(sp.language) ? sp.language : '';
  const allGenres = await listGenres();
  const genre = allGenres.includes(sp.genre) ? sp.genre : '';
  const kind = ['film', 'series'].includes(sp.kind) ? sp.kind : '';
  const certified = sp.certified === '1';
  const sort = SORTS[sp.sort] ? sp.sort : 'trending';
  const [results, everything] = await Promise.all([searchTitles({ q, language, genre, kind, certified, sort }), allTitles()]);
  const counts = Object.fromEntries(LANGUAGES.map((l) => [l, everything.filter((t) => t.language === l || t.alsoLanguages.includes(l)).length]));

  const state = { ...(q && { q }), ...(language && { language }), ...(genre && { genre }), ...(kind && { kind }), ...(certified && { certified: '1' }), ...(sort !== 'trending' && { sort }) };
  const link = (patch) => {
    const next = { ...state, ...patch };
    for (const k of Object.keys(next)) if (next[k] === '' || next[k] === undefined || next[k] === null) delete next[k];
    const s = new URLSearchParams(next).toString();
    return s ? `/browse?${s}` : '/browse';
  };
  const { language: _l, ...withoutLang } = state;
  const heading = q ? `Results for “${q}”` : language ? `${language} films and shows` : certified ? 'Certified Sahi' : 'Browse everything';
  const active = [language, genre, kind && (kind === 'film' ? 'Films' : 'Series'), certified && 'Certified Sahi'].filter(Boolean);

  return (
    <div className="browse">
      <header className="browse-head">
        <div>
          {language && <p className="browse-script" lang="hi">{AUTONYM[language]}</p>}
          <h1>{heading}</h1>
          <p className="page-sub">{results.length} {results.length === 1 ? 'title' : 'titles'}{active.length ? ` · ${active.join(' · ')}` : ''}</p>
        </div>
        <form className="browse-search" action="/browse" role="search">
          {Object.entries(withoutLang).filter(([k]) => k !== 'q').map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />)}
          {language && <input type="hidden" name="language" value={language} />}
          <label htmlFor="bq" className="sr-only">Search</label>
          <input id="bq" name="q" type="search" defaultValue={q} placeholder="Title, actor or director" />
          <button type="submit" className="cta-btn">Search</button>
        </form>
      </header>

      <LangTabs active={language} params={withoutLang} counts={counts} />

      <div className="filters" role="group" aria-label="Filters">
        <div className="chip-row" aria-label="Type">
          <Link className={`chip ${!kind ? 'is-on' : ''}`} href={link({ kind: '' })}>Films + series</Link>
          <Link className={`chip ${kind === 'film' ? 'is-on' : ''}`} href={link({ kind: 'film' })}>Films</Link>
          <Link className={`chip ${kind === 'series' ? 'is-on' : ''}`} href={link({ kind: 'series' })}>OTT series</Link>
          <span className="chip-sep" aria-hidden="true" />
          <Link className={`chip chip-cert ${certified ? 'is-on' : ''}`} href={link({ certified: certified ? '' : '1' })}>Certified Sahi only</Link>
        </div>
        <div className="chip-row chip-scroll" aria-label="Genre">
          <Link className={`chip ${!genre ? 'is-on' : ''}`} href={link({ genre: '' })}>All genres</Link>
          {allGenres.map((g) => <Link key={g} className={`chip ${genre === g ? 'is-on' : ''}`} href={link({ genre: g })}>{g}</Link>)}
        </div>
        <div className="sort-row" aria-label="Sort">
          <span>Sort</span>
          {Object.entries(SORTS).map(([k, v]) => <Link key={k} className={`sort ${sort === k ? 'is-on' : ''}`} href={link({ sort: k === 'trending' ? '' : k })}>{v}</Link>)}
          {(active.length > 0 || q) && <Link href="/browse" className="clear">Clear all</Link>}
        </div>
      </div>

      {results.length ? (
        <TitleGrid titles={results} />
      ) : (
        <div className="empty">
          <p className="empty-big">Nothing showing for that.</p>
          <p>Try a lead actor&apos;s name, drop a filter, or <Link href="/browse">see every title</Link>.</p>
        </div>
      )}
    </div>
  );
}
