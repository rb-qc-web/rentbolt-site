import LegalPage from "../LegalPage";
import { legalDoc } from "@/lib/legal";
import { alternatesFor } from "@/lib/i18n/seo";

export function generateMetadata({ params }) {
  const doc = legalDoc("terms", params.lang);
  return {
    title: { absolute: `${doc.title} | RentBolt` },
    description: doc.metaDesc,
    alternates: alternatesFor(params.lang, "/terms"),
  };
}

export default function Page({ params }) {
  return <LegalPage doc={legalDoc("terms", params.lang)} />;
}
