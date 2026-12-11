import { useLocale, useTranslations } from "next-intl";
import type { City } from "@/config/cities";
import { site } from "@/config/site";
import { cityText } from "@/content/cities";
import type { Locale } from "@/i18n/routing";
import { localePath } from "@/lib/seo";

/**
 * Structured data for search engines. Only confirmed facts are included:
 * phone, e-mail and address only once they are set in src/config/site.ts,
 * no opening hours or prices. Texts (slogan, place, languages, topics) follow the page language.
 */
export default function JsonLd({ page, city }: { page: "home" | "city"; city?: City }) {
  const locale = useLocale() as Locale;
  const t = useTranslations("Common");
  const path = city ? localePath(locale, { pathname: "/[stadt]", params: { stadt: city.slug } }) : localePath(locale, "/");
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    url: path === "/" ? site.url : `${site.url}${encodeURI(decodeURI(path))}`,
    image: `${site.url}/images/og-image.jpg`,
    logo: `${site.url}/logo/randa-logo.png`,
    slogan: t("slogan"),
    founder: { "@type": "Person", name: site.owner },
    areaServed: { "@type": "City", name: city ? cityText(city, locale).name : t("zurich") },
    availableLanguage: [t("languages.de"), t("languages.ar"), t("languages.arc")],
    knowsAbout: t.raw("knowsAbout") as string[],
  };
  if (site.contact.phone) data.telephone = site.contact.phone;
  if (site.contact.email) data.email = site.contact.email;
  if (site.contact.address) {
    // Expects ["Street 1", "8000 City"].
    const [street, cityLine = ""] = site.contact.address;
    const m = /^(\d{4})\s+(.+)$/.exec(cityLine.trim());
    data.address = {
      "@type": "PostalAddress",
      streetAddress: street,
      ...(m ? { postalCode: m[1], addressLocality: m[2] } : { addressLocality: cityLine }),
      addressCountry: "CH",
    };
  }
  return (
    <script
      type="application/ld+json"
      data-page={page}
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
