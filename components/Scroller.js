'use client';
// @purpose Horizontal rail and spotlight carousel controls: arrow buttons and dots that scroll the
// track. Without JavaScript the tracks still scroll and snap by touch or trackpad.
import { useEffect, useRef, useState } from 'react';
import SafeImg from './SafeImg';

export function RailScroller({ children, label }) {
  const ref = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    update();
    el.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { el.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);
  const go = (dir) => ref.current?.scrollBy({ left: dir * ref.current.clientWidth * 0.85, behavior: 'smooth' });
  return (
    <div className="rail-wrap">
      <button type="button" className="rail-btn rail-prev" onClick={() => go(-1)} disabled={edge.start} aria-label={`Scroll ${label} back`}>‹</button>
      <div className="rail-track" ref={ref} role="list" aria-label={label}>{children}</div>
      <button type="button" className="rail-btn rail-next" onClick={() => go(1)} disabled={edge.end} aria-label={`Scroll ${label} forward`}>›</button>
    </div>
  );
}

// Spotlight track. Each slide carries its own SpotNav, so no shared state is needed.
export function Spotlight({ children }) {
  return (
    <section className="spot" aria-roledescription="carousel" aria-label="Spotlight">
      <div className="spot-track">{children}</div>
    </section>
  );
}

export function SpotNav({ index, thumbs }) {
  const count = thumbs.length;
  const go = (e, n) => {
    const track = e.currentTarget.closest('.spot-track');
    if (!track) return;
    const k = (n + count) % count;
    track.scrollTo({ left: k * track.clientWidth, behavior: 'smooth' });
  };
  return (
    <div className="spot-controls">
      <button type="button" className="spot-arrow" onClick={(e) => go(e, index - 1)} aria-label="Previous title">‹</button>
      <div className="spot-thumbs">
        {thumbs.map((t, n) => (
          <button key={t.slug} type="button" className={`spot-thumb spot-thumb-${t.mode} ${n === index ? 'is-on' : ''}`} onClick={(e) => go(e, n)} aria-label={`Show ${t.name}`} aria-current={n === index}>
            {t.src ? <SafeImg src={t.src} alt="" fill sizes="64px" loading="eager" /> : <span>{n + 1}</span>}
          </button>
        ))}
      </div>
      <button type="button" className="spot-arrow" onClick={(e) => go(e, index + 1)} aria-label="Next title">›</button>
    </div>
  );
}
