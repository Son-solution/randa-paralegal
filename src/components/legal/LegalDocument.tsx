import type { CSSProperties, ReactNode } from "react";
import { useTranslations } from "next-intl";
import SiteShell from "@/components/layout/SiteShell";
import LuxuryOrnaments from "@/components/ui/LuxuryOrnaments";
import { Crumb } from "@/components/ui/PageParts";
import { routes } from "@/config/navigation";
import NextLink from "next/link";
import { getPathname, Link } from "@/i18n/navigation";

export type LegalSection = { title: string; body: ReactNode };

/** Language-dependent content of a legal page (see src/content/legal). */
export type LegalContent = {
  title: string;
  intro: ReactNode;
  sections: LegalSection[];
  /** Date shown at the end, e.g. "Oktober 2026". */
  updated: string;
};

type Props = LegalContent & {
  /** Translation notice (English/Arabic pages), shown above the text. */
  notice?: ReactNode;
  /** Set when the text is in another language than the page (German text on /en or /ar). */
  contentLang?: string;
  /** Internal route of the page, for the language switcher. */
  href: "/impressum" | "/datenschutz" | "/cookie-richtlinie";
};

export const pStyle = { margin: "0", fontSize: "16px", color: "#2B3644", maxWidth: "40em" } as const;
export const listStyle = { margin: "0", paddingInlineStart: "20px", fontSize: "16px", color: "#2B3644", maxWidth: "40em", display: "flex", flexDirection: "column", gap: "6px" } as const;

/** Shared layout of Impressum, Datenschutzerklärung and Cookie-Richtlinie (same look as "Rechtliche Hinweise"). */
export default function LegalDocument({ title, intro, sections, updated, notice, contentLang, href }: Props) {
  const t = useTranslations("Common");
  const langAttrs = contentLang ? { lang: contentLang, dir: "ltr" as const } : {};
  return (
    <SiteShell page="legal" href={href}>
      <main>
        <section className="lux-host" aria-labelledby="page-title" style={{ padding: "clamp(36px, 5vw, 56px) 0 clamp(80px, 10vw, 130px)" }}>
          <LuxuryOrnaments />
          <div className="wrap" style={{ maxWidth: "980px" }}>
            <Crumb current={title} marginBottom="clamp(36px, 5vw, 64px)" />
            <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
              <div className="in eyebrow" style={{ "--d": ".05s", color: "#8A6508", display: "flex", alignItems: "center", gap: "14px" } as CSSProperties}><span className="hair" aria-hidden="true" style={{ "--d": ".15s", display: "inline-block", width: "40px", height: "1px", background: "#D4A017" } as CSSProperties}></span>{t("legal")}</div>
              <h1 id="page-title" className="in serif" style={{ "--d": ".15s", margin: "0", fontSize: "clamp(44px, 5.6vw, 76px)", lineHeight: "1.02", fontWeight: "500", color: "#163A5F", overflowWrap: "anywhere" } as CSSProperties} {...langAttrs}>{title}</h1>
              {notice}
              <div className="in" style={{ "--d": ".3s", margin: "0", fontSize: "17px", fontWeight: "300", color: "#2B3644", maxWidth: "36em" } as CSSProperties} {...langAttrs}>{intro}</div>
            </div>
            <div style={{ marginTop: "clamp(40px, 6vw, 64px)", borderTop: "1px solid #D9CFBB" }} {...langAttrs}>
              {sections.map((s, i) => (
                <section key={s.title} className="rv" aria-labelledby={`legal-${i + 1}`} style={{ display: "grid", gridTemplateColumns: "56px minmax(0, 1fr)", gap: "8px 20px", padding: "32px 0", borderBottom: "1px solid #D9CFBB" }}>
                  <span className="serif" aria-hidden="true" style={{ fontSize: "24px", fontStyle: "italic", color: "#8A6508", lineHeight: "1.3" }}>{i + 1}.</span>
                  <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                    <h2 id={`legal-${i + 1}`} className="serif" style={{ margin: "0", fontSize: "clamp(26px, 2.6vw, 32px)", fontWeight: "600", lineHeight: "1.2", color: "#163A5F" }}>{s.title}</h2>
                    {s.body}
                  </div>
                </section>
              ))}
            </div>
            <p style={{ margin: "28px 0 0", fontSize: "14px", color: "#4A5563" }}>{t("updated", { date: updated })}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "14px", marginTop: "clamp(40px, 5vw, 56px)" }}>
              <Link className="btn btn-navy" href={routes.contact}>{t("contact")} <span className="arr" aria-hidden="true">→</span></Link>
              <Link className="btn btn-line" href={routes.home}>{t("toHome")}</Link>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}

/**
 * Notice on the English and Arabic legal pages: either "only the German version is binding"
 * (translation approved) or "available in German only" (translation awaiting approval).
 */
export function LegalNotice({ approved, germanHref }: { approved: boolean; germanHref: "/impressum" | "/datenschutz" | "/cookie-richtlinie" | "/rechtliche-hinweise" }) {
  const t = useTranslations("LegalNotice");
  return (
    <div className="in note note-navy" role="note" style={{ "--d": ".25s", maxWidth: "40em" } as CSSProperties}>
      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#163A5F" strokeWidth="1.6" strokeLinecap="round">
        <circle cx="12" cy="12" r="9"></circle>
        <path d="M12 8v5M12 16v.5"></path>
      </svg>
      <div>
        {approved ? t("authoritative") : t("germanOnly")}{" "}
        <NextLink href={getPathname({ locale: "de", href: germanHref })} lang="de-CH" hrefLang="de-CH" style={{ color: "#8A6508" }}>{t("germanLink")}</NextLink>
      </div>
    </div>
  );
}
