"use client";

import { useState } from "react";
import { Zap, Plus, Pause, Building2 } from "lucide-react";
import { useT } from "@/lib/i18n/LangContext";

// "Leasing on demand", shown as a piece of product: a portfolio panel where
// each building is switched on when it has vacancies. Example rows only —
// the buildings are invented and the panel says so — but the switch works,
// so the idea lands by doing rather than by reading.
//
// The only outcome claimed when a row is switched on is the one the page
// already makes elsewhere (first referral in 11–14 days on average).

const ROWS = [
  { name: "Maple Court", city: "Montréal", area: "Plateau", vacant: 8, dom: 45 },
  { name: "Riverside Lofts", city: "Ottawa", area: "Centretown", vacant: 11, dom: 38 },
  { name: "The Davisville", city: "Toronto", area: "Midtown", vacant: 4, dom: 27, active: true },
];

export default function OnDemandPanel() {
  const t = useT();
  const o = t.partners.onDemand;
  const [active, setActive] = useState(() => ROWS.map(r => Boolean(r.active)));
  const count = active.filter(Boolean).length;

  return (
    <section className="od-section">
      <div className="od-wrap">
        <div className="od-intro">
          <p className="od-eyebrow">{o.eyebrow}</p>
          <h2 className="od-title">{o.title}</h2>
          <p className="od-text">{o.text}</p>
        </div>

        <div className="od-panel" role="region" aria-label={o.panelTitle}>
          <div className="od-head">
            <div className="od-head-left">
              <span className="od-logo" aria-hidden="true"><Zap size={16} strokeWidth={2.5} /></span>
              <span className="od-head-title">{o.panelTitle}</span>
              <span className="od-example">{o.example}</span>
            </div>
            <div className="od-head-right">
              <span className="od-count">{o.activeCount(count, ROWS.length)}</span>
              <a href="#contact" className="od-add"><Plus size={15} strokeWidth={2.75} aria-hidden="true" />{o.add}</a>
            </div>
          </div>

          <div className="od-cols" aria-hidden="true">
            <span>{o.colBuilding}</span><span>{o.colVacant}</span><span>{o.colDom}</span><span>{o.colStatus}</span><span />
          </div>

          {ROWS.map((r, i) => {
            const on = active[i];
            return (
              <div key={r.name} className={`od-row${on ? " on" : ""}`}>
                <div className="od-bldg">
                  <span className="od-bicon" aria-hidden="true"><Building2 size={18} /></span>
                  <div>
                    <div className="od-bname">{r.name}</div>
                    <div className="od-bcity">{r.city} · {r.area}</div>
                  </div>
                </div>
                <div className="od-metric"><span className="od-mlabel">{o.colVacant}</span><strong>{r.vacant}</strong></div>
                <div className="od-metric"><span className="od-mlabel">{o.colDom}</span><strong>{o.days(r.dom)}</strong></div>
                <div className="od-status">
                  {on
                    ? <><span className="od-pill on"><span className="od-dot" />{o.live}</span><span className="od-sub">{o.liveSub}</span></>
                    : <span className="od-pill">{o.idle}</span>}
                </div>
                <button type="button" className={`od-btn${on ? " on" : ""}`} aria-pressed={on}
                  onClick={() => setActive(a => a.map((x, k) => (k === i ? !x : x)))}>
                  {on ? <><Pause size={15} strokeWidth={2.5} aria-hidden="true" />{o.pause}</> : <><Zap size={15} strokeWidth={2.5} aria-hidden="true" />{o.activate}</>}
                </button>
              </div>
            );
          })}

          <div className="od-foot">{o.foot}</div>
        </div>
      </div>
    </section>
  );
}
