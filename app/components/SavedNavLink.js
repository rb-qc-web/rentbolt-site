"use client";

import { useFavourites } from "@/lib/useFavourites";
import { useT, useLocalePath } from "@/lib/i18n/LangContext";

// Nav link that only appears once something is saved — an empty "Saved (0)"
// is noise for the majority of visitors who never favourite anything.
export default function SavedNavLink({ onClick }) {
  const { count, ready } = useFavourites();
  const t = useT();
  const lp = useLocalePath();
  if (!ready || count === 0) return null;
  return (
    <a href={lp("/saved")} className="rb-nav-saved" onClick={onClick}>
      {t.nav.saved} <span className="count">{count}</span>
    </a>
  );
}
