'use client';
// @purpose Horizontal rail and spotlight carousel controls: arrow buttons and dots that scroll the
// track. Without JavaScript the tracks still scroll and snap by touch or trackpad.
import { useEffect, useRef, useState } from 'react';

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

export function Spotlight({ children, count }) {
  const ref = useRef(null);
  const [i, setI] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => setI(Math.round(el.scrollLeft / el.clientWidth));
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, []);
  const to = (n) => {
    const el = ref.current;
    if (!el) return;
    const k = (n + count) % count;
    el.scrollTo({ left: k * el.clientWidth, behavior: 'smooth' });
  };
  return (
    <section className="spot" aria-roledescription="carousel" aria-label="Spotlight">
      <div className="spot-track" ref={ref}>{children}</div>
      <div className="spot-controls">
        <button type="button" className="spot-arrow" onClick={() => to(i - 1)} aria-label="Previous title">‹</button>
        <div className="spot-dots">
          {Array.from({ length: count }, (_, n) => (
            <button key={n} type="button" className={`spot-dot ${n === i ? 'is-on' : ''}`} onClick={() => to(n)} aria-label={`Show title ${n + 1}`} aria-current={n === i} />
          ))}
        </div>
        <button type="button" className="spot-arrow" onClick={() => to(i + 1)} aria-label="Next title">›</button>
      </div>
    </section>
  );
}
