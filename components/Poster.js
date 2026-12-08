// @purpose Poster frame for a title. Official poster when we have one; landscape title cards sit on a
// blurred copy of themselves; series wordmarks sit on drawn key art. Drawn art is always underneath,
// so a failed image still leaves a designed poster.
import SafeImg from './SafeImg';
import { posterSrc } from '../lib/media-paths.mjs';

export const PALETTES = {
  Hindi:     ['oklch(0.45 0.17 30)', 'oklch(0.78 0.16 72)'],
  Tamil:     ['oklch(0.33 0.10 18)', 'oklch(0.82 0.15 88)'],
  Telugu:    ['oklch(0.30 0.10 275)', 'oklch(0.75 0.16 55)'],
  Malayalam: ['oklch(0.34 0.08 155)', 'oklch(0.85 0.10 92)'],
  Kannada:   ['oklch(0.42 0.17 25)', 'oklch(0.86 0.15 95)'],
  Bengali:   ['oklch(0.38 0.14 25)', 'oklch(0.92 0.03 85)'],
  Marathi:   ['oklch(0.55 0.15 50)', 'oklch(0.45 0.17 350)'],
};

function Art({ t, withTitle }) {
  const [a, b] = PALETTES[t.language] || PALETTES.Hindi;
  return (
    <div className="pf-art" style={{ '--a': a, '--b': b }} aria-hidden="true">
      {withTitle && (
        <>
          <span className="pf-art-kicker">{t.kind === 'series' ? `Series · ${t.platform}` : 'Film'}</span>
          <span className="pf-art-title">{t.name}</span>
          {t.nativeName && <span className="pf-art-native" lang={t.media?.nativeLang}>{t.nativeName}</span>}
        </>
      )}
    </div>
  );
}

export default function Poster({ t, sizes = '(max-width: 600px) 45vw, 200px', priority = false, className = '' }) {
  const p = t.media?.poster ? { ...t.media.poster, src: posterSrc(t.slug) } : null;
  const alt = `${t.name} ${t.kind === 'series' ? 'title card' : 'poster'}`;
  if (!p) {
    return <div className={`pf ${className}`}><Art t={t} withTitle /></div>;
  }
  if (p.mode === 'poster') {
    return (
      <div className={`pf ${className}`}>
        <Art t={t} withTitle />
        <SafeImg src={p.src} alt={alt} fill sizes={sizes} priority={priority} loading={priority ? undefined : 'eager'} className="pf-img" />
      </div>
    );
  }
  if (p.mode === 'wide') {
    return (
      <div className={`pf pf-wide ${className}`}>
        <Art t={t} withTitle={false} />
        <SafeImg src={p.src} alt="" aria-hidden="true" fill sizes="120px" loading="eager" className="pf-blur" />
        <div className="pf-wide-fit"><SafeImg src={p.src} alt={alt} width={p.w} height={p.h} sizes={sizes} priority={priority} loading={priority ? undefined : 'eager'} className="pf-fit" /></div>
        <span className="pf-wide-name">{t.name}</span>
      </div>
    );
  }
  // series wordmark on drawn key art
  return (
    <div className={`pf pf-logo ${className}`}>
      <Art t={t} withTitle={false} />
      <div className="pf-logo-fit"><SafeImg src={p.src} alt={alt} width={p.w} height={p.h} sizes={sizes} priority={priority} loading={priority ? undefined : 'eager'} className="pf-fit" /></div>
      <span className="pf-wide-name">{t.platform} · {t.seasons} {t.seasons === 1 ? 'season' : 'seasons'}</span>
    </div>
  );
}

// Blurred, darkened poster used behind heroes.
export function Backdrop({ t, priority = false }) {
  const p = t.media?.poster ? { ...t.media.poster, src: posterSrc(t.slug) } : null;
  const [a, b] = PALETTES[t.language] || PALETTES.Hindi;
  return (
    <div className="backdrop" style={{ '--a': a, '--b': b }} aria-hidden="true">
      {p && p.mode !== 'logo' && <SafeImg src={p.src} alt="" fill sizes="200px" priority={priority} className="backdrop-img" />}
    </div>
  );
}
