import { cities, citiesInRegion, regions, type City } from "@/config/cities";
import type { Locale } from "@/i18n/routing";
import type { CityText, CityTexts } from "./types";
import { ar1 } from "./ar-1";
import { ar2 } from "./ar-2";
import { ar3 } from "./ar-3";
import { ar4 } from "./ar-4";
import { en1 } from "./en-1";
import { en2 } from "./en-2";
import { en3 } from "./en-3";
import { en4 } from "./en-4";

/**
 * Language-dependent city texts. German comes straight from src/config/cities.ts (the source);
 * English and Arabic are hand translations keyed by slug. Facts (slug, canton, region) are
 * never duplicated – they stay in src/config/cities.ts.
 */
const translations: Record<Exclude<Locale, "de">, CityTexts> = {
  en: { ...en1, ...en2, ...en3, ...en4 },
  ar: { ...ar1, ...ar2, ...ar3, ...ar4 },
};

export function cityText(city: City, locale: Locale): CityText {
  if (locale === "de") return { name: city.name, area: city.area, intro: city.intro, local: city.local, faq: city.faq, description: city.description };
  const text = translations[locale][city.slug];
  // Every city must be translated: a missing entry fails the build instead of showing German text.
  if (!text) throw new Error(`Missing ${locale} text for city "${city.slug}" (src/content/cities)`);
  return text;
}

/** Slugs without a translation in `locale` (used by the QA checks). */
export function missingCityTexts(locale: Exclude<Locale, "de">): string[] {
  return cities.filter((c) => !translations[locale][c.slug]).map((c) => c.slug);
}

export type CityLink = { slug: string; name: string };
export type RegionGroup = { key: string; cities: CityLink[] };

/** City lists per region with names in `locale`, sorted alphabetically in that language. */
export function regionGroups(locale: Locale): RegionGroup[] {
  return regions.map((r) => ({
    key: r.key,
    cities: citiesInRegion(r)
      .map((c) => ({ slug: c.slug, name: cityText(c, locale).name }))
      .sort((a, b) => a.name.localeCompare(b.name, locale)),
  }));
}
