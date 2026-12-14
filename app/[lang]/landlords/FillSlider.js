"use client";

import { useMemo, useState } from "react";
import { useT } from "@/lib/i18n/LangContext";

// "Watch your building fill up": a drawn building whose windows light up,
// each with a small bolt, as the slider moves from day one to fully leased.
// It is an illustration and says so; the count is the drawing's own windows,
// not a performance claim.

const COLS = 6;
const ROWS = 10;
const TOTAL = COLS * ROWS;

// Fixed, shuffled order so windows light up scattered across the facade
// (as real leasing does) rather than row by row, and the same way each time.
function leaseOrder() {
  const idx = Array.from({ length: TOTAL }, (_, i) => i);
  let seed = 7;
  for (let i = idx.length - 1; i > 0; i--) {
    seed = (seed * 9301 + 49297) % 233280;
    const j = Math.floor((seed / 233280) * (i + 1));
    [idx[i], idx[j]] = [idx[j], idx[i]];
  }
  const rank = new Array(TOTAL);
  idx.forEach((w, r) => { rank[w] = r; });
  return rank;
}

const fill = (s, vars) => s.replace(/\{(\w+)\}/g, (_, k) => vars[k]);

export default function FillSlider() {
  const f = useT().partners.fill;
  const rank = useMemo(leaseOrder, []);
  const [value, setValue] = useState(12);
  const leased = Math.round((value / 100) * TOTAL);

  // Facade geometry (SVG units).
  const W = 320, winW = 34, winH = 26, gapX = 14, gapY = 14, top = 44;
  const H = top + ROWS * (winH + gapY) + 70;

  return (
    <section className="fs-section">
      <div className="fs-wrap">
        <div className="fs-copy">
          <h2 className="fs-title">{f.title}</h2>
          <p className="fs-sub">{f.sub}</p>

          <div className="fs-count" aria-live="polite">
            <span className="fs-count-n">{leased}</span>
            <span className="fs-count-of">{fill(f.count, { total: TOTAL })}</span>
          </div>

          <input
            className="fs-range"
            type="range" min="0" max="100" step="1"
            value={value}
            onChange={e => setValue(Number(e.target.value))}
            aria-label={f.label}
            aria-valuetext={`${leased} / ${TOTAL}`}
            style={{ "--p": `${value}%` }}
          />
          <div className="fs-ends"><span>{f.start}</span><span>{f.end}</span></div>
          <p className="fs-note">{f.note}</p>
        </div>

        <div className="fs-art">
          <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={f.art}>
            <defs>
              <linearGradient id="fsFacade" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#2A47C9" />
                <stop offset="1" stopColor="#1A33A6" />
              </linearGradient>
              <radialGradient id="fsGlow" cx="0.5" cy="0.5" r="0.7">
                <stop offset="0" stopColor="#FFE9A8" />
                <stop offset="1" stopColor="#F2B83A" />
              </radialGradient>
            </defs>
            {/* roof line and body */}
            <rect x="60" y="10" width="200" height="22" rx="3" fill="#16298C" />
            <rect x="12" y="28" width={W - 24} height={H - 28 - 40} rx="6" fill="url(#fsFacade)" />
            {/* windows */}
            {Array.from({ length: TOTAL }, (_, i) => {
              const c = i % COLS, r = Math.floor(i / COLS);
              const x = (W - (COLS * winW + (COLS - 1) * gapX)) / 2 + c * (winW + gapX);
              const y = top + r * (winH + gapY);
              const lit = rank[i] < leased;
              return (
                <g key={i} className={`fs-win${lit ? " lit" : ""}`}>
                  <rect x={x} y={y} width={winW} height={winH} rx="3" className="fs-pane" />
                  <path
                    className="fs-bolt"
                    transform={`translate(${x + winW / 2 - 7} ${y + winH / 2 - 10}) scale(0.05)`}
                    d="M180 0 0 230h123l32-71zM279 157 156 155l-33 76-40 163z"
                  />
                </g>
              );
            })}
            {/* entrance and ground */}
            <rect x={W / 2 - 30} y={H - 82} width="60" height="42" rx="3" fill="#0E1E6B" />
            <rect x={W / 2 - 26} y={H - 78} width="52" height="38" rx="2" fill={leased > TOTAL * 0.5 ? "#F9CB2E" : "#22359A"} className="fs-door" />
            <rect x="0" y={H - 40} width={W} height="40" fill="#E9ECF5" />
          </svg>
        </div>
      </div>
    </section>
  );
}
