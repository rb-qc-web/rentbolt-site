import "../globals.css";
import { notFound } from "next/navigation";
import { Analytics } from "@vercel/analytics/next";
import { meta } from "@/lib/brand";
import { OrganizationLd } from "@/app/components/StructuredData";
import { LangProvider } from "@/lib/i18n/LangContext";
import { getDict, isLocale, LOCALES, LOCALE_TAGS, LOCALE_OG } from "@/lib/i18n";
import { alternatesFor } from "@/lib/i18n/seo";

// The root layout for every public page, in every language. The admin has its
// own (app/admin/layout.js) and is never translated.

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export function generateMetadata({ params }) {
  const lang = isLocale(params.lang) ? params.lang : "en";
  const t = getDict(lang);
  return {
    title: {
      default: `${meta.siteName} — ${t.meta.tagline}`,
      template: `%s | ${meta.siteName}`,
    },
    description: t.meta.description,
    metadataBase: new URL(meta.url),
    openGraph: {
      title: `${meta.siteName} — ${t.meta.tagline}`,
      description: t.meta.description,
      siteName: meta.siteName,
      locale: LOCALE_OG[lang],
      type: "website",
    },
    twitter: { card: "summary_large_image" },
    robots: { index: true, follow: true },
    alternates: alternatesFor(lang, "/"),
  };
}

export default function RootLayout({ children, params }) {
  // Anything that is not a language we serve (a mistyped URL lands here as
  // /[lang]) is a 404, not an English page at a nonsense address.
  if (!isLocale(params.lang)) notFound();
  const lang = params.lang;

  return (
    <html lang={LOCALE_TAGS[lang]}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css"
        />
        <link rel="stylesheet" href="https://unpkg.com/leaflet.markercluster@1.5.3/dist/MarkerCluster.css" />
        <link rel="stylesheet" href="https://unpkg.com/leaflet.markercluster@1.5.3/dist/MarkerCluster.Default.css" />
      </head>
      <body className="antialiased">
        <LangProvider lang={lang}>{children}</LangProvider>
        {/* Cookieless and does not identify individuals, so no consent banner
            is required — which matters with Quebec's Law 25 and the bulk of
            the inventory being Montreal. */}
        <OrganizationLd />
        <Analytics />
      </body>
    </html>
  );
}
