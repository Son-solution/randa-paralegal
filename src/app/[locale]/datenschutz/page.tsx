import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import LegalDocument from "@/components/legal/LegalDocument";
import { datenschutz } from "@/content/legal/datenschutz";
import { legalView } from "@/content/legal/view";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: Locale }> };

// Texts: src/content/legal/datenschutz.tsx (German original + translations awaiting approval).
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Meta" });
  return pageMetadata({ locale, href: "/datenschutz", title: t("datenschutz.title"), description: t("datenschutz.description") });
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const { content, notice, contentLang } = legalView(locale, datenschutz, "/datenschutz");
  return <LegalDocument {...content} notice={notice} contentLang={contentLang} href="/datenschutz" />;
}
