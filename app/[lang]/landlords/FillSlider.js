"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useT } from "@/lib/i18n/LangContext";

// "Watch your building fill up". A 300-unit tower: the owner's own team has
// leased 60% (home icon), 40% sits vacant. Dragging from "Internal only" to
// "With RentBolt" fills those vacancies with RentBolt leases (bolt), up to
// the 40% cap. Illustration only, and labelled as such.

const COLS = 15;
const ROWS = 20;
const TOTAL = COLS * ROWS;              // 300 units
const RB_MAX = Math.round(TOTAL * 0.4); // RentBolt fills at most 40%

// Deterministic shuffle so the same windows are vacant and fill in the same
// scattered order on every visit.
function plan() {
  const idx = Array.from({ length: TOTAL }, (_, i) => i);
  let seed = 11;
  for (let i = idx.length - 1; i > 0; i--) {
    seed = (seed * 9301 + 49297) % 233280;
    const j = Math.floor((seed / 233280) * (i + 1));
    [idx[i], idx[j]] = [idx[j], idx[i]];
  }
  const rank = new Array(TOTAL).fill(-1); // -1 = leased by the owner's team
  idx.slice(0, RB_MAX).forEach((w, r) => { rank[w] = r; });
  return rank;
}

const fill = (s, vars) => s.replace(/\{(\w+)\}/g, (_, k) => vars[k]);

// Icon shapes, drawn in a 10x10 box.
const BOLT = "M6.4 0 0 5.9h3.4L2.6 10 10 3.8H6.1z";
const HOME = "M5 .6 .4 4.6V10h3.3V6.8h2.6V10h3.3V4.6z";

export default function FillSlider() {
  const f = useT().partners.fill;
  const rank = useMemo(plan, []);
  const [value, setValue] = useState(0);

  // Plays itself once: when the panel comes into view the slider glides from
  // "Internal only" to "With RentBolt". Touching the slider stops it, and
  // people who ask for reduced motion see the finished state straight away.
  const panelRef = useRef(null);
  const touched = useRef(false);
  useEffect(() => {
    const el = panelRef.current;
    if (!el) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setValue(100);
      return;
    }
    let raf = 0;
    const play = () => {
      const start = performance.now(), duration = 3600, delay = 400;
      const step = now => {
        if (touched.current) return;
        const t = Math.min(1, Math.max(0, (now - start - delay) / duration));
        const eased = 1 - Math.pow(1 - t, 3);
        setValue(Math.round(eased * 100));
        if (t < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };
    const io = new IntersectionObserver(entries => {
      if (entries.some(e => e.isIntersecting)) { io.disconnect(); play(); }
    }, { threshold: 0.45 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []);
  const stopAuto = () => { touched.current = true; };
  const rb = Math.round((value / 100) * RB_MAX);
  const internal = TOTAL - RB_MAX;
  const vacant = RB_MAX - rb;
  const occupancy = Math.round(((internal + rb) / TOTAL) * 100);

  const cell = 17, gap = 4.5;
  const gridW = COLS * cell + (COLS - 1) * gap;
  const W = gridW + 48;
  const top = 34;
  const gridH = ROWS * cell + (ROWS - 1) * gap;
  const H = top + gridH + 64;

  return (
    <section className="fs-section">
      <div className="fs-panel" ref={panelRef}>
        <div className="fs-copy">
          <h2 className="fs-title">{f.title}</h2>
          <p className="fs-sub">{f.sub}</p>

          <div className="fs-occ" aria-live="polite">
            <span className="fs-occ-n">{occupancy}%</span>
            <span className="fs-occ-l">{f.occupied}</span>
          </div>

          <ul className="fs-legend">
            <li><span className="fs-key internal"><svg viewBox="0 0 10 10"><path d={HOME} /></svg></span>{f.internal}<b>{internal}</b></li>
            <li><span className="fs-key rb"><svg viewBox="0 0 10 10"><path d={BOLT} /></svg></span>{f.rentbolt}<b>{rb}</b></li>
            <li><span className="fs-key vacant" />{f.vacant}<b>{vacant}</b></li>
          </ul>

          <input
            className="fs-range"
            type="range" min="0" max="100" step="1"
            value={value}
            onChange={e => { stopAuto(); setValue(Number(e.target.value)); }}
            onPointerDown={stopAuto}
            onKeyDown={stopAuto}
            aria-label={f.label}
            aria-valuetext={`${occupancy}%`}
            style={{ "--p": `${value}%` }}
          />
          <div className="fs-ends"><span>{f.start}</span><span>{f.end}</span></div>
          <p className="fs-note">{fill(f.note, { total: TOTAL })}</p>
        </div>

        <div className="fs-art">
          <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={f.art}>
            <rect x="0.5" y="0.5" width={W - 1} height={H - 30} rx="14" className="fs-tower" />
            <rect x={W / 2 - 36} y={H - 58} width="72" height="28" rx="4" className={`fs-lobby${rb >= RB_MAX ? " on" : ""}`} />
            <rect x="-20" y={H - 30} width={W + 40} height="1.5" className="fs-ground" />
            {Array.from({ length: TOTAL }, (_, i) => {
              const c = i % COLS, r = Math.floor(i / COLS);
              const x = 24 + c * (cell + gap);
              const y = top + r * (cell + gap);
              const kind = rank[i] === -1 ? "internal" : rank[i] < rb ? "rb" : "vacant";
              return (
                <g key={i} className={`fs-u ${kind}`} transform={`translate(${x} ${y})`}>
                  <rect width={cell} height={cell} rx="3.5" />
                  {kind !== "vacant" && (
                    <path d={kind === "rb" ? BOLT : HOME} transform={`translate(${(cell - 9) / 2} ${(cell - 9) / 2}) scale(0.9)`} />
                  )}
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </section>
  );
}
