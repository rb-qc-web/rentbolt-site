import FindAPlaceClient from "./FindAPlaceClient";
import { getDict } from "@/lib/i18n";
import { alternatesFor } from "@/lib/i18n/seo";

export function generateMetadata({ params }) {
  const t = getDict(params.lang);
  return {
    title: { absolute: t.fap.metaTitle },
    description: t.fap.metaDesc,
    alternates: alternatesFor(params.lang, "/find-a-place"),
  };
}

export default function FindAPlacePage() {
  return <FindAPlaceClient />;
}
