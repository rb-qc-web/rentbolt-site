"use client";

import { useState } from "react";
import {
  Building2, Inbox, GraduationCap, CalendarClock, BadgeDollarSign, TrendingUp,
  Check, ArrowRight, ChevronDown, ChevronRight,
} from "lucide-react";
import { SiteHeader, SiteFooter } from "@/app/components/SiteChrome";
import { useLang, useT } from "@/lib/i18n/LangContext";
import { agentsCopy } from "@/lib/i18n/agents";
import { CITY_PAGES } from "@/lib/cityContent";
import "./agents.css";

const WHY_ICONS = [Building2, Inbox, GraduationCap, CalendarClock, BadgeDollarSign, TrendingUp];

export default function AgentsClient() {
  const lang = useLang();
  const t = useT();
  const a = agentsCopy(lang);

  return (
    <>
      <SiteHeader />
      <main className="ag">
        {/* HERO */}
        <section className="ag-hero">
          <div className="ag-wrap ag-hero-grid">
            <div>
              <p className="ag-eyebrow ag-eyebrow-light">
                {a.eyebrow} <span className="ag-beta">{a.beta}</span>
              </p>
              <h1 className="ag-h1">{a.title}</h1>
              <p className="ag-lead">{a.lead}</p>
              <div className="ag-ctas">
                <a href="#apply" className="ag-btn ag-btn-gold">{a.apply} <ArrowRight size={18} strokeWidth={2.5} aria-hidden="true" /></a>
                <a href="#how" className="ag-btn ag-btn-ghost">{a.how}</a>
              </div>
            </div>
            <ul className="ag-hero-card">
              {a.heroPoints.map(p => (
                <li key={p}>
                  <span className="ag-tick" aria-hidden="true"><Check size={14} strokeWidth={3} /></span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* STATS */}
        <section className="ag-stats">
          <div className="ag-wrap ag-stats-grid">
            {a.stats.map(s => (
              <div key={s.label} className="ag-stat">
                <div className="ag-stat-v">{s.value}</div>
                <div className="ag-stat-l">{s.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* WHY */}
        <section className="ag-section">
          <div className="ag-wrap">
            <p className="ag-eyebrow">{a.whyEyebrow}</p>
            <h2 className="ag-h2">{a.whyTitle}</h2>
            <div className="ag-why">
              {a.why.map((w, i) => {
                const Icon = WHY_ICONS[i];
                return (
                  <div key={w.title} className="ag-card">
                    <span className="ag-icon" aria-hidden="true"><Icon size={22} strokeWidth={2} /></span>
                    <h3>{w.title}</h3>
                    <p>{w.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="ag-section ag-soft" id="how">
          <div className="ag-wrap">
            <p className="ag-eyebrow">{a.stepsEyebrow}</p>
            <h2 className="ag-h2">{a.stepsTitle}</h2>
            <ol className="ag-steps">
              {a.steps.map((s, i) => (
                <li key={s.title}>
                  <span className="ag-step-n">{i + 1}</span>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* CAREER PATH */}
        <section className="ag-section">
          <div className="ag-wrap">
            <p className="ag-eyebrow">{a.pathEyebrow}</p>
            <h2 className="ag-h2">{a.pathTitle}</h2>
            <div className="ag-path">
              {a.path.map((p, i) => (
                <div key={p} className="ag-path-item">
                  <span className={`ag-path-step${i === 0 ? " first" : ""}`}>{p}</span>
                  {i < a.path.length - 1 && <ChevronRight className="ag-path-arrow" size={22} aria-hidden="true" />}
                </div>
              ))}
            </div>
            <p className="ag-note">{a.pathNote}</p>
          </div>
        </section>

        {/* WHO + FAQ */}
        <section className="ag-section ag-soft">
          <div className="ag-wrap ag-two">
            <div>
              <h2 className="ag-h2 ag-h2-left">{a.whoTitle}</h2>
              <ul className="ag-who">
                {a.who.map(w => (
                  <li key={w}><span className="ag-tick ag-tick-blue" aria-hidden="true"><Check size={14} strokeWidth={3} /></span>{w}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="ag-h2 ag-h2-left">{a.faqTitle}</h2>
              <Faq items={a.faq} />
            </div>
          </div>
        </section>

        {/* APPLY */}
        <section className="ag-section ag-apply" id="apply">
          <div className="ag-wrap ag-form-wrap">
            <h2 className="ag-h2">{a.formTitle}</h2>
            <p className="ag-sub">{a.formSub}</p>
            <ApplyForm a={a} t={t} lang={lang} />
            <p className="ag-beta-note">{a.betaNote}</p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

function Faq({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="ag-faq">
      {items.map((f, i) => (
        <div key={f.q} className="ag-faq-item">
          <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
            {f.q}
            <ChevronDown size={18} aria-hidden="true" style={{ transform: open === i ? "rotate(180deg)" : "none", transition: "transform .2s", flexShrink: 0 }} />
          </button>
          {open === i && <p>{f.a}</p>}
        </div>
      ))}
    </div>
  );
}

function ApplyForm({ a, t, lang }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", city: "", languages: [], availability: "", experience: "", message: "" });
  const [state, setState] = useState("idle"); // idle | sending | done
  const [error, setError] = useState("");
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const toggleLang = (v) => setForm(f => ({ ...f, languages: f.languages.includes(v) ? f.languages.filter(x => x !== v) : [...f.languages, v] }));

  async function submit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim() || !form.city) { setError(a.required); return; }
    setState("sending"); setError("");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "agent", lang, ...form }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Error");
      setState("done");
    } catch (err) {
      setError(err.message); setState("idle");
    }
  }

  if (state === "done") {
    return (
      <div className="ag-done" role="status">
        <span className="ag-done-icon" aria-hidden="true"><Check size={30} strokeWidth={2.5} /></span>
        <p>{a.success(form.name.trim().split(" ")[0])}</p>
      </div>
    );
  }

  return (
    <form className="ag-form" onSubmit={submit} noValidate>
      <div className="ag-row">
        <label>{a.name}<input value={form.name} onChange={e => set("name", e.target.value)} autoComplete="name" required /></label>
        <label>{a.city}
          <select value={form.city} onChange={e => set("city", e.target.value)} required>
            <option value="">{a.cityPick}</option>
            {CITY_PAGES.map(c => <option key={c.slug} value={c.city}>{t.cities[c.city] || c.display}</option>)}
          </select>
        </label>
      </div>
      <div className="ag-row">
        <label>{a.email}<input type="email" value={form.email} onChange={e => set("email", e.target.value)} autoComplete="email" required /></label>
        <label>{a.phone}<input type="tel" value={form.phone} onChange={e => set("phone", e.target.value)} autoComplete="tel" required /></label>
      </div>
      <fieldset>
        <legend>{a.languages}</legend>
        <div className="ag-chips">
          {a.languageOptions.map(o => (
            <button type="button" key={o.value} aria-pressed={form.languages.includes(o.value)}
              className={form.languages.includes(o.value) ? "on" : ""} onClick={() => toggleLang(o.value)}>{o.label}</button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend>{a.availability}</legend>
        <div className="ag-chips">
          {a.availabilityOptions.map(o => (
            <button type="button" key={o.value} aria-pressed={form.availability === o.value}
              className={form.availability === o.value ? "on" : ""} onClick={() => set("availability", o.value)}>{o.label}</button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend>{a.experience}</legend>
        <div className="ag-chips">
          {a.experienceOptions.map(o => (
            <button type="button" key={o.value} aria-pressed={form.experience === o.value}
              className={form.experience === o.value ? "on" : ""} onClick={() => set("experience", o.value)}>{o.label}</button>
          ))}
        </div>
      </fieldset>
      <label>{a.message}<textarea rows={3} value={form.message} onChange={e => set("message", e.target.value)} /></label>
      {error && <p className="ag-error" role="alert">{error}</p>}
      <button type="submit" className="ag-btn ag-btn-gold ag-submit" disabled={state === "sending"}>
        {state === "sending" ? a.sending : a.submit} {state !== "sending" && <ArrowRight size={18} strokeWidth={2.5} aria-hidden="true" />}
      </button>
    </form>
  );
}
