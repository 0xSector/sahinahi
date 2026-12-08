// @purpose The signed-in user's ratings.
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { currentUser } from '../../lib/session.mjs';
import { myReviews } from '../../lib/data.mjs';
import { VerdictMark } from '../../components/Marks';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'My ratings' };

export default async function Me() {
  const user = await currentUser();
  if (!user) redirect('/login?next=/me');
  const rows = await myReviews(user.id);
  const sahi = rows.filter((r) => r.verdict === 'sahi').length;
  return (
    <div className="me prose">
      <header className="page-head">
        <h1>@{user.username}</h1>
        <p className="page-sub">{rows.length ? `${rows.length} ${rows.length === 1 ? 'rating' : 'ratings'} · ${sahi} Sahi · ${rows.length - sahi} Nahi` : 'No ratings yet.'}</p>
      </header>
      {rows.length ? (
        <ul className="review-list">
          {rows.map((r) => (
            <li key={r.slug} className="review">
              <VerdictMark kind="janta" verdict={r.verdict} size={30} />
              <div>
                <p className="review-who"><Link href={`/title/${r.slug}`}>{r.name}</Link> <span>· {r.language} · {r.verdict === 'sahi' ? 'Sahi' : 'Nahi'}</span></p>
                {r.body && <p className="review-body">{r.body}</p>}
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="empty"><p>Start with something you watched recently. <Link href="/browse?sort=newest">Newest titles</Link></p></div>
      )}
    </div>
  );
}
