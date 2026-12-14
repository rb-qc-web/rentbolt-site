import AgentsClient from "./AgentsClient";
import { agentsCopy } from "@/lib/i18n/agents";
import { alternatesFor } from "@/lib/i18n/seo";

// Agent network landing page (beta). Kept out of search engines and the
// sitemap until it leaves beta, so it can change freely while it is tested.
export function generateMetadata({ params }) {
  const a = agentsCopy(params.lang);
  return {
    title: { absolute: a.metaTitle },
    description: a.metaDesc,
    alternates: alternatesFor(params.lang, "/agents"),
    robots: { index: false, follow: false },
  };
}

export default function AgentsPage() {
  return <AgentsClient />;
}
