"use client";

import { useEffect, useState } from "react";
import { adminStore } from "@/lib/adminSession";
import AdminRestoring from "@/app/admin/AdminRestoring";

const NAVY = "#1F3FBF";
const PW_KEY = "rb_admin_pw";
const MAX_BYTES = 10 * 1024 * 1024;
const UNSUPPORTED = /\.(heic|heif|tiff?|bmp|avif)$/i;
const UNIT_SUGGESTIONS = ["Studio", "1 Bedroom", "1 Bedroom + Den", "2 Bedrooms", "2 Bedrooms + Den", "3 Bedrooms", "4 Bedrooms"];

// One listing, edited on the website. Monday proposes; this page confirms.
// Nothing saved here is written back to monday.
export default function ListingEditorClient({ id }) {
  const [pw, setPw] = useState("");
  const [authed, setAuthed] = useState(false);
  // True until a remembered sign-in has been checked, so the password form
  // does not flash up for someone who is already signed in.
  const [restoring, setRestoring] = useState(true);
  const [error, setError] = useState("");
  const [toast, setToast] = useState(null);
  const [listing, setListing] = useState(null);

  const [photos, setPhotos] = useState([]);      // {url, name, status, error?, file?}
  const [photosDirty, setPhotosDirty] = useState(false);
  const [uploading, setUploading] = useState("");
  const [desc, setDesc] = useState("");
  const [units, setUnits] = useState([]);
  const [saving, setSaving] = useState("");
  const [showMonday, setShowMonday] = useState(false);

  const api = (path, opts = {}, password = pw) =>
    fetch(path, { ...opts, headers: { ...(opts.headers || {}), "x-admin-password": password } });

  async function load(password = pw) {
    const res = await api(`/api/admin/listing?id=${encodeURIComponent(id)}`, {}, password);
    if (res.status === 401) { adminStore.removeItem(PW_KEY); setAuthed(false); setError("Wrong password"); return false; }
    const data = await res.json().catch(() => ({}));
    if (!res.ok) { setAuthed(true); setError(data.error || `Server error (${res.status})`); return false; }
    const l = data.listing;
    setListing(l);
    setPhotos(l.photos.map((url, i) => ({ url, name: `Photo ${i + 1}`, status: "saved" })));
    setPhotosDirty(false);
    setDesc(l.description);
    setUnits(l.units.length ? l.units.map(u => ({ type: u.type, price: u.price ?? "" })) : []);
    setAuthed(true);
    setError("");
    return true;
  }

  useEffect(() => {
    const saved = adminStore.getItem(PW_KEY);
    if (saved) { setPw(saved); Promise.resolve(load(saved)).finally(() => setRestoring(false)); }
    else setRestoring(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(t);
  }, [toast]);

  async function signIn(e) {
    e.preventDefault();
    if (await load(pw)) adminStore.setItem(PW_KEY, pw);
  }

  // ---- switch ----
  async function toggle() {
    const next = !listing.published;
    setListing(l => ({ ...l, published: next }));
    const res = await api("/api/admin/visibility", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: listing.id, published: next }),
    });
    if (!res.ok) { setListing(l => ({ ...l, published: !next })); setToast({ bad: true, msg: "Could not change the switch. Try again." }); }
    else setToast({ msg: next ? "Live on the site" : "Taken off the site" });
  }

  // ---- photos ----
  async function uploadOne(file) {
    if (file.size > MAX_BYTES) throw new Error(`Too large (${(file.size / 1048576).toFixed(1)}MB, max 10MB)`);
    if (UNSUPPORTED.test(file.name) || /heic|heif/i.test(file.type)) throw new Error("Format not supported — save as JPEG first");
    const r = await api("/api/admin/upload-url", { method: "POST" });
    if (!r.ok) throw new Error(`Could not get an upload link (${r.status})`);
    const { uploadURL, deliveryURL } = await r.json();
    const fd = new FormData();
    fd.append("file", file);
    const up = await fetch(uploadURL, { method: "POST", body: fd });
    if (!up.ok) {
      let reason = `HTTP ${up.status}`;
      try { const b = await up.json(); reason = b?.errors?.map(e => e.message).join("; ") || reason; } catch { /* keep */ }
      throw new Error(reason);
    }
    return deliveryURL;
  }

  async function addFiles(fileList) {
    const files = Array.from(fileList || []).filter(f => f.type.startsWith("image/") || UNSUPPORTED.test(f.name));
    if (!files.length) return;
    const added = [];
    for (let i = 0; i < files.length; i++) {
      setUploading(`Uploading ${i + 1} of ${files.length}…`);
      try { added.push({ url: await uploadOne(files[i]), name: files[i].name, status: "new" }); }
      catch (err) { added.push({ url: null, name: files[i].name, status: "error", error: err.message, file: files[i] }); }
    }
    setUploading("");
    setPhotos(p => [...p, ...added]);
    setPhotosDirty(true);
    const failed = added.filter(a => !a.url).length;
    if (failed) setToast({ bad: true, msg: `${failed} of ${files.length} failed — see the red tiles` });
  }

  function movePhoto(i, dir) {
    setPhotos(p => {
      const n = [...p]; const j = i + dir;
      if (j < 0 || j >= n.length) return p;
      [n[i], n[j]] = [n[j], n[i]];
      return n;
    });
    setPhotosDirty(true);
  }
  function removePhoto(i) { setPhotos(p => p.filter((_, k) => k !== i)); setPhotosDirty(true); }

  async function savePhotos() {
    setSaving("photos");
    try {
      const urls = photos.filter(p => p.url).map(p => p.url);
      const res = await api("/api/admin/save-gallery", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ itemId: listing.id, urls }),
      });
      if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || "Save failed");
      await load();
      setToast({ msg: `Photos saved — ${urls.length} on the site` });
    } catch (err) { setToast({ bad: true, msg: err.message }); }
    finally { setSaving(""); }
  }

  // ---- description + units ----
  async function saveFields(patch, label) {
    setSaving(label);
    try {
      const res = await api("/api/admin/listing", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: listing.id, ...patch }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Save failed");
      await load();
      setToast({ msg: "Saved — live on the site" });
    } catch (err) { setToast({ bad: true, msg: err.message }); }
    finally { setSaving(""); }
  }

  const setUnit = (i, field, value) => setUnits(u => u.map((x, k) => (k === i ? { ...x, [field]: value } : x)));
  const descDirty = listing && desc !== listing.description;
  const unitsDirty = listing && JSON.stringify(units.map(u => ({ type: u.type.trim(), price: u.price === "" ? null : Number(u.price) })))
    !== JSON.stringify(listing.units.map(u => ({ type: u.type, price: u.price ?? null })));

  // ---- render ----
  if (restoring) return <AdminRestoring />;
  if (!authed) {
    return (
      <main style={S.gate}>
        <form onSubmit={signIn} style={S.gateCard}>
          <div style={S.gateTitle}>Edit listing</div>
          <input type="password" value={pw} onChange={e => setPw(e.target.value)} placeholder="Admin password" autoFocus style={S.input} />
          <button type="submit" disabled={!pw} style={S.primary}>Sign in</button>
          {error && <div style={S.err}>{error}</div>}
        </form>
      </main>
    );
  }

  if (!listing) {
    return (
      <main style={S.page}>
        <a href="/admin/listings" style={S.back}>← All listings</a>
        <div style={{ ...S.err, marginTop: 16 }}>{error || "Loading…"}</div>
      </main>
    );
  }

  return (
    <main style={S.page}>
      <a href="/admin/listings" style={S.back}>← All listings</a>

      <header style={S.head}>
        <div style={{ minWidth: 0 }}>
          <h1 style={S.h1}>{listing.mondayName || listing.name}</h1>
          <p style={S.sub}>{listing.city} · on the site as “{listing.name}”</p>
          <div style={S.headLinks}>
            {listing.published && <a href={`/buildings/${listing.slug}`} target="_blank" rel="noreferrer" style={S.link}>View on site ↗</a>}
            {listing.mondayUrl && <a href={listing.mondayUrl} target="_blank" rel="noreferrer" style={S.link}>Open in Monday ↗</a>}
          </div>
        </div>
        <button type="button" role="switch" aria-checked={listing.published} onClick={toggle} style={S.switchWrap}
          aria-label={listing.published ? "Live — click to take off the site" : "Off — click to put on the site"}>
          <span style={{ ...S.track, background: listing.published ? "#16A34A" : "#CBD5E1" }}>
            <span style={{ ...S.knob, transform: listing.published ? "translateX(20px)" : "none" }} />
          </span>
          <span style={{ ...S.switchLabel, color: listing.published ? "#166534" : "#64748B" }}>{listing.published ? "Live" : "Off"}</span>
        </button>
      </header>

      <p style={S.note}>Changes here show on the website right away. Nothing is written back to Monday.</p>

      {/* PHOTOS */}
      <section style={S.card}>
        <div style={S.cardHead}>
          <h2 style={S.h2}>Photos <span style={S.count}>{photos.filter(p => p.url).length}</span></h2>
        </div>
        <label style={S.drop}
          onDragOver={e => e.preventDefault()}
          onDrop={e => { e.preventDefault(); addFiles(e.dataTransfer.files); }}>
          <input type="file" multiple accept="image/*" style={{ display: "none" }}
            onChange={e => { addFiles(e.target.files); e.target.value = ""; }} disabled={Boolean(uploading)} />
          <strong style={{ color: NAVY }}>{uploading || "Drop photos here, or click to choose"}</strong>
          <span style={{ fontSize: 12, color: "#8B92A5" }}>The first photo is the cover. JPEG or PNG, up to 10MB each.</span>
        </label>
        {photos.length > 0 && (
          <div style={S.grid}>
            {photos.map((p, i) => (
              <div key={`${p.url || p.name}-${i}`} style={S.tile}>
                {p.url
                  ? <img src={p.url} alt="" style={S.tileImg} />
                  : <div style={S.tileErr}><strong>Failed</strong><span>{(p.error || "").slice(0, 60)}</span></div>}
                {i === 0 && p.url && <span style={S.cover}>COVER</span>}
                <div style={S.tileBar}>
                  <button type="button" onClick={() => movePhoto(i, -1)} disabled={i === 0} style={S.mini} aria-label="Move left">←</button>
                  <button type="button" onClick={() => movePhoto(i, 1)} disabled={i === photos.length - 1} style={S.mini} aria-label="Move right">→</button>
                  <button type="button" onClick={() => removePhoto(i)} style={{ ...S.mini, marginLeft: "auto", color: "#B91C1C" }} aria-label="Remove">✕</button>
                </div>
              </div>
            ))}
          </div>
        )}
        <div style={S.actions}>
          <button type="button" onClick={savePhotos} disabled={!photosDirty || saving === "photos" || Boolean(uploading)} style={photosDirty ? S.primary : S.primaryOff}>
            {saving === "photos" ? "Saving…" : "Save photos"}
          </button>
          {photosDirty && <span style={S.unsaved}>Unsaved changes</span>}
        </div>
      </section>

      {/* DESCRIPTION */}
      <section style={S.card}>
        <div style={S.cardHead}>
          <h2 style={S.h2}>Description</h2>
          {listing.edited.description && <span style={S.badge}>Edited on website</span>}
        </div>
        <textarea value={desc} onChange={e => setDesc(e.target.value)} rows={8} style={S.textarea}
          placeholder="No description yet. Write one here — it shows on the listing page." />
        <div style={S.actions}>
          <button type="button" onClick={() => saveFields({ description: desc }, "description")} disabled={!descDirty || saving === "description"} style={descDirty ? S.primary : S.primaryOff}>
            {saving === "description" ? "Saving…" : "Save description"}
          </button>
          {descDirty && <span style={S.unsaved}>Unsaved changes</span>}
          {listing.edited.description && (
            <button type="button" style={S.ghost} onClick={() => {
              if (window.confirm("Drop the website's version and use Monday's description again?")) saveFields({ description: null }, "description");
            }}>Use Monday’s</button>
          )}
        </div>
        {listing.edited.description && (
          <div style={{ marginTop: 10 }}>
            <button type="button" style={S.textBtn} onClick={() => setShowMonday(s => !s)}>{showMonday ? "Hide" : "Show"} what Monday says</button>
            {showMonday && <div style={S.monday}>{listing.monday.description || <em>Monday has no description.</em>}</div>}
          </div>
        )}
      </section>

      {/* UNITS */}
      <section style={S.card}>
        <div style={S.cardHead}>
          <h2 style={S.h2}>Unit types and prices</h2>
          {listing.edited.units && <span style={S.badge}>Edited on website</span>}
        </div>
        <p style={S.help}>Price is the monthly rent the unit starts at. Leave it empty to show “Contact us for pricing”.</p>
        <datalist id="unit-types">{UNIT_SUGGESTIONS.map(u => <option key={u} value={u} />)}</datalist>
        <div style={S.unitList}>
          {units.length === 0 && <div style={S.empty}>No unit types yet.</div>}
          {units.map((u, i) => (
            <div key={i} style={S.unitRow}>
              <input list="unit-types" value={u.type} onChange={e => setUnit(i, "type", e.target.value)} placeholder="e.g. 2 Bedrooms" style={{ ...S.input, flex: 2, minWidth: 0 }} aria-label="Unit type" />
              <div style={S.priceWrap}>
                <span style={S.dollar}>$</span>
                <input inputMode="numeric" value={u.price} onChange={e => setUnit(i, "price", e.target.value.replace(/[^\d]/g, ""))} placeholder="—" style={S.priceInput} aria-label="Monthly price" />
                <span style={S.perMonth}>/mo</span>
              </div>
              <button type="button" onClick={() => setUnits(us => us.filter((_, k) => k !== i))} style={{ ...S.mini, color: "#B91C1C" }} aria-label="Remove unit type">✕</button>
            </div>
          ))}
        </div>
        <button type="button" style={{ ...S.ghost, marginTop: 10 }} onClick={() => setUnits(us => [...us, { type: "", price: "" }])}>+ Add unit type</button>
        <div style={S.actions}>
          <button type="button" disabled={!unitsDirty || saving === "units"} style={unitsDirty ? S.primary : S.primaryOff}
            onClick={() => saveFields({ units: units.filter(u => u.type.trim()).map(u => ({ type: u.type.trim(), price: u.price === "" ? null : Number(u.price) })) }, "units")}>
            {saving === "units" ? "Saving…" : "Save units"}
          </button>
          {unitsDirty && <span style={S.unsaved}>Unsaved changes</span>}
          {listing.edited.units && (
            <button type="button" style={S.ghost} onClick={() => {
              if (window.confirm("Drop the website's units and prices and use Monday's again?")) saveFields({ units: null }, "units");
            }}>Use Monday’s</button>
          )}
        </div>
        {listing.edited.units && (
          <p style={{ ...S.help, marginTop: 10 }}>
            Monday says: {listing.monday.units.length
              ? listing.monday.units.map(u => `${u.type}${u.price ? ` $${u.price.toLocaleString()}` : ""}`).join(" · ")
              : "no unit types"}
          </p>
        )}
      </section>

      {toast && <div role="status" style={{ ...S.toast, background: toast.bad ? "#B91C1C" : NAVY }}>{toast.msg}</div>}
    </main>
  );
}

const S = {
  gate: { minHeight: "100vh", display: "grid", placeItems: "center", background: "#F8FAFC", padding: 24 },
  gateCard: { width: "100%", maxWidth: 380, background: "#fff", border: "1px solid #E2E8F0", borderRadius: 14, padding: 28, display: "grid", gap: 12 },
  gateTitle: { fontSize: 20, fontWeight: 700, color: NAVY },

  page: { maxWidth: 820, margin: "0 auto", padding: "28px 20px 100px" },
  back: { color: NAVY, fontSize: 13, fontWeight: 600, textDecoration: "none" },
  head: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16, marginTop: 14 },
  h1: { margin: 0, fontSize: 26, fontWeight: 700, color: NAVY, overflowWrap: "anywhere" },
  sub: { margin: "6px 0 0", fontSize: 14, color: "#64748B" },
  headLinks: { display: "flex", gap: 16, marginTop: 8, flexWrap: "wrap" },
  link: { color: NAVY, fontSize: 13, fontWeight: 600, textDecoration: "none" },
  note: { fontSize: 13, color: "#64748B", margin: "14px 0 18px" },

  switchWrap: { display: "flex", flexDirection: "column", alignItems: "center", gap: 4, border: 0, background: "transparent", cursor: "pointer", padding: 6, flexShrink: 0 },
  track: { width: 44, height: 24, borderRadius: 999, position: "relative", display: "block", transition: "background .15s" },
  knob: { position: "absolute", top: 2, left: 2, width: 20, height: 20, borderRadius: "50%", background: "#fff", boxShadow: "0 1px 2px rgba(0,0,0,.25)", display: "block", transition: "transform .15s" },
  switchLabel: { fontSize: 11, fontWeight: 700 },

  card: { background: "#fff", border: "1px solid #E2E8F0", borderRadius: 14, padding: 20, marginBottom: 16 },
  cardHead: { display: "flex", alignItems: "center", gap: 10, marginBottom: 12, flexWrap: "wrap" },
  h2: { margin: 0, fontSize: 17, fontWeight: 700, color: NAVY },
  count: { fontSize: 13, color: "#8B92A5", fontWeight: 500, marginLeft: 4 },
  badge: { background: "#EEF2FF", color: "#3730A3", borderRadius: 999, padding: "3px 9px", fontSize: 11, fontWeight: 700 },
  help: { fontSize: 13, color: "#64748B", margin: "0 0 12px", lineHeight: 1.5 },

  drop: { display: "flex", flexDirection: "column", alignItems: "center", gap: 4, border: "2px dashed #C9D2E3", borderRadius: 12, padding: 22, textAlign: "center", cursor: "pointer", background: "#FAFBFD", marginBottom: 14 },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(118px, 1fr))", gap: 10 },
  tile: { border: "1px solid #E8EBF0", borderRadius: 10, overflow: "hidden", position: "relative", background: "#F7F8FA" },
  tileImg: { width: "100%", height: 88, objectFit: "cover", display: "block" },
  tileErr: { height: 88, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 2, fontSize: 10, color: "#B91C1C", background: "#FEF2F2", padding: 6, textAlign: "center" },
  cover: { position: "absolute", top: 6, left: 6, background: NAVY, color: "#fff", fontSize: 10, fontWeight: 700, padding: "2px 7px", borderRadius: 6 },
  tileBar: { display: "flex", gap: 4, padding: 6 },
  mini: { minWidth: 32, minHeight: 32, border: "1px solid #E8EBF0", background: "#fff", borderRadius: 6, cursor: "pointer", fontSize: 13 },

  textarea: { width: "100%", boxSizing: "border-box", border: "1px solid #CBD5E1", borderRadius: 10, padding: 12, fontSize: 14, lineHeight: 1.55, fontFamily: "inherit", resize: "vertical" },
  monday: { marginTop: 8, background: "#F8FAFC", border: "1px solid #E2E8F0", borderRadius: 10, padding: 12, fontSize: 13, color: "#475569", whiteSpace: "pre-wrap", lineHeight: 1.5 },
  textBtn: { border: 0, background: "none", color: NAVY, fontSize: 13, fontWeight: 600, cursor: "pointer", padding: 0 },

  unitList: { display: "flex", flexDirection: "column", gap: 8 },
  unitRow: { display: "flex", gap: 8, alignItems: "center" },
  priceWrap: { display: "flex", alignItems: "center", border: "1px solid #CBD5E1", borderRadius: 9, padding: "0 10px", minHeight: 42, flex: 1, minWidth: 0, maxWidth: 170, boxSizing: "border-box" },
  dollar: { color: "#64748B", fontSize: 14 },
  priceInput: { border: 0, outline: "none", width: "100%", minWidth: 0, fontSize: 15, padding: "0 4px", fontFamily: "inherit" },
  perMonth: { color: "#94A3B8", fontSize: 12 },
  empty: { fontSize: 13, color: "#94A3B8", padding: "6px 0" },

  actions: { display: "flex", alignItems: "center", gap: 12, marginTop: 14, flexWrap: "wrap" },
  unsaved: { fontSize: 12, color: "#B45309", fontWeight: 600 },
  input: { minHeight: 42, padding: "0 12px", border: "1px solid #CBD5E1", borderRadius: 9, fontSize: 15, boxSizing: "border-box", fontFamily: "inherit" },
  primary: { minHeight: 42, padding: "0 18px", border: 0, borderRadius: 9, background: NAVY, color: "#fff", fontSize: 14, fontWeight: 600, cursor: "pointer" },
  primaryOff: { minHeight: 42, padding: "0 18px", border: 0, borderRadius: 9, background: "#E2E8F0", color: "#94A3B8", fontSize: 14, fontWeight: 600, cursor: "default" },
  ghost: { minHeight: 38, padding: "0 14px", border: "1px solid #CBD5E1", borderRadius: 9, background: "#fff", color: NAVY, fontSize: 13, fontWeight: 600, cursor: "pointer" },
  err: { background: "#FEF2F2", color: "#991B1B", border: "1px solid #FECACA", borderRadius: 8, padding: "10px 12px", fontSize: 13 },
  toast: { position: "fixed", bottom: 20, left: "50%", transform: "translateX(-50%)", color: "#fff", padding: "12px 20px", borderRadius: 10, fontSize: 14, fontWeight: 600, boxShadow: "0 4px 20px rgba(0,0,0,.2)", maxWidth: "calc(100vw - 32px)" },
};
