// @purpose The single-screen ticket stub shown after a rating: admit one, balcony seat, the verdict
// stamped across it, and a WhatsApp share link. Seat and ticket number are derived from the
// username and title so the same rating always prints the same ticket.
import { Icon } from './Marks';

function hash(s) {
  let h = 2166136261;
  for (const ch of s) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0;
  return h;
}

export default function Ticket({ t, username, verdict, shareUrl }) {
  const h = hash(`${username}:${t.slug}`);
  const row = 'ABCDEFGHJKLMNP'[h % 14];
  const seat = (h >>> 4) % 32 + 1;
  const no = String((h >>> 9) % 1000000).padStart(6, '0');
  const date = new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' });
  const word = verdict === 'sahi' ? 'Sahi' : 'Nahi';
  const shareText = `I said ${word} to ${t.name} on SahiNahi. Critics ${t.criticPct}%, audience ${t.audiencePct}%. ${shareUrl}`;
  return (
    <div className="ticket-wrap" role="status">
      <p className="sr-only">Saved. You said {word}; the Janta-meter now includes your rating.</p>
      <div className={`ticket ticket-${verdict}`} aria-hidden="true">
        <div className="ticket-main">
          <div className="ticket-top">
            <span className="ticket-house">SahiNahi Talkies</span>
            <span className="ticket-no">No. {no}</span>
          </div>
          <span className="ticket-admit">Admit one</span>
          <span className="ticket-title">{t.name}</span>
          {t.nativeName && <span className="ticket-native" lang={t.media?.nativeLang}>{t.nativeName}</span>}
          <div className="ticket-seat">
            <span><small>Class</small>Balcony</span>
            <span><small>Row</small>{row}</span>
            <span><small>Seat</small>{seat}</span>
            <span><small>Date</small>{date}</span>
          </div>
          <span className={`ticket-stamp stamp-${verdict}`}>{word}<small lang="hi">{verdict === 'sahi' ? 'सही' : 'नहीं'}</small></span>
        </div>
        <div className="ticket-stub">
          <Icon kind="janta" verdict={verdict} size={44} />
          <span className="ticket-stub-word">{word}</span>
          <span className="ticket-stub-user">@{username}</span>
        </div>
      </div>
      <div className="ticket-actions">
        <p>Saved. Your <strong>{word}</strong> is in the Janta-meter.</p>
        <a className="ghost-btn" href={`https://wa.me/?text=${encodeURIComponent(shareText)}`} target="_blank" rel="noopener">Share on WhatsApp</a>
      </div>
    </div>
  );
}
