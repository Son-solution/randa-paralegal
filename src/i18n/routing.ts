import { defineRouting } from "next-intl/routing";

/**
 * Languages and URLs.
 *
 * - German is the default language and keeps every existing URL without a prefix
 *   (/, /ueber-mich, /kloten …).
 * - English lives under /en, Arabic under /ar, with translated slugs for the core pages.
 *   City slugs are the same in every language (/en/kloten, /ar/kloten).
 * - No automatic language detection and no language cookie: the URL alone decides the
 *   language, so German visitors and search engines are never redirected, and the
 *   cookie policy ("no other cookies") stays true.
 * - hreflang links are generated per page in the metadata (src/lib/seo.ts), not by the
 *   middleware, so they only point to pages that really exist.
 */
export const routing = defineRouting({
  locales: ["de", "en", "ar"],
  defaultLocale: "de",
  localePrefix: "as-needed",
  localeDetection: false,
  localeCookie: false,
  alternateLinks: false,
  pathnames: {
    "/": "/",
    "/ueber-mich": { de: "/ueber-mich", en: "/about", ar: "/من-أنا" },
    "/administrative-unterstuetzung": { de: "/administrative-unterstuetzung", en: "/administrative-support", ar: "/الدعم-الإداري" },
    "/jugendcoaching": { de: "/jugendcoaching", en: "/youth-coaching", ar: "/إرشاد-الشباب" },
    "/dolmetschen": { de: "/dolmetschen", en: "/interpreting", ar: "/الترجمة-الشفهية" },
    "/anfrage": { de: "/anfrage", en: "/request", ar: "/طلب-موعد" },
    "/kontakt": { de: "/kontakt", en: "/contact", ar: "/تواصل" },
    "/rechtliche-hinweise": { de: "/rechtliche-hinweise", en: "/terms", ar: "/الشروط-والأحكام" },
    "/impressum": { de: "/impressum", en: "/imprint", ar: "/بيانات-الناشر" },
    "/datenschutz": { de: "/datenschutz", en: "/privacy-policy", ar: "/سياسة-الخصوصية" },
    "/cookie-richtlinie": { de: "/cookie-richtlinie", en: "/cookie-policy", ar: "/سياسة-ملفات-تعريف-الارتباط" },
    "/[stadt]": "/[stadt]",
  },
});

export type Locale = (typeof routing.locales)[number];
export type AppPathname = keyof typeof routing.pathnames;

/** Value of <html lang>; German keeps the Swiss variant used before. */
export const htmlLang: Record<Locale, string> = { de: "de-CH", en: "en", ar: "ar" };
/** hreflang codes used in <link rel="alternate"> and the sitemap. */
export const hrefLang: Record<Locale, string> = { de: "de-CH", en: "en", ar: "ar" };
/** Open Graph locale codes. */
export const ogLocale: Record<Locale, string> = { de: "de_CH", en: "en_GB", ar: "ar_AR" };

export const isRtl = (locale: string) => locale === "ar";
