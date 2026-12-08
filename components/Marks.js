// @purpose Brand marks drawn once as an SVG sprite: the fresh marigold and the wilted one for
// critics, the full cutting-chai glass and the spilled one for the janta (audience). Also the
// score readouts, split bars and the Certified Sahi certificate card.
import { verdictOf } from '../lib/scores.mjs';

const r1 = (n) => Math.round(n * 10) / 10;

export function MarkSprite() {
  const outer = Array.from({ length: 16 }, (_, i) => r1(i * 22.5));
  const inner = Array.from({ length: 12 }, (_, i) => r1(i * 30 + 15));
  const wilt = [10, 62, 118, 170, 232, 290];
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="mg-petal" cx="50%" cy="50%" r="55%">
          <stop offset="0.35" stopColor="oklch(0.72 0.18 52)" />
          <stop offset="1" stopColor="oklch(0.84 0.17 78)" />
        </radialGradient>
        <linearGradient id="chai-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="oklch(0.78 0.09 70)" />
          <stop offset="0.18" stopColor="oklch(0.62 0.12 55)" />
          <stop offset="1" stopColor="oklch(0.45 0.10 45)" />
        </linearGradient>
      </defs>
      <symbol id="sn-sahi" viewBox="0 0 40 40">
        {outer.map((a) => <ellipse key={a} cx="20" cy="8" rx="3.6" ry="7.6" fill="url(#mg-petal)" transform={`rotate(${a} 20 20)`} />)}
        {inner.map((a) => <ellipse key={`i${a}`} cx="20" cy="12" rx="2.8" ry="5.4" fill="oklch(0.74 0.18 58)" transform={`rotate(${a} 20 20)`} />)}
        <circle cx="20" cy="20" r="5" fill="oklch(0.55 0.19 38)" />
        <circle cx="18.6" cy="18.6" r="1.6" fill="oklch(0.80 0.14 70)" opacity="0.7" />
      </symbol>
      <symbol id="sn-nahi" viewBox="0 0 40 40">
        <path d="M23 23 C 29 27, 31 32, 27.5 38.5" stroke="oklch(0.50 0.05 95)" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <g transform="rotate(32 18 18)">
          {wilt.map((a, i) => (
            <path key={a} d="M18 18 C 14 12, 15 5, 18 3 C 21 5, 22 12, 18 18 Z" fill={i % 2 ? 'oklch(0.56 0.04 60)' : 'oklch(0.48 0.04 55)'}
              transform={`rotate(${a} 18 18) translate(0 ${i % 2 ? 3 : 1.5}) scale(1 ${i % 3 ? 0.82 : 0.95})`} />
          ))}
          <circle cx="18" cy="18" r="4.2" fill="oklch(0.36 0.04 50)" />
        </g>
      </symbol>
      <symbol id="sn-chai" viewBox="0 0 40 40">
        <path d="M15 6 c -2 -2, 2 -3, 0 -5 M21 6.5 c -2 -2, 2 -3, 0 -5 M27 6 c -2 -2, 2 -3, 0 -5" stroke="oklch(0.92 0.02 80)" strokeOpacity="0.55" strokeWidth="1.3" fill="none" strokeLinecap="round" />
        <path d="M9.6 12.5 L 30.4 12.5 L 28 37 L 12 37 Z" fill="url(#chai-fill)" />
        <path d="M8.5 9 L 31.5 9 L 28.4 38 L 11.6 38 Z" fill="none" stroke="oklch(0.93 0.02 85)" strokeOpacity="0.85" strokeWidth="1.4" strokeLinejoin="round" />
        {[13.5, 17.2, 20.9, 24.6].map((x, i) => (
          <path key={x} d={`M${x + i * 0.5} 9.5 L ${x + 1.2 + i * 0.1} 37.5`} stroke="oklch(0.95 0.02 85)" strokeOpacity="0.28" strokeWidth="1" />
        ))}
        <ellipse cx="20" cy="12.6" rx="10.3" ry="1.3" fill="oklch(0.80 0.08 72)" />
      </symbol>
      <symbol id="sn-spill" viewBox="0 0 40 40">
        <ellipse cx="17" cy="35" rx="15" ry="3.2" fill="oklch(0.50 0.09 50)" opacity="0.85" />
        <circle cx="34" cy="33.5" r="1.2" fill="oklch(0.50 0.09 50)" />
        <g transform="rotate(-102 24 24)">
          <path d="M14 13 L 34 13 L 31.6 37 L 16.4 37 Z" fill="none" stroke="oklch(0.80 0.02 80)" strokeOpacity="0.75" strokeWidth="1.4" strokeLinejoin="round" />
          {[18.4, 22, 25.6].map((x) => <path key={x} d={`M${x} 13.5 L ${x + 0.6} 36.5`} stroke="oklch(0.85 0.02 80)" strokeOpacity="0.25" strokeWidth="1" />)}
          <path d="M16.2 33 L 31.8 33 L 31.6 37 L 16.4 37 Z" fill="oklch(0.50 0.09 50)" />
        </g>
      </symbol>
    </svg>
  );
}

const ICON = { critic: { sahi: 'sn-sahi', nahi: 'sn-nahi' }, janta: { sahi: 'sn-chai', nahi: 'sn-spill' } };
const LABEL = { sahi: 'Sahi', nahi: 'Nahi' };

export function Icon({ kind = 'critic', verdict = 'sahi', size = 24, label }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" role="img" aria-label={label || LABEL[verdict]} className={`mark mark-${verdict}`}>
      <use href={`#${ICON[kind][verdict]}`} />
    </svg>
  );
}

export function VerdictMark({ verdict, size = 22, kind = 'critic' }) {
  return <Icon kind={kind} verdict={verdict} size={size} />;
}

// Small inline score: icon + percent. Used on cards and rails.
export function Pill({ kind, pct, title }) {
  const v = verdictOf(pct);
  return (
    <span className={`pill pill-${kind}`} title={title}>
      {v ? <Icon kind={kind} verdict={v} size={17} /> : null}
      <span className="pill-pct">{pct === null ? '—' : `${pct}%`}</span>
    </span>
  );
}

// Big meter used in the hero and on title pages.
export function Meter({ kind, pct, sahi, total, size = 'lg', dataAttrs = {} }) {
  const v = verdictOf(pct);
  const name = kind === 'critic' ? 'Sahi-meter' : 'Janta-meter';
  const who = kind === 'critic' ? 'Critics' : 'Audience';
  const hi = kind === 'critic' ? 'समीक्षक' : 'जनता';
  const unit = kind === 'critic' ? (total === 1 ? 'review' : 'reviews') : (total === 1 ? 'rating' : 'ratings');
  return (
    <div className={`meter meter-${kind} meter-${size} ${v ? `is-${v}` : ''}`} {...dataAttrs}>
      <div className="meter-head">
        <span className="meter-name">{name}</span>
        <span className="meter-who">{who} <span lang="hi">· {hi}</span></span>
      </div>
      <div className="meter-body">
        {v ? <Icon kind={kind} verdict={v} size={size === 'lg' ? 58 : 40} /> : <span className="mark-empty" />}
        <span className="meter-pct">{pct === null ? '—' : pct}<small>%</small></span>
      </div>
      {size === 'lg' && total > 0 && (
        <div className="split" aria-label={`${sahi} Sahi, ${total - sahi} Nahi`}>
          <span className="split-sahi" style={{ width: `${(100 * sahi) / total}%` }} />
        </div>
      )}
      <span className="meter-count">{total.toLocaleString('en-IN')} {unit}{size === 'lg' && total > 0 ? ` · ${sahi} Sahi · ${total - sahi} Nahi` : ''}</span>
      {pct !== null && pct >= 90 && (
        <span className={`meter-tag meter-tag-${kind}`} title={kind === 'critic' ? 'Worth every rupee: 90% or more of critics said Sahi' : 'Strong as kadak chai: 90% or more of the audience said Sahi'}>
          {kind === 'critic' ? 'Paisa vasool' : 'Kadak chai'}
        </span>
      )}
    </div>
  );
}

// The certificate card that opens every Indian film, reworked as the Certified Sahi badge.
export function Certificate({ t, compact = false }) {
  return (
    <div className={`cert ${compact ? 'cert-compact' : ''}`} role="img" aria-label="Certified Sahi">
      <div className="cert-seal"><span>स</span></div>
      <div className="cert-text">
        <span className="cert-kicker">Certificate</span>
        <span className="cert-title">Certified Sahi</span>
        <span className="cert-hi" lang="hi">प्रमाणित सही</span>
        {!compact && t && (
          <span className="cert-fine">Critics {t.criticPct}% of {t.criticTotal} · Audience {t.audiencePct}% of {t.audTotal.toLocaleString('en-IN')}</span>
        )}
      </div>
    </div>
  );
}

export function CertSeal({ size = 30 }) {
  return (
    <span className="seal" style={{ width: size, height: size }} title="Certified Sahi" aria-label="Certified Sahi" role="img">
      <span>स</span>
    </span>
  );
}
