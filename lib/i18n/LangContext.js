"use client";

import { createContext, useContext } from "react";
import { getDict, localePath, DEFAULT_LOCALE } from "./index";

const LangContext = createContext(DEFAULT_LOCALE);

/** Set once in app/[lang]/layout.js; every client component below reads it. */
export function LangProvider({ lang, children }) {
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}

/** The dictionary for the current language: `const t = useT(); t.nav.contact` */
export function useT() {
  return getDict(useContext(LangContext));
}

/** Prefixes an internal path for the current language: `const lp = useLocalePath(); lp("/search")` */
export function useLocalePath() {
  const lang = useContext(LangContext);
  return (path) => localePath(lang, path);
}
