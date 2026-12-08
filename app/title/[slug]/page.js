// @purpose Title page: poster, facts, critic and audience Sahi%, Certified Sahi stamp, the
// rating form, audience reviews and the sample critic reviews.
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Poster from '../../../components/Poster';
import { Score, CertifiedStamp, VerdictMark, Marigold, Wilted } from '../../../components/Marks';
import { getTitle, criticReviews, audienceReviews, myReview } from '../../../lib/data.mjs';
import { currentUser } from '../../../lib/session.mjs';
import { CERT } from '../../../lib/scores.mjs';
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

export default async function TitlePage({ params, searchParams }) {
  const { slug } = await params;
  const sp = await searchParams;
  const t = await getTitle(slug);
  if (!t) notFound();
  const [user, critics, audience] = await Promise.all([currentUser(), criticReviews(t.id), audienceReviews(t.id)]);
  const mine = user ? await myReview(t.id, user.id) : null;
  const criticSahi = critics.filter((c) => c.verdict === 'sahi');
  const criticNahi = critics.filter((c) => c.verdict === 'nahi');

  return (
    <article className="title-page">
      <div className="title-hero">
        <div className="title-poster"><Poster title={t} /></div>
        <div className="title-info">
          <p className="kicker">
            <Link href={`/browse?language=${t.language}`}>{t.language}</Link>
            {t.alsoLanguages.map((l) => <span key={l}> · <Link href={`/browse?language=${l}`}>{l}</Link></span>)}
            {' · '}{t.kind === 'series' ? 'OTT series' : 'Film'}
          </p>
          <h1 className="title-name">{t.name}</h1>
          <p className="title-logline">{t.logline}</p>

          <div className="scoreboard">
            <div className="scoreboard-cell" data-score="critic" data-pct={t.criticPct ?? ''} data-count={t.criticTotal}>
              <span className="scoreboard-label">Critic Sahi%</span>
              <Score pct={t.criticPct} count={t.criticTotal} size="lg" />
            </div>
            <div className="scoreboard-cell" data-score="audience" data-pct={t.audiencePct ?? ''} data-count={t.audTotal}>
              <span className="scoreboard-label">Audience Sahi%</span>
              <Score pct={t.audiencePct} count={t.audTotal} size="lg" />
            </div>
            {t.certified && <div className="scoreboard-stamp"><CertifiedStamp /></div>}
          </div>
          {!t.certified && (
            <p className="cert-miss">Not Certified Sahi. Needs critics at {CERT.minCriticPct}%+ over {CERT.minCriticReviews}+ reviews and audiences at {CERT.minAudiencePct}%+.</p>
          )}

          <dl className="facts">
            <div><dt>{t.kind === 'series' ? 'Premiered' : 'Released'}</dt><dd>{fmtDate(t.releaseDate)}</dd></div>
            <div><dt>{t.kind === 'series' ? 'Created / directed by' : 'Director'}</dt><dd>{t.director}</dd></div>
            <div><dt>Cast</dt><dd>{t.cast.join(', ')}</dd></div>
            <div><dt>Genre</dt><dd>{t.genres.map((g, i) => <span key={g}>{i ? ', ' : ''}<Link href={`/browse?genre=${g}`}>{g}</Link></span>)}</dd></div>
            {t.kind === 'series'
              ? <div><dt>Streaming on</dt><dd>{t.platform} · {t.seasons} {t.seasons === 1 ? 'season' : 'seasons'}</dd></div>
              : <div><dt>Runtime</dt><dd>{Math.floor(t.runtimeMin / 60)} h {t.runtimeMin % 60} min</dd></div>}
          </dl>
        </div>
      </div>

      <section id="rate" className="rate">
        <h2>Your verdict</h2>
        {sp.rated && <p className="flash" role="status">Saved. You said <strong>{sp.rated === 'sahi' ? 'Sahi' : 'Nahi'}</strong>; the audience score now includes your rating.</p>}
        {sp.removed && <p className="flash" role="status">Your rating was removed.</p>}
        {sp.error && <p className="flash flash-err" role="alert">{String(sp.error).slice(0, 120)}</p>}
        {user ? (
          <form action={rateAction} className="rate-form">
            <input type="hidden" name="slug" value={t.slug} />
            <fieldset className="verdict-pick">
              <legend className="sr-only">Sahi or Nahi</legend>
              <label className="pick pick-sahi">
                <input type="radio" name="verdict" value="sahi" defaultChecked={mine?.verdict === 'sahi'} required />
                <span><Marigold size={34} /> Sahi</span>
              </label>
              <label className="pick pick-nahi">
                <input type="radio" name="verdict" value="nahi" defaultChecked={mine?.verdict === 'nahi'} />
                <span><Wilted size={34} /> Nahi</span>
              </label>
            </fieldset>
            <label htmlFor="body" className="sr-only">Short review</label>
            <textarea id="body" name="body" maxLength={280} rows={3} placeholder="One or two lines on why (optional, 280 characters)" defaultValue={mine?.body || ''} />
            <div className="rate-actions">
              <button type="submit" className="btn">{mine ? 'Update my rating' : 'Post my rating'}</button>
              <span className="rate-as">as @{user.username}</span>
            </div>
          </form>
        ) : (
          <p className="rate-gate"><Link href={`/login?next=/title/${t.slug}%23rate`} className="btn">Log in to rate</Link> or <Link href={`/signup?next=/title/${t.slug}%23rate`}>create an account</Link>. It takes a username and a password, nothing else.</p>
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
          <h2>Audience reviews</h2>
          {audience.length ? (
            <ul className="review-list">
              {audience.map((r, i) => (
                <li key={i} className="review">
                  <VerdictMark verdict={r.verdict} size={22} />
                  <div>
                    <p className="review-who">@{r.username} <span>· {r.verdict === 'sahi' ? 'Sahi' : 'Nahi'} · {ago(r.updated_at)}</span></p>
                    {r.body && <p className="review-body">{r.body}</p>}
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="empty-inline">No signed-in reviews yet. The audience score above starts from sample counts; yours will be the first real one.</p>
          )}
        </section>
        <section className="review-col">
          <h2>Critic reviews <span className="sample-tag">sample data</span></h2>
          <p className="split">{criticSahi.length} Sahi · {criticNahi.length} Nahi</p>
          <ul className="review-list">
            {critics.map((c) => (
              <li key={c.outlet} className="review">
                <VerdictMark verdict={c.verdict} size={22} />
                <div>
                  <p className="review-body">{c.quote}</p>
                  <p className="review-who">{c.outlet}{c.is_sample ? <span> · sample outlet</span> : null}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
}
