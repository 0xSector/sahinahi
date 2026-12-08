// @purpose Title page: blurred-poster hero with facts, the Sahi-meter (critics) and Janta-meter
// (audience), the Certified Sahi certificate, cast with credited photos, the rating form, audience
// and sample critic reviews, and more titles in the same language.
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { headers } from 'next/headers';
import Ticket from '../../../components/Ticket';
import Celebrate from '../../../components/Celebrate';
import Poster, { Backdrop } from '../../../components/Poster';
import SafeImg from '../../../components/SafeImg';
import { Meter, Certificate, VerdictMark, Icon } from '../../../components/Marks';
import { Rail } from '../../../components/Rail';
import { getTitle, criticReviews, audienceReviews, myReview, allTitles, sortTitles, AUTONYM } from '../../../lib/data.mjs';
import { currentUser } from '../../../lib/session.mjs';
import { CERT } from '../../../lib/scores.mjs';
import { photoSrc } from '../../../lib/media-paths.mjs';
import { rateAction, removeRatingAction } from '../../actions';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const t = await getTitle(slug);
  if (!t) return { title: 'Not found' };
  return { title: `${t.name} (${t.year})`, description: `${t.name}: critics ${t.criticPct}% Sahi, audience ${t.audiencePct}% Sahi. ${t.logline}` };
}

function fmtDate(d) {
  return new Date(`${d}T00:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

function ago(ts) {
  const s = Math.max(1, Math.round((Date.now() - new Date(ts).getTime()) / 1000));
  if (s < 60) return 'just now';
  if (s < 3600) return `${Math.round(s / 60)} min ago`;
  if (s < 86400) return `${Math.round(s / 3600)} h ago`;
  return `${Math.round(s / 86400)} d ago`;
}

const initials = (n) => n.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();

export default async function TitlePage({ params, searchParams }) {
  const { slug } = await params;
  const sp = await searchParams;
  const t = await getTitle(slug);
  if (!t) notFound();
  const [user, critics, audience, all] = await Promise.all([currentUser(), criticReviews(t.id), audienceReviews(t.id), allTitles()]);
  const mine = user ? await myReview(t.id, user.id) : null;
  const h = await headers();
  const shareUrl = `${h.get('x-forwarded-proto') || 'https'}://${h.get('host')}/title/${t.slug}`;
  const justRated = Boolean(sp.rated && mine);
  const cast = t.media?.cast || {};
  const more = sortTitles(all.filter((x) => x.slug !== t.slug && (x.language === t.language || x.alsoLanguages.includes(t.language))), 'trending');
  const runtime = t.kind === 'series' ? `${t.seasons} ${t.seasons === 1 ? 'season' : 'seasons'}` : `${Math.floor(t.runtimeMin / 60)}h ${t.runtimeMin % 60}m`;

  return (
    <article className="tp" data-certified={t.certified ? 'yes' : 'no'}>
      <header className="tp-hero">
        <Backdrop t={t} priority />
        {t.nativeName && <span className="tp-watermark" lang={t.media?.nativeLang} aria-hidden="true">{t.nativeName}</span>}
        <div className="tp-hero-inner">
          <div className="tp-poster"><Poster t={t} sizes="(max-width: 760px) 55vw, 300px" priority /></div>
          <div className="tp-info">
            <p className="tp-crumbs">
              <Link href={`/browse?language=${t.language}`}><span lang={t.media?.nativeLang}>{AUTONYM[t.language]}</span> {t.language}</Link>
              {t.alsoLanguages.map((l) => <span key={l}> · <Link href={`/browse?language=${l}`}>{l}</Link></span>)}
              {' · '}{t.kind === 'series' ? 'OTT series' : 'Film'}
            </p>
            {t.nativeName && <p className="tp-native" lang={t.media?.nativeLang}>{t.nativeName}</p>}
            <h1 className="tp-title">{t.name}</h1>
            <ul className="chips">
              <li>{t.kind === 'series' ? t.platform : fmtDate(t.releaseDate)}</li>
              <li>{runtime}</li>
              {t.genres.map((g) => <li key={g}><Link href={`/browse?genre=${g}`}>{g}</Link></li>)}
            </ul>
            <p className="tp-logline">{t.logline}</p>
            <div className="tp-meters">
              <Meter kind="critic" pct={t.criticPct} sahi={t.criticSahi} total={t.criticTotal}
                dataAttrs={{ 'data-score': 'critic', 'data-pct': t.criticPct ?? '', 'data-count': t.criticTotal }} />
              <Meter kind="janta" pct={t.audiencePct} sahi={t.audSahi} total={t.audTotal}
                dataAttrs={{ 'data-score': 'audience', 'data-pct': t.audiencePct ?? '', 'data-count': t.audTotal }} />
              {t.certified && <Certificate t={t} />}
            </div>
            {!t.certified && (
              <p className="cert-miss">Not Certified Sahi. Needs critics at {CERT.minCriticPct}%+ over {CERT.minCriticReviews}+ reviews and audiences at {CERT.minAudiencePct}%+ over {CERT.minAudienceRatings}+ ratings.</p>
            )}
            <div className="slide-actions">
              <a href="#rate" className="cta-btn cta-lg">Rate it</a>
              {t.media?.wikipedia && <a href={t.media.wikipedia} className="ghost-btn ghost-lg" rel="noopener">About this {t.kind === 'series' ? 'show' : 'film'} ↗</a>}
            </div>
          </div>
        </div>
      </header>

      <div className="tp-body">
        <section className="tp-section">
          <h2 className="tp-h2">Cast &amp; crew</h2>
          <ul className="cast">
            <li className="person">
              <span className="person-photo person-initials" aria-hidden="true">{initials(t.director)}</span>
              <span className="person-name">{t.director}</span>
              <span className="person-role">{t.kind === 'series' ? 'Creator / director' : 'Director'}</span>
            </li>
            {t.cast.map((name) => {
              const c = cast[name] || {};
              return (
                <li className="person" key={name}>
                  {c.photo ? (
                    <span className="person-photo">
                      <SafeImg src={photoSrc(name, c.photo)} alt={name} fill sizes="96px" className="person-img" />
                      <span className="person-initials person-fallback" aria-hidden="true">{initials(name)}</span>
                    </span>
                  ) : (
                    <span className="person-photo person-initials" aria-hidden="true">{initials(name)}</span>
                  )}
                  <span className="person-name">{c.wiki ? <a href={c.wiki} rel="noopener">{name}</a> : name}</span>
                  {c.credit ? (
                    <a className="person-credit" href={c.credit.page} rel="noopener" title={`Photo: ${c.credit.artist}, ${c.credit.license}`}>Photo · {c.credit.license}</a>
                  ) : <span className="person-role">Cast</span>}
                </li>
              );
            })}
          </ul>
        </section>

        <section id="rate" className="rate">
          <div className="rate-head">
            <h2 className="tp-h2">Your verdict</h2>
            <p className="rate-sub">Sahi or Nahi? Your rating joins the Janta-meter the moment you post it.</p>
          </div>
          {justRated && <Ticket t={t} username={user.username} verdict={mine.verdict} shareUrl={shareUrl} />}
          {justRated && mine.verdict === 'sahi' && <Celebrate />}
          {sp.removed && <p className="flash" role="status">Your rating was removed.</p>}
          {sp.error && <p className="flash flash-err" role="alert">{String(sp.error).slice(0, 120)}</p>}
          {user ? (
            <form action={rateAction} className="rate-form">
              <input type="hidden" name="slug" value={t.slug} />
              <fieldset className="verdict-pick">
                <legend className="sr-only">Sahi or Nahi</legend>
                <label className="pick pick-sahi">
                  <input type="radio" name="verdict" value="sahi" defaultChecked={mine?.verdict === 'sahi'} required />
                  <span className="pick-face"><Icon kind="janta" verdict="sahi" size={46} /><span className="pick-word"><span lang="hi">सही</span>Sahi</span><span className="pick-hint">Worth it</span></span>
                </label>
                <label className="pick pick-nahi">
                  <input type="radio" name="verdict" value="nahi" defaultChecked={mine?.verdict === 'nahi'} />
                  <span className="pick-face"><Icon kind="janta" verdict="nahi" size={46} /><span className="pick-word"><span lang="hi">नहीं</span>Nahi</span><span className="pick-hint">Skip it</span></span>
                </label>
              </fieldset>
              <label htmlFor="body" className="sr-only">Short review</label>
              <textarea id="body" name="body" maxLength={280} rows={3} placeholder="One or two lines on why (optional, 280 characters)" defaultValue={mine?.body || ''} />
              <div className="rate-actions">
                <button type="submit" className="cta-btn cta-lg">{mine ? 'Update my rating' : 'Post my rating'}</button>
                <span className="rate-as">as @{user.username}</span>
              </div>
            </form>
          ) : (
            <div className="rate-gate">
              <Link href={`/login?next=/title/${t.slug}%23rate`} className="cta-btn cta-lg">Log in to rate</Link>
              <span>or <Link href={`/signup?next=/title/${t.slug}%23rate`}>create an account</Link>. A username and a password, nothing else.</span>
            </div>
          )}
          {mine && (
            <form action={removeRatingAction} className="remove-form">
              <input type="hidden" name="slug" value={t.slug} />
              <button type="submit" className="linkish">Remove my rating</button>
            </form>
          )}
        </section>

        <div className="reviews">
          <section className="review-col">
            <h2 className="tp-h2"><Icon kind="janta" verdict="sahi" size={26} /> Janta reviews</h2>
            {audience.length ? (
              <ul className="review-list">
                {audience.map((r, i) => (
                  <li key={i} className="review">
                    <VerdictMark kind="janta" verdict={r.verdict} size={28} />
                    <div>
                      <p className="review-who">@{r.username} <span>· {r.verdict === 'sahi' ? 'Sahi' : 'Nahi'} · {ago(r.updated_at)}</span></p>
                      {r.body && <p className="review-body">{r.body}</p>}
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="empty-inline">No signed-in reviews yet. The Janta-meter starts from sample counts; yours will be the first real one.</p>
            )}
          </section>
          <section className="review-col">
            <h2 className="tp-h2"><Icon kind="critic" verdict="sahi" size={26} /> Critic reviews <span className="sample-tag">sample data</span></h2>
            <ul className="review-list">
              {critics.map((c) => (
                <li key={c.outlet} className="review">
                  <VerdictMark kind="critic" verdict={c.verdict} size={28} />
                  <div>
                    <p className="review-body review-quote">{c.quote}</p>
                    <p className="review-who">{c.outlet}{c.is_sample ? <span> · sample outlet</span> : null}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <Rail title={`More in ${t.language}`} sub={AUTONYM[t.language]} href={`/browse?language=${t.language}`} titles={more} />
        <p className="tp-credit">Poster: <a href={t.media?.poster?.file} rel="noopener">Wikipedia</a>, shown to identify the title. Cast photos: Wikimedia Commons, <Link href="/credits">full credits</Link>.</p>
      </div>
    </article>
  );
}
