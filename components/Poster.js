// @purpose Poster art drawn in code: a hand-painted-billboard style SVG for each title, with
// a palette per language and a motif picked from the slug. No third-party poster images.

const PALETTES = {
  Hindi:     { bg: 'oklch(0.52 0.19 32)',  accent: 'oklch(0.80 0.16 75)', ink: 'oklch(0.97 0.02 85)', shade: 'oklch(0.38 0.15 30)' },
  Tamil:     { bg: 'oklch(0.34 0.11 20)',  accent: 'oklch(0.82 0.16 88)', ink: 'oklch(0.96 0.03 85)', shade: 'oklch(0.26 0.08 20)' },
  Telugu:    { bg: 'oklch(0.33 0.10 275)', accent: 'oklch(0.76 0.17 55)', ink: 'oklch(0.97 0.02 85)', shade: 'oklch(0.25 0.08 275)' },
  Malayalam: { bg: 'oklch(0.40 0.09 150)', accent: 'oklch(0.86 0.10 90)', ink: 'oklch(0.97 0.02 90)', shade: 'oklch(0.30 0.07 150)' },
  Kannada:   { bg: 'oklch(0.50 0.19 25)',  accent: 'oklch(0.88 0.16 95)', ink: 'oklch(0.98 0.02 95)', shade: 'oklch(0.36 0.14 25)' },
  Bengali:   { bg: 'oklch(0.94 0.02 85)',  accent: 'oklch(0.52 0.20 28)', ink: 'oklch(0.22 0.03 40)', shade: 'oklch(0.85 0.03 80)' },
  Marathi:   { bg: 'oklch(0.72 0.16 55)',  accent: 'oklch(0.42 0.17 350)', ink: 'oklch(0.22 0.04 40)', shade: 'oklch(0.62 0.15 50)' },
};

function hash(s) {
  let h = 2166136261;
  for (const ch of s) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0;
  return h;
}

function wrap(name, max) {
  const words = name.replace(/:/g, ':').split(/\s+/);
  const lines = [];
  let cur = '';
  for (const w of words) {
    if ((cur + ' ' + w).trim().length <= max) cur = (cur + ' ' + w).trim();
    else { if (cur) lines.push(cur); cur = w; }
  }
  if (cur) lines.push(cur);
  return lines.slice(0, 4);
}

function Motif({ kind, p, h }) {
  switch (kind) {
    case 0: // rising sun
      return (
        <g>
          <circle cx="100" cy={110 + (h % 30)} r="78" fill={p.accent} opacity="0.95" />
          {Array.from({ length: 18 }, (_, i) => (
            <rect key={i} x="99" y="0" width="2" height="300" fill={p.shade} opacity="0.35" transform={`rotate(${i * 10} 100 ${110 + (h % 30)})`} />
          ))}
        </g>
      );
    case 1: // concentric arches, like a single-screen proscenium
      return (
        <g fill="none" stroke={p.accent} strokeWidth="7">
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i} d={`M ${18 + i * 16} 230 V ${120 + i * 12} A ${82 - i * 16} ${82 - i * 16} 0 0 1 ${182 - i * 16} ${120 + i * 12} V 230`} opacity={1 - i * 0.15} />
          ))}
        </g>
      );
    case 2: // diagonal billboard bands
      return (
        <g transform="rotate(-24 100 150)">
          <rect x="-60" y="70" width="320" height="34" fill={p.accent} />
          <rect x="-60" y="116" width="320" height="10" fill={p.accent} opacity="0.8" />
          <rect x="-60" y="138" width="320" height="4" fill={p.accent} opacity="0.6" />
        </g>
      );
    case 3: // halftone
      return (
        <g fill={p.accent}>
          {Array.from({ length: 12 }, (_, r) => Array.from({ length: 10 }, (_, c) => (
            <circle key={`${r}-${c}`} cx={10 + c * 20 + (r % 2) * 10} cy={14 + r * 18} r={Math.max(0.6, 8 - r * 0.62)} />
          )))}
        </g>
      );
    default: // giant initial
      return null;
  }
}

export default function Poster({ title, className = '' }) {
  const p = PALETTES[title.language] || PALETTES.Hindi;
  const h = hash(title.slug);
  const motif = h % 5;
  const long = title.name.length > 14;
  const lines = wrap(title.name, long ? 11 : 9);
  const fs = lines.length >= 3 ? 25 : long ? 29 : 36;
  const baseY = 268 - (lines.length - 1) * (fs * 0.98);
  const id = `g-${title.slug}`;
  return (
    <svg viewBox="0 0 200 300" className={`poster ${className}`} role="img" aria-label={`${title.name} poster art`} preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.45" stopColor={p.bg} stopOpacity="0" />
          <stop offset="1" stopColor={p.shade} stopOpacity="0.95" />
        </linearGradient>
      </defs>
      <rect width="200" height="300" fill={p.bg} />
      <Motif kind={motif} p={p} h={h} />
      {motif === 4 && (
        <text x="-8" y="235" fontSize="250" fill={p.accent} opacity="0.9" style={{ fontFamily: 'var(--font-display)' }}>
          {title.name[0]}
        </text>
      )}
      <rect width="200" height="300" fill={`url(#${id})`} />
      <text x="14" y="24" fontSize="9.5" letterSpacing="2" fill={p.ink} style={{ fontFamily: 'var(--font-body)', fontWeight: 600 }}>
        {(title.kind === 'series' ? `SERIES · ${title.platform || ''}` : 'FILM').toUpperCase()}
      </text>
      {lines.map((l, i) => (
        <text key={i} x="14" y={baseY + i * fs * 0.98} fontSize={fs} fill={p.ink} style={{ fontFamily: 'var(--font-display)' }}>
          {l}
        </text>
      ))}
      <text x="14" y="288" fontSize="9" letterSpacing="1.5" fill={p.ink} opacity="0.85" style={{ fontFamily: 'var(--font-body)', fontWeight: 500 }}>
        {`${title.year} · ${title.language.toUpperCase()}`}
      </text>
    </svg>
  );
}
