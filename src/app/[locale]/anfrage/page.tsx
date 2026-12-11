import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import SiteShell from "@/components/layout/SiteShell";
import IntakeForm from "@/components/intake/IntakeForm";
import { routes } from "@/config/navigation";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Meta" });
  return pageMetadata({ locale, href: routes.intake, title: t("intake.title"), description: t("intake.description") });
}

export default async function AnfragePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <SiteShell page="intake" showCallButton={false} href={routes.intake}>
      <IntakeForm />
    </SiteShell>
  );
}
