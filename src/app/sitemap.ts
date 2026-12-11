import type { MetadataRoute } from "next";
import { cities } from "@/config/cities";
import { routes } from "@/config/navigation";
import { site } from "@/config/site";
import { hrefLang, routing } from "@/i18n/routing";
import { localePath, publishedLocales, type Href } from "@/lib/seo";

/**
 * One entry per published page and language, each with reciprocal hreflang alternates
 * (German, English, Arabic, x-default). Legal pages appear only in German until their
 * translations are approved (site.legalTranslationsApproved).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  // getPathname() may already return percent-encoded paths (Arabic slugs): normalise, never encode twice.
  const abs = (path: string) => `${site.url}${path === "/" ? "" : encodeURI(decodeURI(path))}`;
  const hrefs: Href[] = [...Object.values(routes), ...cities.map((c) => ({ pathname: "/[stadt]" as const, params: { stadt: c.slug } }))];
  return hrefs.flatMap((href) => {
    const locales = publishedLocales(href);
    const languages: Record<string, string> = {};
    if (locales.length > 1) {
      locales.forEach((l) => (languages[hrefLang[l]] = abs(localePath(l, href))));
      languages["x-default"] = abs(localePath(routing.defaultLocale, href));
    }
    return locales.map((locale) => {
      const path = localePath(locale, href);
      return {
        url: abs(path),
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: href === "/" ? 1 : 0.8,
        ...(locales.length > 1 ? { alternates: { languages } } : {}),
      };
    });
  });
}
