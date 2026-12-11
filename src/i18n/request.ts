import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { routing, type Locale } from "./routing";

/** Message files per language (messages/<locale>/<file>.json); every file holds one or more namespaces. */
const FILES = ["common", "home", "about", "admin", "youth", "interp", "contact"] as const;

export async function loadMessages(locale: Locale) {
  const parts = await Promise.all(FILES.map((f) => import(`../../messages/${locale}/${f}.json`).then((m) => m.default)));
  return Object.assign({}, ...parts) as Record<string, unknown>;
}

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;
  return {
    locale,
    messages: await loadMessages(locale),
    // A missing or malformed message must not slip through silently: during the production build
    // (all pages are prerendered there) it fails the build; at runtime it is only logged.
    onError(error) {
      if (process.env.NEXT_PHASE === "phase-production-build") throw error;
      console.error(error);
    },
  };
});
