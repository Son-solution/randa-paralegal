import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import SiteShell from "@/components/layout/SiteShell";
import HomeContent from "@/components/home/HomeContent";
import JsonLd from "@/components/seo/JsonLd";
import { cities, findCity } from "@/config/cities";
import { cityText } from "@/content/cities";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: Locale; stadt: string }> };

// Only the cities in src/config/cities.ts exist; every other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return cities.map((c) => ({ stadt: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, stadt } = await params;
  const city = findCity(stadt);
  if (!city) return {};
  const t = await getTranslations({ locale, namespace: "Meta" });
  const ct = cityText(city, locale);
  return pageMetadata({
    locale,
    href: { pathname: "/[stadt]", params: { stadt } },
    title: t("city.title", { city: ct.name }),
    description: ct.description ?? t("city.description", { city: ct.name }),
    ogDescription: true,
  });
}

export default async function CityPage({ params }: Props) {
  const { locale, stadt } = await params;
  setRequestLocale(locale);
  const city = findCity(stadt);
  if (!city) notFound();
  return (
    <SiteShell page="city" href={{ pathname: "/[stadt]", params: { stadt } }}>
      <JsonLd page="city" city={city} />
      <HomeContent city={city} />
    </SiteShell>
  );
}
