"use client";

import { useState } from "react";
import { Zap, BadgeCheck, Clock, HandCoins, BarChart3, Globe, Megaphone, Handshake, Phone, Mail, Check, Plus, ArrowRight } from "lucide-react";
import "./landlords.css";
import { meta } from "@/lib/brand";
import { submitLead } from "@/lib/submitLead";
import { CITY_PAGES } from "@/lib/cityContent";
import { SiteHeader, SiteFooter } from "@/app/components/SiteChrome";
import { useLang, useT } from "@/lib/i18n/LangContext";
import { errorText } from "@/lib/i18n/format";

const navy = "#1F3FBF";
const navyDark = "#040E2A";
const gold = "#C9A84C";
const bg = "#F7F8FA";
const border = "#E8EBF0";
const textMid = "#5A6278";
const textMute = "#8B92A5";

// The words for every list on this page live in the dictionaries
// (partners.*), in the same order as the icons and step numbers here.
// Line icons (lucide), in the order of the wording in lib/i18n: the five hero
// points, then the six reasons partners choose us.
const HERO_ICONS = [Zap, BadgeCheck, Clock, HandCoins, BarChart3];
const WHY_ICONS = [Zap, BadgeCheck, HandCoins, Globe, Megaphone, Handshake];
const STEP_NUMBERS = ["01", "02", "03", "04"];

// Who they are, not how many doors they have. Unit count is a question for the
// first call; this is the one that routes the enquiry to the right person.
// These are the values sent to the team; the labels shown are partners.roles.
const ROLE_VALUES = ["Property owner", "Property developer", "Property management company"];

const INIT_FORM = { name: "", email: "", phone: "", company: "", city: "", role: "", message: "" };

function Bolt() {
  return (
    <svg viewBox="0 0 24 24" fill="none" width="26" height="26" xmlns="http://www.w3.org/2000/svg">
      <path d="M13 2L4.5 13.5H11L10 22L19.5 10H13L13 2Z"
        fill="url(#lp-bolt)" stroke="url(#lp-bolt)" strokeLinejoin="round" strokeWidth="0.5"/>
      <defs>
        <linearGradient id="lp-bolt" x1="0" y1="0" x2="24" y2="24">
          <stop offset="0%" stopColor="#E2C87E"/>
          <stop offset="100%" stopColor="#C9A84C"/>
        </linearGradient>
      </defs>
    </svg>
  );
}

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: `1px solid ${border}` }}>
      <button type="button" onClick={() => setOpen(o => !o)} style={{
        width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center",
        padding: "20px 0", background: "none", border: "none", cursor: "pointer",
        fontFamily: "inherit", textAlign: "left", gap: 16,
      }}>
        <span style={{ fontSize: 15, fontWeight: 700, color: navy, lineHeight: 1.4 }}>{q}</span>
        <span style={{
          fontSize: 20, color: gold, flexShrink: 0, lineHeight: 1,
          transform: open ? "rotate(45deg)" : "rotate(0)", transition: "transform 0.2s",
        }}>+</span>
      </button>
      {open && (
        <p style={{ fontSize: 14, color: textMid, lineHeight: 1.7, margin: "0 0 20px", paddingRight: 32 }}>{a}</p>
      )}
    </div>
  );
}

const inputStyle = {
  width: "100%", padding: "12px 16px", borderRadius: 12, fontSize: 14, fontWeight: 500,
  border: `1.5px solid ${border}`, outline: "none", fontFamily: "inherit",
  color: navy, background: "#fff", boxSizing: "border-box", transition: "border-color 0.15s",
};

function PartnershipForm() {
  const [form, setForm] = useState(INIT_FORM);
  const [focused, setFocused] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const lang = useLang();
  const t = useT();
  const p = t.partners;

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const canSubmit = form.name.trim() && form.email.trim();

  const handleSubmit = async () => {
    if (!canSubmit || submitting) return;
    setError("");
    setSubmitting(true);
    try {
      await submitLead({ kind: "landlord", lang, ...form });
      setSubmitted(true);
    } catch (err) {
      setError(errorText(t, err.message));
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div style={{ textAlign: "center", padding: "48px 32px", display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
        <div style={{
          width: 64, height: 64, borderRadius: "50%", background: `linear-gradient(135deg, ${navyDark} 0%, ${navy} 100%)`,
          display: "flex", alignItems: "center", justifyContent: "center", color: gold,
        }}><Check size={30} strokeWidth={2.5} aria-hidden="true" /></div>
        <h3 style={{ fontSize: 20, fontWeight: 800, color: navy, margin: 0 }}>{p.doneTitle}</h3>
        <p style={{ fontSize: 14, color: textMid, margin: 0, lineHeight: 1.6 }}>{p.doneText}</p>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }} className="lp-grid-form">
        <input placeholder={p.namePh} value={form.name} onChange={e => set("name", e.target.value)}
          onFocus={() => setFocused("name")} onBlur={() => setFocused(null)}
          style={{ ...inputStyle, borderColor: focused === "name" ? navy : border }} />
        <input type="email" placeholder={p.emailPh} value={form.email} onChange={e => set("email", e.target.value)}
          onFocus={() => setFocused("email")} onBlur={() => setFocused(null)}
          style={{ ...inputStyle, borderColor: focused === "email" ? navy : border }} />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }} className="lp-grid-form">
        <input type="tel" placeholder={p.phonePh} value={form.phone} onChange={e => set("phone", e.target.value)}
          onFocus={() => setFocused("phone")} onBlur={() => setFocused(null)}
          style={{ ...inputStyle, borderColor: focused === "phone" ? navy : border }} />
        <input placeholder={p.companyPh} value={form.company} onChange={e => set("company", e.target.value)}
          onFocus={() => setFocused("company")} onBlur={() => setFocused(null)}
          style={{ ...inputStyle, borderColor: focused === "company" ? navy : border }} />
      </div>
      <div style={{ position: "relative" }}>
        <select value={form.city} onChange={e => set("city", e.target.value)}
          style={{ ...inputStyle, appearance: "none", paddingRight: 36, cursor: "pointer", color: form.city ? navy : textMute }}>
          <option value="">{p.cityPh}</option>
          {/* value is what the team receives; the label is translated */}
          {CITY_PAGES.map(c =>
            <option key={c.slug} value={c.display}>{t.cities[c.city] || c.display}</option>
          )}
          <option value="Other">{p.other}</option>
        </select>
        <span style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", pointerEvents: "none", color: textMute }}>▾</span>
      </div>

      {/* Stacked rather than a segmented control: these labels are sentences
          and would wrap to three illegible lines across four columns. */}
      <div role="radiogroup" aria-labelledby="rb-role-q" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <p id="rb-role-q" style={{ fontSize: 13, fontWeight: 700, color: navy, margin: "4px 0 2px" }}>
          {p.roleQ}
        </p>
        {ROLE_VALUES.map(value => {
          const r = { value, label: p.roles[value] || value };
          const on = form.role === r.value;
          return (
            <button key={r.value} type="button" role="radio" aria-checked={on}
              onClick={() => set("role", on ? "" : r.value)}
              style={{
                display: "flex", alignItems: "center", gap: 10, width: "100%",
                padding: "13px 16px", borderRadius: 12, cursor: "pointer",
                border: `1.5px solid ${on ? navy : border}`,
                background: on ? "rgba(31, 63, 191,0.04)" : "#fff",
                color: on ? navy : textMid,
                fontSize: 13.5, fontWeight: on ? 700 : 600, fontFamily: "inherit",
                textAlign: "left", transition: "all 0.15s",
              }}>
              <span aria-hidden="true" style={{
                width: 16, height: 16, borderRadius: "50%", flexShrink: 0,
                border: `1.5px solid ${on ? navy : "#C5CBE0"}`,
                background: on ? navy : "#fff",
                boxShadow: on ? "inset 0 0 0 3px #fff" : "none",
              }} />
              {r.label}
            </button>
          );
        })}
      </div>
      <textarea placeholder={p.messagePh} value={form.message} onChange={e => set("message", e.target.value)}
        onFocus={() => setFocused("msg")} onBlur={() => setFocused(null)}
        rows={3} style={{ ...inputStyle, borderColor: focused === "msg" ? navy : border, resize: "vertical", lineHeight: 1.6 }} />
      <button type="button" onClick={handleSubmit} disabled={!canSubmit || submitting} style={{
        width: "100%", padding: "15px 24px", borderRadius: 12, border: "none",
        fontSize: 15, fontWeight: 800, fontFamily: "inherit", cursor: canSubmit && !submitting ? "pointer" : "not-allowed",
        background: canSubmit && !submitting ? `linear-gradient(135deg, ${navyDark} 0%, ${navy} 100%)` : "#C5CBE0",
        color: "#fff", boxShadow: canSubmit && !submitting ? "0 6px 24px rgba(31, 63, 191,0.25)" : "none", transition: "all 0.2s",
      }}>
        {submitting ? p.sending : p.submit}
      </button>
      {error && (
        <p style={{
          margin: 0, padding: "10px 14px", borderRadius: 10, background: "#FEF2F2",
          border: "1px solid #FECACA", color: "#B42318", fontSize: 13, fontWeight: 600, textAlign: "center",
        }}>{error}</p>
      )}
      {!error && !canSubmit && <p style={{ textAlign: "center", fontSize: 12, color: textMute, margin: 0 }}>{p.required}</p>}
    </div>
  );
}

export default function LandlordsPage() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const p = useT().partners;
  return (
    <>
      {/* ── HEADER ── */}
      <SiteHeader />
      {/* ── HERO ── */}
      <section style={{
        background: `linear-gradient(135deg, ${navyDark} 0%, ${navy} 55%, #3D5BD9 100%)`,
        color: "#fff", padding: "90px 32px 100px",
      }}>
        <div style={{ maxWidth: 960, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }} className="lp-grid-2">
          <div>
            <p style={{ fontSize: 12, fontWeight: 700, color: gold, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 16 }}>
              {p.eyebrow}
            </p>
            <h1 style={{ fontSize: "clamp(30px, 5vw, 52px)", fontWeight: 800, lineHeight: 1.1, margin: "0 0 22px", letterSpacing: "-1px" }}>
              {p.h1a}<br />
              <span style={{ color: gold }}>{p.h1b}</span>
            </h1>
            <p style={{ fontSize: 17, color: "rgba(255,255,255,0.65)", maxWidth: 460, lineHeight: 1.7, marginBottom: 32 }}>
              {p.heroText}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <a href="#contact" style={{
                display: "inline-flex", alignItems: "center",
                background: gold, color: navy, padding: "14px 28px",
                borderRadius: 12, fontWeight: 800, fontSize: 15, textDecoration: "none",
                boxShadow: "0 4px 20px rgba(201,168,76,0.35)",
              }}>{p.getStarted}</a>
              <a href={meta.calendly} target="_blank" rel="noopener noreferrer" style={{
                display: "inline-flex", alignItems: "center",
                background: "rgba(255,255,255,0.08)", color: "#fff", padding: "14px 28px",
                borderRadius: 12, fontWeight: 700, fontSize: 15, textDecoration: "none",
                border: "1.5px solid rgba(255,255,255,0.18)",
              }}>{p.bookCall}</a>
            </div>
          </div>

          {/* Hero benefit card */}
          <div style={{
            background: "rgba(255,255,255,0.06)", borderRadius: 20, padding: "36px 32px",
            border: "1.5px solid rgba(255,255,255,0.12)",
          }}>
            <p style={{ fontSize: 12, fontWeight: 700, color: gold, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 24 }}>
              {p.whyChoose}
            </p>
            {p.heroPoints.map((text, i) => ({ icon: HERO_ICONS[i], text })).map(item => (
              <div key={item.text} style={{
                display: "flex", alignItems: "flex-start", gap: 14,
                padding: "12px 0", borderBottom: "1px solid rgba(255,255,255,0.07)",
              }}>
                {item.icon && <item.icon size={18} strokeWidth={2} color={gold} aria-hidden="true" style={{ flexShrink: 0, marginTop: 2 }} />}
                <span style={{ fontSize: 14, fontWeight: 500, color: "rgba(255,255,255,0.8)", lineHeight: 1.5 }}>{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section style={{ background: "#fff", borderBottom: `1px solid ${border}`, padding: "44px 32px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 0, textAlign: "center" }} className="lp-grid-4">
          {p.stats.map((s, i) => (
            <div key={s.label} style={{ padding: "0 24px", borderRight: i < p.stats.length - 1 ? `1px solid ${border}` : "none" }}>
              <div style={{ fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 800, color: navy, letterSpacing: "-1px", lineHeight: 1 }}>{s.value}</div>
              <div style={{ fontSize: 13, color: textMute, fontWeight: 500, marginTop: 6 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── WHO WE WORK WITH ── */}
      <section style={{ background: bg, padding: "80px 32px" }}>
        <div style={{ maxWidth: 960, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }} className="lp-grid-2">
          <div>
            <p style={{ fontSize: 12, fontWeight: 700, color: gold, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 14 }}>
              {p.whoEyebrow}
            </p>
            <h2 style={{ fontSize: "clamp(24px, 3.5vw, 36px)", fontWeight: 800, color: navy, margin: "0 0 18px", lineHeight: 1.2 }}>
              {p.whoTitle}
            </h2>
            <p style={{ fontSize: 15, color: textMid, lineHeight: 1.7, marginBottom: 28 }}>
              {p.whoText}
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {p.clients.map(c => (
                <div key={c} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{
                    width: 22, height: 22, borderRadius: "50%", background: "rgba(201,168,76,0.15)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0, color: gold,
                  }}><Check size={13} strokeWidth={3} aria-hidden="true" /></span>
                  <span style={{ fontSize: 14, fontWeight: 600, color: navy }}>{c}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ background: `linear-gradient(135deg, ${navyDark} 0%, ${navy} 100%)`, borderRadius: 20, padding: "36px 32px", color: "#fff" }}>
            <p style={{ fontSize: 12, fontWeight: 700, color: gold, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 20 }}>
              {p.serviceEyebrow}
            </p>
            {/* What a partner actually gets, in the order it happens. The list
                of markets that used to sit here told an owner nothing about
                whether to work with us. */}
            {p.services.map(item => (
              <div key={item} style={{
                display: "flex", alignItems: "center", gap: 12,
                padding: "12px 0", borderBottom: "1px solid rgba(255,255,255,0.08)",
              }}>
                <span aria-hidden="true" style={{
                  width: 18, height: 18, flexShrink: 0, borderRadius: "50%",
                  background: "rgba(226,200,126,0.14)", color: gold,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  lineHeight: 1,
                }}><Check size={11} strokeWidth={3} /></span>
                <span style={{ fontWeight: 600, fontSize: 14 }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY RENTBOLT ── */}
      <section style={{ background: "#fff", padding: "80px 32px" }}>
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <p style={{ fontSize: 12, fontWeight: 700, color: gold, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 12 }}>{p.whyEyebrow}</p>
            <h2 style={{ fontSize: "clamp(24px, 3.5vw, 38px)", fontWeight: 800, color: navy, margin: "0 0 14px", lineHeight: 1.2 }}>
              {p.whyTitle}
            </h2>
            <p style={{ fontSize: 16, color: textMid, maxWidth: 500, margin: "0 auto", lineHeight: 1.65 }}>
              {p.whyText}
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }} className="lp-grid-3">
            {p.why.map((w, i) => ({ ...w, icon: WHY_ICONS[i] })).map(item => item.cta ? (
              // The on-demand card is drawn as an empty "add" slot: the point
              // is that a building can be plugged in whenever it needs us.
              <a key={item.title} href="#contact" className="lp-add-card">
                <span className="lp-add-plus" aria-hidden="true"><Plus size={24} strokeWidth={2.5} /></span>
                <h3 style={{ fontSize: 15, fontWeight: 800, color: navy, margin: "0 0 10px", lineHeight: 1.3 }}>{item.title}</h3>
                <p style={{ fontSize: 13, color: textMid, lineHeight: 1.65, margin: "0 0 18px" }}>{item.desc}</p>
                <span className="lp-add-cta"><Plus size={14} strokeWidth={3} aria-hidden="true" />{item.cta}<ArrowRight size={14} strokeWidth={2.5} aria-hidden="true" /></span>
              </a>
            ) : (
              <div key={item.title} style={{ background: bg, borderRadius: 16, padding: "28px 24px", border: "1.5px solid #ECEEF3" }}>
                {item.icon && (
                  <div style={{
                    width: 44, height: 44, borderRadius: 12, marginBottom: 16,
                    background: navy, display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <item.icon size={22} strokeWidth={2} color={gold} aria-hidden="true" />
                  </div>
                )}
                <h3 style={{ fontSize: 15, fontWeight: 800, color: navy, margin: "0 0 10px", lineHeight: 1.3 }}>{item.title}</h3>
                <p style={{ fontSize: 13, color: textMid, lineHeight: 1.65, margin: 0 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section style={{ background: bg, padding: "80px 32px" }}>
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <p style={{ fontSize: 12, fontWeight: 700, color: gold, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 12 }}>{p.howEyebrow}</p>
            <h2 style={{ fontSize: "clamp(24px, 3.5vw, 38px)", fontWeight: 800, color: navy, margin: 0, lineHeight: 1.2 }}>
              {p.howTitle}
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 0, position: "relative" }} className="lp-grid-steps">
            {p.how.map((h, i) => ({ ...h, step: STEP_NUMBERS[i] })).map((step, i) => (
              <div key={step.step} style={{ textAlign: "center", padding: "0 20px", position: "relative" }}>
                {/* The line joining one step to the next. It carries a class
                    rather than being selected on its inline style: the rule
                    that hides it on phones was written as
                    [style*="position: absolute"], and React serialises inline
                    styles without the space after the colon, so it never
                    matched. The line stayed visible on mobile and pushed the
                    page 120px wider than the screen. */}
                {i < p.how.length - 1 && (
                  <div className="lp-step-line" style={{
                    position: "absolute", top: 28, left: "60%", width: "80%", height: 2,
                    background: `linear-gradient(to right, ${gold}, ${border})`, zIndex: 0,
                  }} />
                )}
                <div style={{
                  width: 56, height: 56, borderRadius: "50%", margin: "0 auto 20px",
                  background: `linear-gradient(135deg, ${navyDark} 0%, ${navy} 100%)`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 13, fontWeight: 800, color: gold, position: "relative", zIndex: 1,
                }}>{step.step}</div>
                <h3 style={{ fontSize: 14, fontWeight: 800, color: navy, margin: "0 0 8px" }}>{step.title}</h3>
                <p style={{ fontSize: 13, color: textMid, lineHeight: 1.6, margin: 0 }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section style={{ background: "#fff", padding: "80px 32px" }}>
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <p style={{ fontSize: 12, fontWeight: 700, color: gold, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 12 }}>{p.faqEyebrow}</p>
            <h2 style={{ fontSize: "clamp(24px, 3.5vw, 38px)", fontWeight: 800, color: navy, margin: 0, lineHeight: 1.2 }}>
              {p.faqTitle}
            </h2>
          </div>
          <div style={{ borderTop: `1px solid ${border}` }}>
            {p.faqs.map(faq => <FaqItem key={faq.q} q={faq.q} a={faq.a} />)}
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" style={{ background: bg, padding: "80px 32px" }}>
        <div style={{ maxWidth: 960, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "start" }} className="lp-grid-2">
          <div style={{ paddingTop: 8 }}>
            <p style={{ fontSize: 12, fontWeight: 700, color: gold, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 16 }}>{p.talkEyebrow}</p>
            <h2 style={{ fontSize: "clamp(26px, 4vw, 40px)", fontWeight: 800, color: navy, margin: "0 0 18px", lineHeight: 1.15, letterSpacing: "-0.5px" }}>
              {p.talkTitle}
            </h2>
            <p style={{ fontSize: 15, color: textMid, lineHeight: 1.7, marginBottom: 32 }}>
              {p.talkText}
            </p>
            <a href={meta.calendly} target="_blank" rel="noopener noreferrer" style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              background: gold, color: navy, padding: "13px 24px",
              borderRadius: 12, fontWeight: 800, fontSize: 14, textDecoration: "none",
              boxShadow: "0 4px 16px rgba(201,168,76,0.3)", marginBottom: 32,
            }}><Phone size={16} strokeWidth={2.25} aria-hidden="true" />{p.talkCall}</a>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <a href={`tel:${meta.phone}`} style={{ fontSize: 14, color: textMid, textDecoration: "none", display: "flex", alignItems: "center", gap: 8 }}>
                <Phone size={16} color={gold} aria-hidden="true" /> {meta.phone}
              </a>
              <a href={`mailto:${meta.emailPublic}`} style={{ fontSize: 14, color: textMid, textDecoration: "none", display: "flex", alignItems: "center", gap: 8 }}>
                <Mail size={16} color={gold} aria-hidden="true" /> {meta.emailPublic}
              </a>
            </div>
          </div>

          <div style={{
            background: "#fff", borderRadius: 20, padding: "36px 32px",
            boxShadow: "0 4px 32px rgba(31, 63, 191,0.08)", border: `1px solid ${border}`,
          }}>
            <h3 style={{ fontSize: 17, fontWeight: 800, color: navy, margin: "0 0 6px" }}>{p.formTitle}</h3>
            <p style={{ fontSize: 13, color: textMute, margin: "0 0 24px" }}>{p.formSub}</p>
            <PartnershipForm />
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <SiteFooter />
    
    </>
  );
}
