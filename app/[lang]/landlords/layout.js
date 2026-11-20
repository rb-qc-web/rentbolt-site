import { getDict } from "@/lib/i18n";
import { alternatesFor } from "@/lib/i18n/seo";

// The page itself is a client component and so cannot export metadata; this
// layout exists only to give it a title, description and language alternates.
// Until now the page had none of its own and showed the site-wide default.
export function generateMetadata({ params }) {
  const t = getDict(params.lang);
  return {
    title: { absolute: t.partners.metaTitle },
    description: t.partners.metaDesc,
    alternates: alternatesFor(params.lang, "/landlords"),
  };
}

export default function LandlordsLayout({ children }) {
  return children;
}
