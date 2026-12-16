"use client";

import { useEffect, useRef, useState } from "react";
import { Check, X, ChevronRight, KeyRound, CalendarCheck, FileCheck2, PenLine } from "lucide-react";
import "@fontsource-variable/archivo/standard.css";
import { SiteHeader, SiteFooter } from "@/app/components/SiteChrome";
import { useLang, useT } from "@/lib/i18n/LangContext";
import { agentsCopy } from "@/lib/i18n/agents";
import { CITY_PAGES } from "@/lib/cityContent";
import "./agents.css";

// Photos we hold locally, used for the city tiles and as a fallback when the
// live inventory has none to offer.
const CITY_PHOTOS = {
  montreal: "/cities/montreal.jpg",
  ottawa: "/cities/ottawa.jpg",
  london: "/cities/london.jpg",
  "kitchener-waterloo": "/cities/kitchener-waterloo.jpg",
  mississauga: "/cities/mississauga.jpg",
  ajax: "/cities/ajax.jpg",
};
const FALLBACK = ["/hero-apartment.jpg", "/cities/montreal.jpg", "/cities/ottawa.jpg", "/cities/kitchener-waterloo.jpg"];
const NOTE_ICONS = [KeyRound, CalendarCheck, FileCheck2, PenLine];

export default function AgentsClient({ photos = [] }) {
  const lang = useLang();
  const t = useT();
  const a = agentsCopy(lang);
  const [city, setCity] = useState("");
  const dayPhotos = [...photos, ...FALLBACK].slice(0, 4);

  function pickCity(c) {
    setCity(c);
    document.getElementById("apply")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <>
      <SiteHeader />
      <main className="ag2">
        {/* ── The one loud moment: the city as the office, and the phone that runs the day ── */}
        <section className="ag2-hero">
          <img className="ag2-hero-bg" src="/cities/montreal.jpg" alt="" aria-hidden="true" />
          <div className="ag2-hero-in">
            <div className="ag2-hero-copy">
              <span className="ag2-beta">{a.beta}</span>
              <h1 className="ag2-h1">{a.title}</h1>
              <p className="ag2-lead">{a.lead}</p>
              <div className="ag2-ctas">
                <a href="#apply" className="ag2-btn">{a.apply}</a>
                <a href="#day" className="ag2-link">{a.seeDay}</a>
              </div>
            </div>
            <Phone a={a} />
          </div>
        </section>

        {/* ── A day on the job: a real sequence, so it is numbered by the clock ── */}
        <section className="ag2-day" id="day">
          <div className="ag2-wrap">
            <h2 className="ag2-h2">{a.dayTitle}</h2>
            <ol className="ag2-day-row">
              {a.day.map((d, i) => (
                <li key={d.time}>
                  <div className="ag2-day-photo"><img src={dayPhotos[i]} alt="" loading="lazy" /></div>
                  <time className="ag2-time">{d.time}</time>
                  <p>{d.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── What you won't do ── */}
        <section className="ag2-wont">
          <div className="ag2-wrap ag2-wont-in">
            <h2 className="ag2-h2 ag2-on-blue">{a.wontTitle}</h2>
            <ul>
              {a.wont.map(w => <li key={w}><s>{w}</s></li>)}
            </ul>
            <p className="ag2-wont-note">{a.wontNote}</p>
          </div>
        </section>

        {/* ── Cities: choosing one fills in the form ── */}
        <section className="ag2-cities">
          <div className="ag2-wrap">
            <h2 className="ag2-h2">{a.citiesTitle}</h2>
            <p className="ag2-sub">{a.citiesSub}</p>
            <div className="ag2-city-grid">
              {CITY_PAGES.map(c => {
                const label = t.cities[c.city] || c.display;
                const photo = CITY_PHOTOS[c.slug];
                return (
                  <button key={c.slug} type="button" className={`ag2-city${photo ? "" : " plain"}`} onClick={() => pickCity(c.city)}>
                    {photo ? <img src={photo} alt="" loading="lazy" /> : <BoltMark />}
                    <span className="ag2-city-name">{label}</span>
                    <span className="ag2-city-cta">{a.cityCta(label)} <ChevronRight size={16} aria-hidden="true" /></span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── Where it goes ── */}
        <section className="ag2-path">
          <div className="ag2-wrap">
            <h2 className="ag2-h2">{a.pathTitle}</h2>
            <ol className="ag2-stairs">
              {a.path.map((p, i) => <li key={p} style={{ "--i": i }}><span>{p}</span></li>)}
            </ol>
            <p className="ag2-sub">{a.pathNote}</p>
          </div>
        </section>

        {/* ── Apply ── */}
        <section className="ag2-apply" id="apply">
          <div className="ag2-wrap ag2-apply-in">
            <div className="ag2-apply-side">
              <h2 className="ag2-h2">{a.applyTitle}</h2>
              <p className="ag2-sub">{a.applySub}</p>
              <dl className="ag2-faq">
                {a.faq.map(f => (<div key={f.q}><dt>{f.q}</dt><dd>{f.a}</dd></div>))}
              </dl>
            </div>
            <ApplyForm a={a} t={t} lang={lang} city={city} setCity={setCity} />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

function BoltMark() {
  return (
    <svg className="ag2-city-bolt" viewBox="308 202 279 394" aria-hidden="true">
      <polygon points="488,202 308,432 431,432 463,361" fill="#F9CB2E" />
      <polygon points="587,359 464,357 431,433 391,596" fill="#E9A520" />
    </svg>
  );
}

// The phone: four notifications arrive one after another, once, on load.
function Phone({ a }) {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { setShown(a.notifications.length); return; }
    const timers = a.notifications.map((_, i) => setTimeout(() => setShown(i + 1), 600 + i * 1100));
    return () => timers.forEach(clearTimeout);
  }, [a.notifications]);
  return (
    <div className="ag2-phone" aria-hidden="true">
      <div className="ag2-phone-notch" />
      <div className="ag2-phone-head">
        <svg viewBox="308 202 279 394" width="14" height="20"><polygon points="488,202 308,432 431,432 463,361" fill="#F9CB2E" /><polygon points="587,359 464,357 431,433 391,596" fill="#E9A520" /></svg>
        {a.phoneTitle}
      </div>
      <ul>
        {a.notifications.map((n, i) => {
          const Icon = NOTE_ICONS[i];
          return (
            <li key={n.title} className={i < shown ? "in" : ""}>
              <span className={`ag2-note-icon${i === a.notifications.length - 1 ? " done" : ""}`}><Icon size={18} strokeWidth={2.25} /></span>
              <span><strong>{n.title}</strong><small>{n.text}</small></span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function ApplyForm({ a, t, lang, city, setCity }) {
  const [form, setForm] = useState({ name: "", phone: "", email: "", languages: [], availability: "" });
  const [state, setState] = useState("idle");
  const [error, setError] = useState("");
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const toggle = (v) => setForm(f => ({ ...f, languages: f.languages.includes(v) ? f.languages.filter(x => x !== v) : [...f.languages, v] }));
  const nameRef = useRef(null);

  async function submit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.email.trim() || !city) { setError(a.required); return; }
    setState("sending"); setError("");
    try {
      const res = await fetch("/api/leads", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "agent", lang, ...form, city }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Error");
      setState("done");
    } catch (err) { setError(err.message); setState("idle"); }
  }

  if (state === "done") {
    return (
      <div className="ag2-form ag2-done" role="status">
        <span className="ag2-done-key" aria-hidden="true"><KeyRound size={34} strokeWidth={2} /></span>
        <p>{a.success(form.name.trim().split(" ")[0])}</p>
      </div>
    );
  }

  return (
    <form className="ag2-form" onSubmit={submit} noValidate>
      <label className="ag2-field">{a.name}<input ref={nameRef} value={form.name} onChange={e => set("name", e.target.value)} autoComplete="name" /></label>
      <div className="ag2-two">
        <label className="ag2-field">{a.phone}<input type="tel" value={form.phone} onChange={e => set("phone", e.target.value)} autoComplete="tel" /></label>
        <label className="ag2-field">{a.email}<input type="email" value={form.email} onChange={e => set("email", e.target.value)} autoComplete="email" /></label>
      </div>
      <fieldset>
        <legend>{a.city}</legend>
        <div className="ag2-chips">
          {CITY_PAGES.map(c => (
            <button key={c.slug} type="button" aria-pressed={city === c.city} className={city === c.city ? "on" : ""} onClick={() => setCity(c.city)}>
              {t.cities[c.city] || c.display}
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend>{a.languages}</legend>
        <div className="ag2-chips">
          {a.languageOptions.map(o => (
            <button key={o.value} type="button" aria-pressed={form.languages.includes(o.value)} className={form.languages.includes(o.value) ? "on" : ""} onClick={() => toggle(o.value)}>{o.label}</button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend>{a.availability}</legend>
        <div className="ag2-chips">
          {a.availabilityOptions.map(o => (
            <button key={o.value} type="button" aria-pressed={form.availability === o.value} className={form.availability === o.value ? "on" : ""} onClick={() => set("availability", o.value)}>{o.label}</button>
          ))}
        </div>
      </fieldset>
      {error && <p className="ag2-error" role="alert">{error}</p>}
      <button type="submit" className="ag2-btn ag2-submit" disabled={state === "sending"}>{state === "sending" ? a.sending : a.submit}</button>
    </form>
  );
}
