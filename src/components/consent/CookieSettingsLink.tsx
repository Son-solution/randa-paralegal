"use client";

import { useTranslations } from "next-intl";
import { OPEN_EVENT } from "@/lib/consent";

/** Footer link that shows the cookie banner again, so visitors can change their choice. */
export default function CookieSettingsLink() {
  const t = useTranslations("Footer");
  return (
    <button
      className="flink"
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
      style={{ background: "none", border: 0, padding: 0, font: "inherit", color: "inherit", textAlign: "start", cursor: "pointer" }}
    >
      {t("cookieSettings")}
    </button>
  );
}
