import { useTranslations } from "next-intl";
import { phoneHref, site } from "@/config/site";

type Props = { kind: "phone" | "email"; color?: string };

/** Shows a configured contact value, or "[folgt]" while it is not confirmed yet. */
export default function ContactValue({ kind, color = "#8A6508" }: Props) {
  const t = useTranslations("Common");
  const value = site.contact[kind];
  if (!value) return <span style={{ color }}>{t("pending")}</span>;
  const href = kind === "phone" ? phoneHref() ?? undefined : `mailto:${value}`;
  return (
    // Phone numbers and e-mail addresses always read left to right, also on Arabic pages.
    <a href={href} style={{ color }} dir="ltr">
      {value}
    </a>
  );
}
