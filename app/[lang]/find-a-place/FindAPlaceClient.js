"use client";

import { useEffect, useState } from "react";
import { readMoveIn } from "@/lib/moveIn";
import { brand } from "@/lib/brand";
import { submitLead } from "@/lib/submitLead";
import { CITY_PAGES } from "@/lib/cityContent";
import { SiteHeader, SiteFooter } from "@/app/components/SiteChrome";
import { useLang, useT, useLocalePath } from "@/lib/i18n/LangContext";
import { money, errorText } from "@/lib/i18n/format";

// `value` is what the team receives (unchanged from before); the label shown
// comes from the dictionary.
const CITIES = CITY_PAGES.map(c => ({ value: c.display, city: c.city }));
const UNIT_TYPES = ["Studio", "1 Bedroom", "2 Bedrooms", "3 Bedrooms", "4+ Bedrooms", "Loft", "Townhouse"];
const MUST_HAVES = ["Parking", "In-suite laundry", "Balcony", "AC", "Dishwasher", "Gym", "Pool", "Storage", "EV charging", "Concierge", "Elevator", "Rooftop"];
const PET_TYPES = ["Cat", "Small Dog (<25 lbs)", "Large Dog (>25 lbs)"];

const BUDGET_MIN = 500;
const BUDGET_MAX = 5000;
const BUDGET_STEP = 50;

const INITIAL = {
  city: "", unitTypes: [], budgetMin: 800, budgetMax: 2500,
  moveInDate: "", flexible: false, furnished: "", pets: "",
  petTypes: [], mustHaves: [], notes: "", name: "", email: "", phone: "",
};

function Bolt() {
  return (
    <svg viewBox="0 0 24 24" fill="none" width="28" height="28" xmlns="http://www.w3.org/2000/svg">
      <path d="M13 2L4.5 13.5H11L10 22L19.5 10H13L13 2Z"
        fill="url(#fap-bolt)" stroke="url(#fap-bolt)" strokeLinejoin="round" strokeWidth="0.5"/>
      <defs>
        <linearGradient id="fap-bolt" x1="0" y1="0" x2="24" y2="24">
          <stop offset="0%" stopColor="#E2C87E"/>
          <stop offset="100%" stopColor="#C9A84C"/>
        </linearGradient>
      </defs>
    </svg>
  );
}

function Toggle({ checked, onChange }) {
  return (
    <button type="button" onClick={() => onChange(!checked)} style={{
      position: "relative", display: "inline-flex", alignItems: "center",
      width: 44, height: 24, borderRadius: 12, border: "none", cursor: "pointer",
      background: checked ? brand.navy : "#D1D5DB", transition: "background 0.2s", flexShrink: 0,
    }}>
      <span style={{
        position: "absolute", left: checked ? 22 : 2,
        width: 20, height: 20, borderRadius: "50%", background: "#fff",
        boxShadow: "0 1px 3px rgba(0,0,0,0.2)", transition: "left 0.2s",
      }}/>
    </button>
  );
}

function Pill({ label, active, onClick }) {
  return (
    <button type="button" onClick={onClick} style={{
      // minHeight, not more padding: these pills sit in a wrapping row, and
      // padding would push them apart as well as taller. 44px is the finger
      // minimum both Apple and Google publish; these were 34px.
      minHeight: 44, display: "inline-flex", alignItems: "center",
      padding: "8px 16px", borderRadius: 100, fontSize: 13, fontWeight: 600,
      cursor: "pointer", transition: "all 0.15s", border: `1.5px solid ${active ? brand.navy : "#E2E5EC"}`,
      background: active ? brand.navy : "#fff", color: active ? "#fff" : "#5A6278",
      fontFamily: "inherit",
    }}>
      {active && "✓ "}{label}
    </button>
  );
}

function SegmentBtn({ label, active, onClick }) {
  return (
    <button type="button" onClick={onClick} style={{
      flex: 1, minHeight: 44, padding: "10px 8px", borderRadius: 10, fontSize: 13, fontWeight: 700,
      cursor: "pointer", transition: "all 0.15s", fontFamily: "inherit",
      border: `1.5px solid ${active ? brand.navy : "#E2E5EC"}`,
      background: active ? brand.navy : "#fff", color: active ? "#fff" : "#5A6278",
    }}>
      {label}
    </button>
  );
}

function Field({ label, required, hint, children }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <label style={{ fontSize: 13, fontWeight: 700, color: brand.navy, display: "flex", alignItems: "center", gap: 6 }}>
        {label}
        {required && <span style={{ color: brand.gold }}>*</span>}
        {hint && <span style={{ fontSize: 12, fontWeight: 400, color: "#8B92A5" }}>{hint}</span>}
      </label>
      {children}
    </div>
  );
}

function BudgetSlider({ min, max, onMinChange, onMaxChange }) {
  const lang = useLang();
  const f = useT().fap;
  const pct = (v) => ((v - BUDGET_MIN) / (BUDGET_MAX - BUDGET_MIN)) * 100;
  const fmt = (v) => v >= BUDGET_MAX ? `${money(lang, BUDGET_MAX)}+` : money(lang, v);

  const trackStyle = {
    position: "relative", height: 6, borderRadius: 3,
    background: `linear-gradient(to right, #E2E5EC ${pct(min)}%, ${brand.navy} ${pct(min)}%, ${brand.navy} ${pct(max)}%, #E2E5EC ${pct(max)}%)`,
    margin: "12px 0",
  };

  const sliderBase = {
    position: "absolute", top: "50%", transform: "translateY(-50%)",
    width: "100%", height: 6, opacity: 0, cursor: "pointer",
    WebkitAppearance: "none", appearance: "none", margin: 0,
  };

  return (
    <div>
      {/* Labels */}
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
        <span style={{ fontSize: 13, color: "#8B92A5" }}>{f.min}</span>
        <span style={{ fontSize: 15, fontWeight: 800, color: brand.navy }}>
          {fmt(min)} — {fmt(max)}
        </span>
        <span style={{ fontSize: 13, color: "#8B92A5" }}>{f.max}</span>
      </div>

      {/* Track + overlapping range inputs */}
      <div style={{ position: "relative", height: 28, display: "flex", alignItems: "center" }}>
        <div style={{ ...trackStyle, width: "100%" }} />
        <input
          type="range" min={BUDGET_MIN} max={BUDGET_MAX} step={BUDGET_STEP}
          value={min}
          onChange={e => { const v = Math.min(Number(e.target.value), max - BUDGET_STEP); onMinChange(v); }}
          style={{ ...sliderBase, pointerEvents: "auto", zIndex: min > BUDGET_MAX - 200 ? 5 : 3 }}
        />
        <input
          type="range" min={BUDGET_MIN} max={BUDGET_MAX} step={BUDGET_STEP}
          value={max}
          onChange={e => { const v = Math.max(Number(e.target.value), min + BUDGET_STEP); onMaxChange(v); }}
          style={{ ...sliderBase, pointerEvents: "auto", zIndex: 4 }}
        />
      </div>

      <p style={{ fontSize: 12, color: "#8B92A5", marginTop: 8, fontStyle: "italic" }}>
        {f.respect}
      </p>

      {/* Slider thumb styles via injected CSS */}
      <style>{`
        input[type=range]::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 22px; height: 22px; border-radius: 50%;
          background: ${brand.navy};
          border: 3px solid #fff;
          box-shadow: 0 2px 6px rgba(31, 63, 191,0.25);
          cursor: pointer;
          pointer-events: all;
        }
        input[type=range]::-moz-range-thumb {
          width: 22px; height: 22px; border-radius: 50%;
          background: ${brand.navy};
          border: 3px solid #fff;
          box-shadow: 0 2px 6px rgba(31, 63, 191,0.25);
          cursor: pointer;
        }
      `}</style>
    </div>
  );
}

const inputStyle = {
  width: "100%", padding: "12px 16px", borderRadius: 12, fontSize: 14, fontWeight: 500,
  border: "1.5px solid #E2E5EC", outline: "none", fontFamily: "inherit",
  color: brand.navy, background: "#fff", boxSizing: "border-box", transition: "border-color 0.15s",
};

export default function FindAPlaceClient() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [form, setForm] = useState(INITIAL);
  // A move-in date picked in the home search fills the field; they can change it.
  useEffect(() => {
    const d = readMoveIn();
    if (d) setForm(f => (f.moveInDate ? f : { ...f, moveInDate: d }));
  }, []);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [focused, setFocused] = useState(null);
  const lang = useLang();
  const t = useT();
  const f = t.fap;
  // Label for a choice; the value itself stays English for the team.
  const opt = (v) => f.options[v] || v;

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const toggleArr = (k, v) => set(k, form[k].includes(v) ? form[k].filter(x => x !== v) : [...form[k], v]);

  const canSubmit = form.name.trim() && form.email.trim() && form.city;

  const handleSubmit = async () => {
    if (!canSubmit || submitting) return;
    setError("");
    setSubmitting(true);
    try {
      await submitLead({ kind: "tenant", lang, ...form });
      setSubmitted(true);
    } catch (err) {
      setError(errorText(t, err.message));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* HEADER */}
      <SiteHeader />
      <main style={{ minHeight: "100vh", background: "#F7F8FA", paddingBottom: 80 }}>
        {submitted ? <SuccessState name={form.name} /> : (
          <>
            {/* HERO */}
            <div style={{
              background: `linear-gradient(135deg, ${brand.navyDark} 0%, ${brand.navy} 60%, #3D5BD9 100%)`,
              // 56 + the fixed header's height, which this page no longer provides itself
              color: "#fff", padding: "130px 32px 52px", textAlign: "center",
            }}>
              <p style={{ fontSize: 12, fontWeight: 700, color: brand.gold, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 12 }}>
                {f.eyebrow}
              </p>
              <h1 style={{ fontSize: "clamp(28px, 5vw, 44px)", fontWeight: 800, margin: "0 0 16px", lineHeight: 1.15 }}>
                {f.title}
              </h1>
              <p style={{ fontSize: 16, color: "rgba(255,255,255,0.7)", maxWidth: 480, margin: "0 auto" }}>
                {f.sub}
              </p>
            </div>

            {/* FORM CARD */}
            <div style={{ maxWidth: 680, margin: "0 auto", padding: "0 16px" }}>
              <div style={{
                background: "#fff", borderRadius: 20, boxShadow: "0 4px 32px rgba(31, 63, 191,0.08)",
                overflow: "hidden", marginTop: -24, position: "relative",
              }}>

                {/* WHERE & WHAT */}
                <Section title={f.whereWhat} icon="📍">
                  <Field label={f.where} required>
                    <div style={{ position: "relative" }}>
                      <select
                        value={form.city} onChange={e => set("city", e.target.value)}
                        style={{ ...inputStyle, appearance: "none", paddingRight: 40, cursor: "pointer" }}
                      >
                        <option value="">{f.selectCity}</option>
                        {CITIES.map(c => <option key={c.value} value={c.value}>{t.cities[c.city] || c.value}</option>)}
                      </select>
                      <span style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", pointerEvents: "none", color: "#8B92A5" }}>▾</span>
                    </div>
                  </Field>

                  <Field label={f.unitType} hint={f.pickAll}>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                      {UNIT_TYPES.map(u => (
                        <Pill key={u} label={opt(u)} active={form.unitTypes.includes(u)} onClick={() => toggleArr("unitTypes", u)} />
                      ))}
                    </div>
                  </Field>
                </Section>

                <Divider />

                {/* BUDGET */}
                <Section title={f.budget} icon="💰">
                  <Field label={f.budgetRange}>
                    <BudgetSlider
                      min={form.budgetMin} max={form.budgetMax}
                      onMinChange={v => set("budgetMin", v)}
                      onMaxChange={v => set("budgetMax", v)}
                    />
                  </Field>
                </Section>

                <Divider />

                {/* MOVE-IN */}
                <Section title={f.moveIn} icon="📅">
                  <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
                    <div style={{ flex: 1, minWidth: 180 }}>
                      <input
                        type="date" value={form.moveInDate}
                        onChange={e => set("moveInDate", e.target.value)}
                        disabled={form.flexible}
                        onFocus={() => setFocused("date")} onBlur={() => setFocused(null)}
                        style={{
                          ...inputStyle,
                          borderColor: focused === "date" ? brand.navy : "#E2E5EC",
                          opacity: form.flexible ? 0.4 : 1,
                          cursor: form.flexible ? "not-allowed" : "text",
                        }}
                      />
                    </div>
                    <label style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", userSelect: "none" }}>
                      <Toggle checked={form.flexible} onChange={v => set("flexible", v)} />
                      <span style={{ fontSize: 14, fontWeight: 600, color: "#5A6278" }}>{f.flexible}</span>
                    </label>
                  </div>
                </Section>

                <Divider />

                {/* PREFERENCES */}
                <Section title={f.preferences} icon="✨">
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                    <Field label={f.furnished}>
                      <div style={{ display: "flex", gap: 8 }}>
                        {["Yes", "No", "Either"].map(o => (
                          <SegmentBtn key={o} label={opt(o)} active={form.furnished === o} onClick={() => set("furnished", o)} />
                        ))}
                      </div>
                    </Field>

                    <Field label={f.pets}>
                      <div style={{ display: "flex", gap: 8 }}>
                        {["Yes", "No"].map(o => (
                          <SegmentBtn key={o} label={opt(o)} active={form.pets === o} onClick={() => set("pets", o)} />
                        ))}
                      </div>
                    </Field>
                  </div>

                  {/* Pet type follow-up */}
                  {form.pets === "Yes" && (
                    <div style={{
                      background: "#F7F8FA", borderRadius: 12, padding: "16px 20px",
                      border: "1.5px solid #E2E5EC", display: "flex", flexDirection: "column", gap: 10,
                    }}>
                      <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: brand.navy }}>
                        {f.petKind} <span style={{ fontWeight: 400, color: "#8B92A5" }}>{f.pickAll}</span>
                      </p>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                        {PET_TYPES.map(p => (
                          <Pill key={p} label={opt(p)} active={form.petTypes.includes(p)} onClick={() => toggleArr("petTypes", p)} />
                        ))}
                      </div>
                    </div>
                  )}

                  <Field label={f.mustHaves} hint={f.pickAll}>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                      {MUST_HAVES.map(m => (
                        <Pill key={m} label={opt(m)} active={form.mustHaves.includes(m)} onClick={() => toggleArr("mustHaves", m)} />
                      ))}
                    </div>
                  </Field>
                </Section>

                <Divider />

                {/* ANYTHING ELSE */}
                <Section title={f.anythingElse} icon="💬">
                  <Field label={f.notes} hint={f.optional}>
                    <textarea
                      placeholder={f.notesPh}
                      value={form.notes}
                      onChange={e => set("notes", e.target.value)}
                      onFocus={() => setFocused("notes")} onBlur={() => setFocused(null)}
                      rows={4}
                      style={{
                        ...inputStyle,
                        borderColor: focused === "notes" ? brand.navy : "#E2E5EC",
                        resize: "vertical", lineHeight: 1.6,
                      }}
                    />
                  </Field>
                </Section>

                <Divider />

                {/* CONTACT */}
                <Section title={f.yourInfo} icon="👤">
                  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    <input
                      type="text" placeholder={f.namePh}
                      value={form.name} onChange={e => set("name", e.target.value)}
                      onFocus={() => setFocused("name")} onBlur={() => setFocused(null)}
                      style={{ ...inputStyle, borderColor: focused === "name" ? brand.navy : "#E2E5EC" }}
                    />
                    <input
                      type="email" placeholder={f.emailPh}
                      value={form.email} onChange={e => set("email", e.target.value)}
                      onFocus={() => setFocused("email")} onBlur={() => setFocused(null)}
                      style={{ ...inputStyle, borderColor: focused === "email" ? brand.navy : "#E2E5EC" }}
                    />
                    <input
                      type="tel" placeholder={f.phonePh}
                      value={form.phone} onChange={e => set("phone", e.target.value)}
                      onFocus={() => setFocused("phone")} onBlur={() => setFocused(null)}
                      style={{ ...inputStyle, borderColor: focused === "phone" ? brand.navy : "#E2E5EC" }}
                    />
                  </div>
                </Section>

                {/* SUBMIT */}
                <div style={{ padding: "24px 32px 32px" }}>
                  <button
                    type="button" onClick={handleSubmit}
                    disabled={!canSubmit || submitting}
                    style={{
                      width: "100%", padding: "16px 24px", borderRadius: 14, border: "none",
                      fontSize: 16, fontWeight: 800, cursor: canSubmit && !submitting ? "pointer" : "not-allowed",
                      fontFamily: "inherit", transition: "all 0.2s", letterSpacing: "-0.2px",
                      background: canSubmit && !submitting
                        ? `linear-gradient(135deg, ${brand.navyDark} 0%, ${brand.navy} 100%)`
                        : "#C5CBE0",
                      color: "#fff",
                      boxShadow: canSubmit && !submitting ? "0 6px 24px rgba(31, 63, 191,0.25)" : "none",
                    }}
                  >
                    {submitting ? f.sending : f.submit}
                  </button>
                  {error && (
                    <p style={{
                      marginTop: 12, marginBottom: 0, padding: "10px 14px", borderRadius: 10,
                      background: "#FEF2F2", border: "1px solid #FECACA", color: "#B42318",
                      fontSize: 13, fontWeight: 600, textAlign: "center",
                    }}>
                      {error}
                    </p>
                  )}
                  {!error && (!form.name || !form.email || !form.city) && (
                    <p style={{ textAlign: "center", fontSize: 12, color: "#8B92A5", marginTop: 10 }}>
                      {f.required}
                    </p>
                  )}
                </div>

              </div>
            </div>
          </>
        )}
      </main>

      <SiteFooter />
    </>
  );
}

function Section({ title, icon, children }) {
  return (
    <div style={{ padding: "28px 32px", display: "flex", flexDirection: "column", gap: 20 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ fontSize: 16 }}>{icon}</span>
        <h2 style={{ margin: 0, fontSize: 15, fontWeight: 800, color: brand.navy, letterSpacing: "-0.2px" }}>{title}</h2>
      </div>
      {children}
    </div>
  );
}

function Divider() {
  return <div style={{ height: 1, background: "#F0F2F7", margin: "0 32px" }} />;
}

function SuccessState({ name }) {
  const f = useT().fap;
  const lp = useLocalePath();
  const first = name.split(" ")[0];
  return (
    <div style={{
      maxWidth: 480, margin: "60px auto", padding: "0 16px",
      display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 24,
    }}>
      <div style={{
        width: 80, height: 80, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
        background: `linear-gradient(135deg, ${brand.navyDark} 0%, ${brand.navy} 100%)`,
        fontSize: 36, color: brand.gold,
      }}>✓</div>
      <div>
        <h2 style={{ fontSize: 28, fontWeight: 800, color: brand.navy, margin: "0 0 12px" }}>
          {f.doneTitle(first)}
        </h2>
        <p style={{ fontSize: 16, color: "#5A6278", lineHeight: 1.6, margin: 0 }}>
          {f.doneText}
        </p>
      </div>
      <a href={lp("/")} style={{
        padding: "14px 32px", borderRadius: 12, fontSize: 15, fontWeight: 700,
        background: brand.gold, color: brand.navy, textDecoration: "none",
        boxShadow: "0 4px 16px rgba(201,168,76,0.3)",
      }}>
        {f.browse}
      </a>
    </div>
  );
}
