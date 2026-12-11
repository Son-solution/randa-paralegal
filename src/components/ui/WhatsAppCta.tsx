import { useTranslations } from "next-intl";
import { whatsappHref } from "@/config/site";

type Props = { className?: string; describedBy?: string };

/** "Per WhatsApp schreiben" button used in the closing call-to-action sections; hidden without a number. */
export default function WhatsAppCta({ className = "btn btn-line", describedBy }: Props) {
  const t = useTranslations("Common");
  const href = whatsappHref();
  if (!href) return null;
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer" aria-describedby={describedBy}>
      {t("whatsappWrite")}
    </a>
  );
}
