"use client";

import { useEffect, useMemo, useState } from "react";
import { adminStore } from "@/lib/adminSession";
import AdminRestoring from "@/app/admin/AdminRestoring";

const NAVY = "#1F3FBF";
const PW_KEY = "rb_admin_pw";

const CHECKS = [
  ["location", "Location"],
  ["photo", "Photo"],
  ["price", "Price"],
  ["units", "Units"],
  ["description", "Description"],
];
// What a listing needs before it is "ready". Units and description are shown
// but not required, matching lib/visibility.js.
const REQUIRED = ["location", "photo", "price"];

const VIEWS = [
  ["ready", "Ready to publish"],
  ["drafts", "All drafts"],
  ["live", "Live"],
  ["all", "Everything"],
];

export default function AdminListingsClient() {
  const [pw, setPw] = useState("");
  const [authed, setAuthed] = useState(false);
  // True until a remembered sign-in has been checked, so the password form
  // does not flash up for someone who is already signed in.
  const [restoring, setRestoring] = useState(true);
  const [authError, setAuthError] = useState("");
  const [loading, setLoading] = useState(false);

  const [buildings, setBuildings] = useState([]);
  const [query, setQuery] = useState("");
  const [view, setView] = useState("all");
  const [saving, setSaving] = useState({});

  async function load(password) {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/visibility", { headers: { "x-admin-password": password } });
      if (res.status === 401) {
        setAuthError("Wrong password");
        setAuthed(false);
        adminStore.removeItem(PW_KEY);
        return false;
      }
      if (res.status === 429) {
        setAuthError("Too many wrong attempts from this address. Try again in fifteen minutes.");
        setAuthed(false);
        return false;
      }
      const raw = await res.text();
      let data;
      try { data = JSON.parse(raw); }
      catch {
        setAuthError(`Server error (${res.status}). ${raw.slice(0, 120)}`);
        setAuthed(false);
        return false;
      }
      if (!res.ok) {
        setAuthError(data.error || `Server error (${res.status})`);
        setAuthed(false);
        return false;
      }
      setBuildings(data.buildings || []);
      setAuthed(true);
      setAuthError("");
      return true;
    } catch (err) {
      setAuthError(`Network error: ${err.message}`);
      return false;
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const v = new URLSearchParams(window.location.search).get("view");
    if (VIEWS.some(([k]) => k === v)) setView(v);
    const saved = adminStore.getItem(PW_KEY);
    if (saved) { setPw(saved); Promise.resolve(load(saved)).finally(() => setRestoring(false)); }
    else setRestoring(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleLogin(e) {
    e.preventDefault();
    if (await load(pw)) adminStore.setItem(PW_KEY, pw);
  }

  async function toggle(b) {
    const next = !b.published;
    if (next) {
      const missing = REQUIRED.filter(k => !b.checks[k]).map(k => CHECKS.find(c => c[0] === k)[1].toLowerCase());
      if (missing.length && !window.confirm(
        `"${b.mondayName || b.name}" has no ${missing.join(", no ")}.\n\n` +
        `Renters will see it like that. Publish anyway?`
      )) return;
    }
    setSaving(s => ({ ...s, [b.id]: true }));
    // Optimistic: the switch should feel instant, and a failure puts it back.
    setBuildings(list => list.map(x => (x.id === b.id ? { ...x, published: next } : x)));
    try {
      const res = await fetch("/api/admin/visibility", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-admin-password": pw },
        body: JSON.stringify({ id: b.id, published: next }),
      });
      if (!res.ok) throw new Error(`${res.status}`);
      setAuthError("");
    } catch {
      setBuildings(list => list.map(x => (x.id === b.id ? { ...x, published: !next } : x)));
      setAuthError(`Could not change "${b.mondayName || b.name}". Try again.`);
    } finally {
      setSaving(s => ({ ...s, [b.id]: false }));
    }
  }

  const counts = useMemo(() => ({
    live: buildings.filter(b => b.published).length,
    drafts: buildings.filter(b => !b.published).length,
    ready: buildings.filter(b => !b.published && b.complete).length,
    all: buildings.length,
  }), [buildings]);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return buildings.filter(b => {
      if (view === "live" && !b.published) return false;
      if (view === "drafts" && b.published) return false;
      if (view === "ready" && (b.published || !b.complete)) return false;
      if (!q) return true;
      return `${b.mondayName} ${b.name} ${b.city}`.toLowerCase().includes(q);
    });
  }, [buildings, query, view]);

  if (restoring) return <AdminRestoring />;
  if (!authed) {
    return (
      <main style={S.gate}>
        <form onSubmit={handleLogin} style={S.gateCard}>
          <div style={S.gateTitle}>Listings</div>
          <p style={S.gateBlurb}>Choose what appears on the public site.</p>
          <input type="password" value={pw} onChange={e => setPw(e.target.value)}
            placeholder="Admin password" autoFocus style={S.input} />
          <button type="submit" disabled={loading || !pw} style={S.primary}>
            {loading ? "Checking…" : "Sign in"}
          </button>
          {authError && <div style={S.err}>{authError}</div>}
        </form>
      </main>
    );
  }

  return (
    <main style={S.page}>
      <header style={S.head}>
        <div>
          <h1 style={S.h1}>Listings</h1>
          <p style={S.sub}>
            {counts.live} live · {counts.drafts} draft{counts.drafts === 1 ? "" : "s"}
            {counts.ready > 0 && <> · <strong style={{ color: "#166534" }}>{counts.ready} ready to publish</strong></>}
          </p>
        </div>
        <a href="/admin" style={S.link}>← All tools</a>
      </header>

      <p style={S.note}>
        New listings from Monday arrive here as drafts. Nothing reaches the site until you switch it on,
        and switching it off takes it down straight away. A listing marked Leased in Monday leaves the
        site on its own, whatever its switch says.
      </p>

      {authError && <div style={S.err}>{authError}</div>}

      <div style={S.tabs} role="tablist">
        {VIEWS.map(([k, label]) => (
          <button key={k} type="button" role="tab" aria-selected={view === k}
            onClick={() => setView(k)} style={view === k ? S.tabOn : S.tab}>
            {label} <span style={S.tabCount}>{counts[k]}</span>
          </button>
        ))}
        <input value={query} onChange={e => setQuery(e.target.value)}
          placeholder="Search building or city…" style={S.search} />
      </div>

      <div style={S.list}>
        {shown.length === 0 && (
          <div style={S.empty}>
            {view === "ready" && !query
              ? "No complete drafts waiting. Drafts need a location, a photo and a price to show up here."
              : "Nothing matches."}
          </div>
        )}
        {shown.map(b => (
          <div key={b.id} style={S.row} data-id={b.id}>
            <div style={S.thumb}>
              {b.photo
                ? <img src={b.photo} alt="" style={S.thumbImg} loading="lazy" />
                : <span style={S.thumbNone}>No photo</span>}
            </div>

            <div style={{ minWidth: 0, flex: 1 }}>
              <a href={`/admin/listings/${b.id}`} style={{ ...S.rowName, display: "block", textDecoration: "none" }}>{b.mondayName || b.name}</a>
              <div style={S.rowMeta}>
                {b.city} · on the site as “{b.name}”
              </div>
              <div style={S.checks}>
                {CHECKS.map(([k, label]) => (
                  <span key={k} style={b.checks[k] ? S.chkOk : (REQUIRED.includes(k) ? S.chkMissing : S.chkSoft)}>
                    {b.checks[k] ? "✓" : "✗"} {label}
                  </span>
                ))}
              </div>
              <div style={S.links}>
                <a href={`/admin/listings/${b.id}`} style={{ ...S.smallLink, fontWeight: 700 }}>Edit photos, description, prices →</a>
                {b.mondayUrl && <a href={b.mondayUrl} target="_blank" rel="noreferrer" style={S.smallLink}>Open in Monday</a>}
                {b.published && <a href={`/buildings/${b.slug}`} target="_blank" rel="noreferrer" style={S.smallLink}>View on site</a>}
              </div>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={b.published}
              aria-label={`${b.published ? "Live" : "Off"}: ${b.mondayName || b.name}`}
              onClick={() => toggle(b)}
              disabled={saving[b.id]}
              style={S.switchWrap}
            >
              <span style={{ ...S.switchTrack, background: b.published ? "#16A34A" : "#CBD5E1" }}>
                <span style={{ ...S.switchKnob, transform: b.published ? "translateX(20px)" : "translateX(0)" }} />
              </span>
              <span style={{ ...S.switchLabel, color: b.published ? "#166534" : "#64748B" }}>
                {saving[b.id] ? "…" : b.published ? "Live" : "Off"}
              </span>
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}

const chip = { borderRadius: 999, padding: "2px 8px", fontSize: 11, fontWeight: 650, whiteSpace: "nowrap" };

const S = {
  gate: { minHeight: "100vh", display: "grid", placeItems: "center", background: "#F8FAFC", padding: 24 },
  gateCard: {
    width: "100%", maxWidth: 380, background: "#fff", border: "1px solid #E2E8F0",
    borderRadius: 14, padding: 28, display: "grid", gap: 12, boxShadow: "0 1px 3px rgba(31, 63, 191,.06)",
  },
  gateTitle: { fontSize: 20, fontWeight: 700, color: NAVY },
  gateBlurb: { margin: 0, fontSize: 13, lineHeight: 1.5, color: "#64748B" },

  page: { maxWidth: 900, margin: "0 auto", padding: "40px 24px 80px" },
  head: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16, flexWrap: "wrap", marginBottom: 16 },
  h1: { margin: 0, fontSize: 28, fontWeight: 700, color: NAVY },
  sub: { margin: "6px 0 0", fontSize: 14, color: "#64748B" },
  note: { margin: "0 0 18px", fontSize: 13, lineHeight: 1.6, color: "#64748B", maxWidth: 660 },

  tabs: { display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap", marginBottom: 14 },
  tab: { minHeight: 36, padding: "0 13px", border: "1px solid #E2E8F0", borderRadius: 999, background: "#fff", color: "#475569", fontSize: 13, fontWeight: 600, cursor: "pointer" },
  tabOn: { minHeight: 36, padding: "0 13px", border: `1px solid ${NAVY}`, borderRadius: 999, background: NAVY, color: "#fff", fontSize: 13, fontWeight: 600, cursor: "pointer" },
  tabCount: { opacity: 0.7, fontWeight: 500, marginLeft: 2 },
  search: {
    marginLeft: "auto", minHeight: 38, padding: "0 13px", border: "1px solid #E8EBF0",
    borderRadius: 999, fontSize: 13, width: 240, maxWidth: "100%", boxSizing: "border-box",
  },

  list: { display: "flex", flexDirection: "column", gap: 8 },
  empty: { background: "#fff", border: "1px solid #E2E8F0", borderRadius: 12, padding: "40px 20px", textAlign: "center", color: "#94A3B8", fontSize: 14, lineHeight: 1.5 },
  row: {
    display: "flex", alignItems: "center", gap: 14, background: "#fff",
    border: "1px solid #E2E8F0", borderRadius: 11, padding: "12px 14px",
  },
  thumb: { width: 72, height: 54, borderRadius: 8, overflow: "hidden", background: "#F1F5F9", flexShrink: 0, display: "grid", placeItems: "center" },
  thumbImg: { width: "100%", height: "100%", objectFit: "cover", display: "block" },
  thumbNone: { fontSize: 10, color: "#94A3B8", textAlign: "center", padding: 4 },
  rowName: { fontSize: 14, fontWeight: 650, color: NAVY, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  rowMeta: { fontSize: 12, color: "#8B92A5", marginTop: 2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  checks: { display: "flex", gap: 5, flexWrap: "wrap", marginTop: 7 },
  chkOk: { ...chip, background: "#F0FDF4", color: "#166534" },
  chkMissing: { ...chip, background: "#FEF2F2", color: "#991B1B" },
  chkSoft: { ...chip, background: "#F8FAFC", color: "#94A3B8" },
  links: { display: "flex", gap: 14, marginTop: 6, flexWrap: "wrap" },
  smallLink: { color: NAVY, fontSize: 12, fontWeight: 600, textDecoration: "none" },

  switchWrap: { display: "flex", flexDirection: "column", alignItems: "center", gap: 4, border: 0, background: "transparent", cursor: "pointer", padding: 6, flexShrink: 0, minWidth: 56 },
  switchTrack: { width: 44, height: 24, borderRadius: 999, position: "relative", transition: "background .15s", display: "block" },
  switchKnob: { position: "absolute", top: 2, left: 2, width: 20, height: 20, borderRadius: "50%", background: "#fff", boxShadow: "0 1px 2px rgba(0,0,0,.25)", transition: "transform .15s", display: "block" },
  switchLabel: { fontSize: 11, fontWeight: 700 },

  link: { color: NAVY, fontSize: 13, fontWeight: 600, textDecoration: "none", flexShrink: 0, minHeight: 36, display: "flex", alignItems: "center" },
  input: { minHeight: 42, padding: "0 12px", border: "1px solid #CBD5E1", borderRadius: 9, fontSize: 15 },
  primary: { minHeight: 42, border: 0, borderRadius: 9, background: NAVY, color: "#fff", fontSize: 15, fontWeight: 600, cursor: "pointer" },
  err: { background: "#FEF2F2", color: "#991B1B", border: "1px solid #FECACA", borderRadius: 8, padding: "10px 12px", fontSize: 13, marginBottom: 14 },
};
