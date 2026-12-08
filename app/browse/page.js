// @purpose Browse and search: free-text search plus language, genre, type, certified and sort filters.
import Link from 'next/link';
import { TitleGrid } from '../../components/TitleCard';
import { searchTitles, genres as listGenres, LANGUAGES, SORTS } from '../../lib/data.mjs';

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
  const results = await searchTitles({ q, language, genre, kind, certified, sort });
  const active = [q && `“${q}”`, language, genre, kind && (kind === 'film' ? 'Films' : 'Series'), certified && 'Certified Sahi'].filter(Boolean);

  return (
    <div className="browse">
      <header className="page-head">
        <h1>{q ? <>Results for “{q}”</> : language ? `${language} titles` : 'Browse everything'}</h1>
        <p className="page-sub">{results.length} {results.length === 1 ? 'title' : 'titles'}{active.length ? ` · ${active.join(' · ')}` : ''}</p>
      </header>

      <form className="filters" action="/browse">
        <div className="field field-q">
          <label htmlFor="bq">Search</label>
          <input id="bq" name="q" type="search" defaultValue={q} placeholder="Title, actor, director" />
        </div>
        <div className="field">
          <label htmlFor="language">Language</label>
          <select id="language" name="language" defaultValue={language}>
            <option value="">All languages</option>
            {LANGUAGES.map((l) => <option key={l} value={l}>{l}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="genre">Genre</label>
          <select id="genre" name="genre" defaultValue={genre}>
            <option value="">All genres</option>
            {allGenres.map((g) => <option key={g} value={g}>{g}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="kind">Type</label>
          <select id="kind" name="kind" defaultValue={kind}>
            <option value="">Films and series</option>
            <option value="film">Films</option>
            <option value="series">OTT series</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="sort">Sort by</label>
          <select id="sort" name="sort" defaultValue={sort}>
            {Object.entries(SORTS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
        </div>
        <label className="check">
          <input type="checkbox" name="certified" value="1" defaultChecked={certified} /> Certified Sahi only
        </label>
        <div className="filter-actions">
          <button type="submit" className="btn">Apply</button>
          {active.length > 0 && <Link href="/browse" className="linkish">Clear</Link>}
        </div>
      </form>

      {results.length ? (
        <TitleGrid titles={results} />
      ) : (
        <div className="empty">
          <p>Nothing matches that yet.</p>
          <p>Try a lead actor&apos;s name, drop a filter, or <Link href="/browse">see all {LANGUAGES.length} languages</Link>.</p>
        </div>
      )}
    </div>
  );
}
