"use client";

import { useFavourites } from "@/lib/useFavourites";
import { useT } from "@/lib/i18n/LangContext";

export default function FavouriteButton({ id, className = "" }) {
  const { isFavourite, toggle, ready } = useFavourites();
  const on = ready && isFavourite(id);
  const t = useT();

  return (
    <button
      type="button"
      className={`rb-fav${on ? " on" : ""} ${className}`}
      aria-label={on ? t.common.unsave : t.common.save}
      aria-pressed={on}
      onClick={(e) => {
        // Cards are links; don't navigate when the heart is clicked.
        e.preventDefault();
        e.stopPropagation();
        toggle(id);
      }}
    >
      <svg viewBox="0 0 24 24" width="18" height="18" fill={on ? "currentColor" : "none"}
           stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21.2l7.7-7.7 1.1-1.1a5.5 5.5 0 0 0 0-7.8z" />
      </svg>
    </button>
  );
}
