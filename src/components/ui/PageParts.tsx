import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import CallCta from "./CallCta";
import WhatsAppCta from "./WhatsAppCta";
import { site } from "@/config/site";

/** Shared building blocks of the inner pages (same markup as before, texts from the messages). */

/** Gold hairline in front of section eyebrows. */
export const Hair = () => <span aria-hidden="true" style={{ display: "inline-block", width: "40px", height: "1px", background: "#D4A017" }}></span>;

/** Italic gold accent inside headings (rich text tag <em>). */
export const goldEm = (chunks: ReactNode) => <span style={{ fontStyle: "italic", color: "#8A6508" }}>{chunks}</span>;
/** Italic dark accent inside page titles (rich text tag <em>). */
export const inkEm = (chunks: ReactNode) => <span style={{ fontStyle: "italic", color: "#0E1A28" }}>{chunks}</span>;

export const Tick = () => (
  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8A6508" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ marginTop: "4px" }}>
    <path d="M4 12.5l5 5L20 6.5"></path>
  </svg>
);

/** Breadcrumb: Startseite / [Leistungen /] current page. */
export function Crumb({ current, services = false, color = "#163A5F", marginBottom }: { current: string; services?: boolean; color?: string; marginBottom: string }) {
  const t = useTranslations("Common");
  return (
    <nav aria-label={t("breadcrumb")} style={{ marginBottom }}>
      <ol className="crumb">
        <li>
          <Link href="/">{t("home")}</Link>
        </li>
        <li aria-hidden="true">/</li>
        {services ? (
          <>
            <li>
              <Link href={{ pathname: "/", hash: "leistungen" }}>{t("services")}</Link>
            </li>
            <li aria-hidden="true">/</li>
          </>
        ) : null}
        <li aria-current="page" style={{ color }}>{current}</li>
      </ol>
    </nav>
  );
}

type Faq = { q: string; a: string };

/** FAQ accordion of the service pages; the first entry is open. */
export function FaqList({ items, padding = "24px 0" }: { items: Faq[]; padding?: string }) {
  return (
    <>
      {items.map((f, i) => (
        <details key={i} style={{ borderBottom: "1px solid #D9CFBB" }} open={i === 0 ? true : undefined}>
          <summary style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "24px", padding, minHeight: "44px" }}>
            <span className="q serif" style={{ fontSize: "24px", lineHeight: "1.25", fontWeight: "600", color: "#163A5F", transition: "color .3s" }}>{f.q}</span>
            <span className="pm" aria-hidden="true" style={{ fontSize: "26px", color: "#8A6508", lineHeight: "1", fontWeight: "300" }}>+</span>
          </summary>
          <div className="ans" style={{ paddingBlock: "0 26px", paddingInline: "0 48px", fontSize: "15.5px", color: "#2B3644" }}>{f.a}</div>
        </details>
      ))}
    </>
  );
}

type ServiceKey = "admin" | "youth" | "interp";
const SERVICE = {
  admin: { num: "I.", href: "/administrative-unterstuetzung" },
  youth: { num: "II.", href: "/jugendcoaching" },
  interp: { num: "III.", href: "/dolmetschen" },
} as const;

/** Card linking to another service ("Weitere Leistungen"). */
export function ServiceCard({ k, text }: { k: ServiceKey; text: string }) {
  const t = useTranslations("Common");
  return (
    <Link className="svc rv" href={SERVICE[k].href}>
      <span className="serif" aria-hidden="true" style={{ fontSize: "22px", fontStyle: "italic", color: "#8A6508" }}>{SERVICE[k].num}</span>
      <span className="serif" style={{ fontSize: "30px", fontWeight: "600", lineHeight: "1.12" }}>{t("serviceTitles." + k)}</span>
      <span style={{ fontSize: "15px", color: "#2B3644" }}>{text}</span>
      <span className="tl">{t("learnMoreArrow")}</span>
    </Link>
  );
}

/** Buttons + optional demo notice of the closing call-to-action section. */
export function CtaButtons() {
  const t = useTranslations("Common");
  return (
    <>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "14px", marginTop: "10px" }}>
        <Link className="btn btn-navy" href="/anfrage" aria-describedby="cta-proto">{t("startRequest")} <span className="arr" aria-hidden="true">→</span></Link>
        <CallCta className="btn btn-line" describedBy="cta-proto" />
        <WhatsAppCta className="btn btn-line" describedBy="cta-proto" />
      </div>
      {site.showDemoNotices ? (
        <p id="cta-proto" style={{ margin: "0", fontSize: "12px", color: "#4A5563" }}>{t("demoNotice")}</p>
      ) : null}
    </>
  );
}
