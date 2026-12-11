import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

/**
 * Maps URLs to languages (see src/i18n/routing.ts). German URLs without a prefix are
 * rewritten internally to the German pages, /en and /ar to the English and Arabic ones.
 * No detection, no cookie, no hreflang headers.
 */
export default createMiddleware(routing);

export const config = {
  // Everything except the API, Next.js internals and files (robots.txt, sitemap.xml, images …).
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
