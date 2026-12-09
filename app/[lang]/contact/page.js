import { meta, brand } from "@/lib/brand";
import { marketsIn } from "@/lib/cityContent";
import { SiteHeader, SiteFooter } from "@/app/components/SiteChrome";
import { getDict } from "@/lib/i18n";
import { alternatesFor } from "@/lib/i18n/seo";

export function generateMetadata({ params }) {
  const t = getDict(params.lang);
  return {
    title: { absolute: t.contact.metaTitle },
    description: t.contact.metaDesc,
    alternates: alternatesFor(params.lang, "/contact"),
  };
}

const navy = brand.navy;
const navyDark = brand.navyDark;
const gold = brand.gold;
const bg = brand.bg;
const border = brand.border;
const textMid = brand.textSecondary;
const textMute = brand.textMuted;

function Bolt() {
  return (
    <svg viewBox="0 0 24 24" fill="none" width="26" height="26" xmlns="http://www.w3.org/2000/svg">
      <path d="M13 2L4.5 13.5H11L10 22L19.5 10H13L13 2Z"
        fill="url(#cp-bolt)" stroke="url(#cp-bolt)" strokeLinejoin="round" strokeWidth="0.5"/>
      <defs>
        <linearGradient id="cp-bolt" x1="0" y1="0" x2="24" y2="24">
          <stop offset="0%" stopColor="#E2C87E"/>
          <stop offset="100%" stopColor="#C9A84C"/>
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function ContactPage({ params }) {
  const t = getDict(params.lang);
  const c = t.contact;

  const CHANNELS = [
    { icon: "📞", label: c.phone, value: meta.phone, href: `tel:${meta.phone}`, sub: c.phoneSub },
    { icon: "✉️", label: c.email, value: meta.emailPublic, href: `mailto:${meta.emailPublic}`, sub: c.emailSub },
    { icon: "📅", label: c.call, value: c.callValue, href: meta.calendly, sub: c.callSub, external: true },
  ];

  // m.dataCity is the Monday value; the dictionary holds what to show for it.
  const marketNames = (region) =>
    marketsIn(region).map(m => t.cities[m.dataCity] || m.name);

  const OFFICES = [
    { province: c.quebec, flag: "🔵", address: meta.addressQC, markets: marketNames("QC") },
    { province: c.ontario, flag: "🔴", address: meta.addressON, markets: marketNames("ON") },
  ];

  return (
    <>
      {/* HEADER */}
      <SiteHeader />

      <main style={{ background: bg, minHeight: "100vh", paddingBottom: 80 }}>

        {/* HERO */}
        <div style={{
          background: `linear-gradient(135deg, ${navyDark} 0%, ${navy} 100%)`,
          // 64 + the fixed header's height, which this page no longer provides itself
          padding: "138px 32px 56px", textAlign: "center", color: "#fff",
        }}>
          <p style={{ fontSize: 12, fontWeight: 700, color: gold, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 14 }}>
            {c.eyebrow}
          </p>
          <h1 style={{ fontSize: "clamp(28px, 5vw, 44px)", fontWeight: 800, margin: "0 0 14px", lineHeight: 1.15, letterSpacing: "-1px" }}>
            {c.title}
          </h1>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.65)", maxWidth: 420, margin: "0 auto" }}>
            {c.sub}
          </p>
        </div>

        <div style={{ maxWidth: 860, margin: "0 auto", padding: "0 20px" }}>

          {/* CONTACT CHANNELS */}
          <div style={{
            display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16,
            marginTop: -28, position: "relative", zIndex: 2,
          }} className="cp-channels">
            {CHANNELS.map(ch => (
              <a key={ch.label} href={ch.href} target={ch.external ? "_blank" : undefined}
                rel={ch.external ? "noopener noreferrer" : undefined}
                style={{
                  display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center",
                  background: "#fff", borderRadius: 20, padding: "32px 24px",
                  boxShadow: "0 4px 24px rgba(31, 63, 191,0.08)", border: `1.5px solid ${border}`,
                  textDecoration: "none", transition: "all 0.18s",
                }}>
                <span style={{ fontSize: 32, marginBottom: 14 }}>{ch.icon}</span>
                <span style={{ fontSize: 12, fontWeight: 700, color: gold, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 6 }}>
                  {ch.label}
                </span>
                <span style={{ fontSize: 15, fontWeight: 700, color: navy, marginBottom: 6 }}>{ch.value}</span>
                <span style={{ fontSize: 12, color: textMute }}>{ch.sub}</span>
              </a>
            ))}
          </div>

          {/* OFFICES */}
          <div style={{ marginTop: 48 }}>
            <h2 style={{ fontSize: 13, fontWeight: 700, color: textMute, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 20 }}>
              {c.offices}
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }} className="cp-offices">
              {OFFICES.map(o => (
                <div key={o.province} style={{
                  background: "#fff", borderRadius: 16, padding: "28px 28px",
                  border: `1.5px solid ${border}`,
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                    <span style={{ fontSize: 24 }}>{o.flag}</span>
                    <span style={{ fontSize: 16, fontWeight: 800, color: navy }}>{o.province}</span>
                  </div>
                  <p style={{ fontSize: 14, color: textMid, marginBottom: 16, lineHeight: 1.5 }}>{o.address}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {o.markets.map(m => (
                      <span key={m} style={{
                        fontSize: 12, fontWeight: 600, color: navy,
                        background: bg, border: `1px solid ${border}`,
                        padding: "4px 10px", borderRadius: 100,
                      }}>{m}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* SOCIAL */}
          <div style={{ marginTop: 48, textAlign: "center" }}>
            <h2 style={{ fontSize: 13, fontWeight: 700, color: textMute, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 20 }}>
              {c.follow}
            </h2>
            <div style={{ display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap" }}>
              {Object.entries(meta.social).map(([name, url]) => (
                <a key={name} href={url} target="_blank" rel="noopener noreferrer" style={{
                  padding: "10px 22px", borderRadius: 100, fontSize: 13, fontWeight: 700,
                  background: "#fff", border: `1.5px solid ${border}`, color: navy,
                  textDecoration: "none", textTransform: "capitalize", transition: "all 0.15s",
                }}>
                  {name === "instagram" ? "📸" : name === "linkedin" ? "💼" : name === "tiktok" ? "🎵" : "📘"} {name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* FOOTER */}
      <SiteFooter />

      <style>{`
        @media (max-width: 768px) {
          .cp-channels { grid-template-columns: 1fr !important; margin-top: -20px !important; }
          .cp-offices { grid-template-columns: 1fr !important; }
          nav { display: none; }
        }
      `}</style>
    </>
  );
}
