import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { site } from "@/config/site";
import { getPathname } from "@/i18n/navigation";
import { hrefLang, ogLocale, routing, type Locale } from "@/i18n/routing";

export type Href = Parameters<typeof getPathname>[0]["href"];

/** Public path of a page in one language, e.g. "/ueber-mich", "/en/about", "/ar/kloten". */
export function localePath(locale: Locale, href: Href): string {
  return getPathname({ locale, href });
}

/**
 * Open Graph defaults shared by every page.
 *
 * Next.js does not merge `openGraph` from the layout into a page: a page that sets
 * its own `openGraph` (for url/title/description) replaces it completely. Every
 * page therefore spreads these defaults, so the share image, site name and locale
 * are never lost.
 */
export async function baseOpenGraph(locale: Locale) {
  const t = await getTranslations({ locale, namespace: "Meta" });
  return {
    type: "website",
    locale: ogLocale[locale],
    siteName: site.name,
    images: [{ url: "/images/og-image.jpg", width: 1200, height: 630, alt: t("ogAlt") }],
  } satisfies NonNullable<Metadata["openGraph"]>;
}

/** Legal pages whose translations must be approved by the owner before they are published. */
export const LEGAL_HREFS = ["/rechtliche-hinweise", "/impressum", "/datenschutz", "/cookie-richtlinie"] as const;

/** Languages in which a page is published (and indexed). */
export function publishedLocales(href: Href): Locale[] {
  const pathname = typeof href === "string" ? href : href.pathname;
  if (!site.legalTranslationsApproved && (LEGAL_HREFS as readonly string[]).includes(pathname)) return ["de"];
  return [...routing.locales];
}

/**
 * Canonical + reciprocal hreflang links. The canonical always points to the page itself;
 * hreflang lists every published language plus x-default (German).
 */
export function alternatesFor(locale: Locale, href: Href): NonNullable<Metadata["alternates"]> {
  const published = publishedLocales(href);
  // A language that is not published yet points its canonical to the German original.
  const canonical = localePath(published.includes(locale) ? locale : routing.defaultLocale, href);
  if (published.length < 2) return { canonical };
  const languages: Record<string, string> = {};
  published.forEach((l) => (languages[hrefLang[l]] = localePath(l, href)));
  languages["x-default"] = localePath(routing.defaultLocale, href);
  return { canonical, languages };
}

type PageMetaInput = {
  locale: Locale;
  href: Href;
  description: string;
  /** Page title (uses the title template). Omitted on the home page. */
  title?: string;
  ogTitle?: boolean;
  ogDescription?: boolean;
};

/** Metadata of a content page: title, description, canonical, hreflang and Open Graph. */
export async function pageMetadata({ locale, href, description, title, ogTitle = true, ogDescription = false }: PageMetaInput): Promise<Metadata> {
  const alternates = alternatesFor(locale, href);
  const url = alternates.canonical as string;
  const meta: Metadata = {
    ...(title ? { title } : {}),
    description,
    alternates,
    openGraph: {
      ...(await baseOpenGraph(locale)),
      url,
      ...(ogDescription ? { description } : {}),
      ...(title && ogTitle ? { title } : {}),
    },
  };
  // Translations awaiting approval are reachable but never indexed.
  if (!publishedLocales(href).includes(locale)) meta.robots = { index: false, follow: true };
  return meta;
}
