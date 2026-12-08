// @purpose The interval card: Indian films stop halfway for a break, so the homepage does too.
// Velvet curtains, the INTERVAL title card, the line every fan says about second halves, and the
// canteen vendor's cry between a samosa and a cutting chai.
import Link from 'next/link';
import { Icon } from './Marks';

function Samosa({ size = 64 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label="Samosa" className="samosa">
      <defs>
        <linearGradient id="samosa-crust" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="oklch(0.86 0.13 82)" />
          <stop offset="0.55" stopColor="oklch(0.72 0.15 62)" />
          <stop offset="1" stopColor="oklch(0.55 0.13 50)" />
        </linearGradient>
      </defs>
      <ellipse cx="32" cy="56" rx="24" ry="4" fill="oklch(0 0 0 / 0.35)" />
      <path d="M32 6 C 34 6, 35.5 7, 36.6 9 L 56 47 C 57.6 50.4, 55.6 53, 52 53 L 12 53 C 8.4 53, 6.4 50.4, 8 47 L 27.4 9 C 28.5 7, 30 6, 32 6 Z" fill="url(#samosa-crust)" stroke="oklch(0.48 0.11 45)" strokeWidth="1.4" />
      <path d="M32 9 L 32 50" stroke="oklch(0.55 0.12 50 / 0.55)" strokeWidth="1.3" />
      {[16, 22, 28, 34, 40, 46].map((y) => <path key={y} d={`M${32 - (y - 8) * 0.5} ${y} q 2 1.5 4 0`} stroke="oklch(0.95 0.06 85 / 0.55)" strokeWidth="1" fill="none" />)}
      {[14, 20, 26, 32, 38, 44, 50].map((x) => <circle key={x} cx={x} cy="51.6" r="1.1" fill="oklch(0.50 0.11 45 / 0.7)" />)}
    </svg>
  );
}

export default function Interval() {
  return (
    <section className="interval" id="interval" aria-label="Interval">
      <div className="interval-curtain interval-curtain-l" aria-hidden="true" />
      <div className="interval-curtain interval-curtain-r" aria-hidden="true" />
      <div className="interval-card">
        <p className="interval-hi" lang="hi">मध्यांतर</p>
        <h2 className="interval-word">Interval</h2>
        <p className="interval-line" lang="hi">Asli picture interval ke baad shuru hoti hai.</p>
        <p className="interval-gloss">The real film starts after the interval.</p>
        <div className="interval-canteen">
          <Samosa size={50} />
          <p className="interval-cry" lang="hi"><span>Samosa!</span> <span>Garam chai!</span> <span>Cold drink!</span></p>
          <Icon kind="janta" verdict="sahi" size={46} label="" />
        </div>
        <Link href="/browse?sort=newest" className="cta-btn">Rate a recent release</Link>
      </div>
    </section>
  );
}
