import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import SiteShell from "@/components/layout/SiteShell";
import LuxuryOrnaments from "@/components/ui/LuxuryOrnaments";
import { Crumb } from "@/components/ui/PageParts";
import { routes } from "@/config/navigation";
import { terms } from "@/content/legal/terms";
import { legalView } from "@/content/legal/view";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: Locale }> };

// Texts: src/content/legal/terms.tsx (verbatim from the client briefing + translations awaiting approval).
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Meta" });
  return pageMetadata({ locale, href: routes.legal, title: t("legal.title"), description: t("legal.description") });
}

export default async function LegalPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const tc = await getTranslations("Common");
  const { content, notice, contentLang } = legalView(locale, terms, routes.legal);
  const langAttrs = contentLang ? { lang: contentLang, dir: "ltr" as const } : {};
  return (
    <SiteShell page="legal" href={routes.legal}>
      <main>
        <section className="lux-host" aria-labelledby="page-title" style={{ padding: "clamp(36px, 5vw, 56px) 0 clamp(80px, 10vw, 130px)" }}>
          <LuxuryOrnaments />
          <div className="wrap" style={{ maxWidth: "980px" }}>
            <Crumb current={content.title} marginBottom="clamp(36px, 5vw, 64px)" />
            <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
              <div className="in eyebrow" style={{ "--d": ".05s", color: "#8A6508", display: "flex", alignItems: "center", gap: "14px" } as CSSProperties}><span className="hair" aria-hidden="true" style={{ "--d": ".15s", display: "inline-block", width: "40px", height: "1px", background: "#D4A017" } as CSSProperties}></span>{content.eyebrow}</div>
              <h1 id="page-title" className="in serif" style={{ "--d": ".15s", margin: "0", fontSize: "clamp(44px, 5.6vw, 76px)", lineHeight: "1.02", fontWeight: "500", color: "#163A5F" } as CSSProperties} {...langAttrs}>{content.title}</h1>
              {notice}
              <p className="in" style={{ "--d": ".3s", margin: "0", fontSize: "17px", fontWeight: "300", color: "#2B3644", maxWidth: "36em" } as CSSProperties} {...langAttrs}>{content.intro} <span style={{ color: "#8A6508" }}>{content.pending}</span></p>
            </div>
            <div style={{ marginTop: "clamp(40px, 6vw, 64px)", borderTop: "1px solid #D9CFBB" }} {...langAttrs}>
              {content.sections.map((s) => (
                <section key={s.num} id={s.id} className="rv" aria-labelledby={`agb-${s.num}`} style={{ display: "grid", gridTemplateColumns: "56px minmax(0, 1fr)", gap: "8px 20px", padding: "32px 0", borderBottom: "1px solid #D9CFBB", scrollMarginTop: "120px" }}>
                  <span className="serif" aria-hidden="true" style={{ fontSize: "24px", fontStyle: "italic", color: "#8A6508", lineHeight: "1.3" }}>{s.num}</span>
                  <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                    <h2 id={`agb-${s.num}`} className="serif" style={{ margin: "0", fontSize: "clamp(26px, 2.6vw, 32px)", fontWeight: "600", lineHeight: "1.2", color: "#163A5F" }}>{s.title}</h2>
                    {s.text ? <p style={{ margin: "0", fontSize: "16px", color: "#2B3644", maxWidth: "40em" }}>{s.text}</p> : null}
                    {s.items ? (
                      <ul style={{ margin: "0", paddingInlineStart: "20px", fontSize: "16px", color: "#2B3644", maxWidth: "40em", display: "flex", flexDirection: "column", gap: "8px" }}>
                        {s.items.map((item, i) => <li key={i}>{item}</li>)}
                      </ul>
                    ) : null}
                  </div>
                </section>
              ))}
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "14px", marginTop: "clamp(40px, 5vw, 56px)" }}>
              <Link className="btn btn-navy" href={routes.contact}>{tc("contact")} <span className="arr" aria-hidden="true">→</span></Link>
              <Link className="btn btn-line" href={routes.home}>{tc("toHome")}</Link>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
