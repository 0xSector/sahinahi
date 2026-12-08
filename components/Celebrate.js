'use client';
// @purpose The "seeti maar" moment after a Sahi vote: a short shower of marigold petals, an
// optional whistle synthesised in the browser (no audio file, off until tapped), and the
// ?rated flag removed from the URL so a refresh does not replay it.
import { useEffect, useState } from 'react';

function whistle() {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return;
  const ctx = new Ctx();
  const now = ctx.currentTime;
  // Two-note fan whistle: a rising "wheet" then a falling "whee-oo", with a little vibrato.
  [[0, 0.32, 1900, 2900, 2700], [0.42, 0.62, 2900, 3300, 2100]].forEach(([start, dur, f0, f1, f2]) => {
    const osc = ctx.createOscillator();
    const vib = ctx.createOscillator();
    const vibGain = ctx.createGain();
    const gain = ctx.createGain();
    osc.type = 'sine';
    vib.frequency.value = 14;
    vibGain.gain.value = 40;
    vib.connect(vibGain).connect(osc.frequency);
    osc.frequency.setValueAtTime(f0, now + start);
    osc.frequency.exponentialRampToValueAtTime(f1, now + start + dur * 0.35);
    osc.frequency.exponentialRampToValueAtTime(f2, now + start + dur);
    gain.gain.setValueAtTime(0.0001, now + start);
    gain.gain.exponentialRampToValueAtTime(0.18, now + start + 0.03);
    gain.gain.setValueAtTime(0.18, now + start + dur - 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + start + dur);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now + start); vib.start(now + start);
    osc.stop(now + start + dur + 0.02); vib.stop(now + start + dur + 0.02);
  });
  setTimeout(() => ctx.close(), 1400);
}

export default function Celebrate() {
  const [petals, setPetals] = useState([]);
  useEffect(() => {
    const url = new URL(window.location.href);
    if (url.searchParams.has('rated')) {
      url.searchParams.delete('rated');
      window.history.replaceState(null, '', url.pathname + (url.search || '') + url.hash);
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setPetals(Array.from({ length: 34 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 0.9,
      dur: 2.2 + Math.random() * 1.6,
      size: 14 + Math.random() * 18,
      drift: (Math.random() - 0.5) * 160,
      spin: (Math.random() - 0.5) * 720,
    })));
    const t = setTimeout(() => setPetals([]), 4800);
    return () => clearTimeout(t);
  }, []);
  return (
    <>
      <div className="petals" aria-hidden="true">
        {petals.map((p) => (
          <svg key={p.id} className="petal" viewBox="0 0 40 40" width={p.size} height={p.size}
            style={{ left: `${p.left}%`, animationDelay: `${p.delay}s`, animationDuration: `${p.dur}s`, '--drift': `${p.drift}px`, '--spin': `${p.spin}deg` }}>
            <use href="#sn-sahi" />
          </svg>
        ))}
      </div>
      <button type="button" className="seeti" onClick={whistle}>
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" /><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
        Seeti maar
      </button>
    </>
  );
}
