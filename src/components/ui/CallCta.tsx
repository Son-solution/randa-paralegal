import { useTranslations } from "next-intl";
import { routes } from "@/config/navigation";
import { phoneHref } from "@/config/site";
import { Link } from "@/i18n/navigation";

type Props = { className?: string; describedBy?: string };

/** "Jetzt anrufen" button used in the closing call-to-action sections. */
export default function CallCta({ className = "btn btn-line", describedBy }: Props) {
  const t = useTranslations("Common");
  const href = phoneHref();
  if (href) {
    return (
      <a className={className} href={href} aria-describedby={describedBy}>
        {t("callNow")}
      </a>
    );
  }
  return (
    <Link className={className} href={routes.intake} aria-describedby={describedBy}>
      {t("callNow")}
    </Link>
  );
}
