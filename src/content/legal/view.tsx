import { LegalNotice } from "@/components/legal/LegalDocument";
import { site } from "@/config/site";
import type { Locale } from "@/i18n/routing";

type LegalHref = "/impressum" | "/datenschutz" | "/cookie-richtlinie" | "/rechtliche-hinweise";

/**
 * Which text a legal page shows:
 * - German pages: the German original.
 * - English/Arabic, translation approved (site.legalTranslationsApproved): the translation with the
 *   note that only the German version is binding.
 * - English/Arabic, not yet approved: the German original (marked lang="de-CH") with a note that the
 *   page is available in German only. These pages are noindex and not in the sitemap (src/lib/seo.ts).
 */
export function legalView<T>(locale: Locale, content: Record<Locale, () => T>, href: LegalHref) {
  if (locale === "de") return { content: content.de(), notice: undefined, contentLang: undefined };
  const approved = site.legalTranslationsApproved as boolean;
  return {
    content: approved ? content[locale]() : content.de(),
    notice: <LegalNotice approved={approved} germanHref={href} />,
    contentLang: approved ? undefined : "de-CH",
  };
}
