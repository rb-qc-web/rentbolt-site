import { SiteHeader, SiteFooter } from "@/app/components/SiteChrome";
import "./legal.css";

// Shared layout for the privacy policy and terms pages.
export default function LegalPage({ doc }) {
  return (
    <>
      <SiteHeader />
      <main className="lg-page">
        <article className="lg-doc">
          <h1>{doc.title}</h1>
          <p className="lg-eff">{doc.effective}</p>
          {doc.note && <p className="lg-note">{doc.note}</p>}
          <p className="lg-intro">{doc.intro}</p>
          {doc.sections.map(s => (
            <section key={s.h}>
              <h2>{s.h}</h2>
              {(s.p || []).map((t, i) => <p key={i}>{t}</p>)}
              {s.list && <ul>{s.list.map((t, i) => <li key={i}>{t}</li>)}</ul>}
              {(s.after || []).map((t, i) => <p key={`a${i}`}>{t}</p>)}
            </section>
          ))}
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
