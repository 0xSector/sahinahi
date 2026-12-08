// @purpose Brand marks: the fresh marigold (Sahi), the wilted flower (Nahi), the
// film-certificate style Certified Sahi stamp, and the score readout that pairs them.
import { verdictOf } from '../lib/scores.mjs';

const r1 = (n) => Math.round(n * 10) / 10;

// One shared sprite per page; every icon below is a <use> of these symbols.
export function MarkSprite() {
  const petals = Array.from({ length: 14 }, (_, i) => r1(i * (360 / 14)));
  const wilt = [0, 50, 95, 150, 205, 250, 310];
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <symbol id="sn-sahi" viewBox="0 0 40 40">
        {petals.map((a) => <ellipse key={a} cx="20" cy="9.5" rx="4.2" ry="8" fill="var(--marigold)" transform={`rotate(${a} 20 20)`} />)}
        {petals.map((a) => <ellipse key={`i${a}`} cx="20" cy="13" rx="2.6" ry="5.2" fill="var(--marigold-deep)" transform={`rotate(${r1(a + 13)} 20 20)`} />)}
        <circle cx="20" cy="20" r="4.6" fill="var(--vermilion)" />
      </symbol>
      <symbol id="sn-nahi" viewBox="0 0 40 40">
        <path d="M21 22 C 27 26, 30 31, 27 38" stroke="var(--ash-deep)" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <g transform="rotate(28 18 18)">
          {wilt.map((a, i) => (
            <ellipse key={a} cx="18" cy="9" rx={i % 2 ? 3.2 : 3.8} ry={i % 3 ? 6.4 : 7.4} fill="var(--ash)" transform={`rotate(${a} 18 18) translate(0 ${i % 2 ? 2.5 : 1})`} />
          ))}
          <circle cx="18" cy="18" r="4" fill="var(--ash-deep)" />
        </g>
      </symbol>
    </svg>
  );
}

export function Marigold({ size = 28, title = 'Sahi' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" role="img" aria-label={title} className="mark mark-sahi">
      <title>{title}</title>
      <use href="#sn-sahi" />
    </svg>
  );
}

export function Wilted({ size = 28, title = 'Nahi' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" role="img" aria-label={title} className="mark mark-nahi">
      <title>{title}</title>
      <use href="#sn-nahi" />
    </svg>
  );
}

export function VerdictMark({ verdict, size }) {
  return verdict === 'sahi' ? <Marigold size={size} /> : <Wilted size={size} />;
}

export function Score({ pct, count, label, size = 'md' }) {
  const v = verdictOf(pct);
  const iconSize = size === 'lg' ? 56 : size === 'sm' ? 20 : 30;
  return (
    <div className={`score score-${size}`}>
      {v ? <VerdictMark verdict={v} size={iconSize} /> : <span className="mark-empty" style={{ width: iconSize, height: iconSize }} />}
      <div className="score-text">
        <span className="score-pct">{pct === null ? '—' : `${pct}%`}</span>
        {label && <span className="score-label">{label}</span>}
        {count !== undefined && size !== 'sm' && <span className="score-count">{count.toLocaleString('en-IN')} {count === 1 ? 'review' : 'reviews'}</span>}
      </div>
    </div>
  );
}

export function CertifiedStamp() {
  return (
    <div className="stamp" role="img" aria-label="Certified Sahi">
      <span className="stamp-top">Certified</span>
      <span className="stamp-main">SAHI</span>
      <span className="stamp-hi" lang="hi">प्रमाणित सही</span>
    </div>
  );
}

export function CertifiedTag() {
  return (
    <span className="cert-tag" title="Certified Sahi">
      <Marigold size={14} title="Certified Sahi" /> Certified Sahi
    </span>
  );
}
