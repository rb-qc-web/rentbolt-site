import { NextResponse } from "next/server";

// Kept in step with lib/i18n/config.js by hand: middleware runs at the edge
// and should stay tiny.
const PREFIXED = ["fr", "es"];
const DEFAULT = "en";

// English keeps its bare addresses. Internally every public page lives under
// app/[lang]/, so a request for /search is REWRITTEN (not redirected) to
// /en/search: the visitor and Google keep seeing /search.
export function middleware(request) {
  const { pathname } = request.nextUrl;
  const first = pathname.split("/")[1];

  // /fr/... and /es/... are real routes already.
  if (PREFIXED.includes(first)) return NextResponse.next();

  // /en/... must not exist as a second address for the same English page, or
  // Google sees duplicate content. Send it to the bare address.
  if (first === DEFAULT) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.replace(/^\/en(?=\/|$)/, "") || "/";
    return NextResponse.redirect(url, 308);
  }

  const url = request.nextUrl.clone();
  url.pathname = `/${DEFAULT}${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Everything except: the API, the admin, Next's own files, and anything with
  // a file extension (images, sitemap.xml, robots.txt, icons).
  matcher: ["/((?!api|admin|_next|apple-icon|icon|.*\\..*).*)"],
};
