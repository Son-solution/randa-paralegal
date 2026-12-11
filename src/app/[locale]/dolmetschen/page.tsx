import type { Metadata } from "next";
import Image from "next/image";
import type { CSSProperties } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import SiteShell from "@/components/layout/SiteShell";
import LuxuryOrnaments from "@/components/ui/LuxuryOrnaments";
import ServiceIllustration from "@/components/ui/ServiceIllustration";
import { Crumb, CtaButtons, FaqList, goldEm, Hair, ServiceCard } from "@/components/ui/PageParts";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: Locale }> };
type Item = { t: string; d: string };

// Content ported 1:1 from the approved prototype (Dolmetschen).
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Meta" });
  return pageMetadata({ locale, href: "/dolmetschen", title: t("interp.title"), description: t("interp.description"), ogDescription: true });
}

export default async function InterpretingPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Interp");
  const tc = await getTranslations("Common");
  const audience = t.raw("audience.items") as Item[];
  const steps = t.raw("process.items") as Item[];
  const li = { display: "flex", gap: "14px", padding: "12px 0", borderBottom: "1px solid #E4DCCB" } as const;
  const pairStyle = { fontSize: "clamp(28px, 3.4vw, 44px)", color: "#163A5F", fontWeight: "500" } as const;
  return (
    <SiteShell page="interp" href="/dolmetschen">
      <main>
        <section className="lux-host" aria-labelledby="page-title" style={{ background: "#163A5F", color: "#FFFFFF", padding: "clamp(28px, 4vw, 44px) 0 clamp(80px, 10vw, 130px)", position: "relative", overflow: "hidden" }}>
          <LuxuryOrnaments tone="light" />
          <div aria-hidden="true" style={{ position: "absolute", left: "0", right: "0", bottom: "0", height: "1px", background: "linear-gradient(90deg, rgba(212,160,23,0), rgba(212,160,23,.7) 50%, rgba(212,160,23,0))" }}></div>
          <div className="wrap">
            <Crumb current={t("crumb")} services color="#FFFFFF" marginBottom="clamp(32px, 5vw, 56px)" />
            <div className="hero4">
              <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                <div className="in eyebrow" style={{ "--d": ".1s", color: "#D4A017", display: "flex", alignItems: "center", gap: "14px" } as CSSProperties}><span className="hair" aria-hidden="true" style={{ "--d": ".2s", display: "inline-block", width: "40px", height: "1px", background: "#D4A017" } as CSSProperties}></span>{t("eyebrow")}</div>
                <h1 id="page-title" className="serif" style={{ margin: "0", fontSize: "clamp(46px, 6vw, 84px)", lineHeight: "1.02", fontWeight: "500", color: "#FAF9F5" }}>
                  <span style={{ display: "block", overflow: "hidden", paddingBottom: ".05em" }}>
                    <span className="ln" style={{ "--d": ".25s", display: "block" } as CSSProperties}>{t("titleA")}</span>
                  </span>
                  {" "}
                  <span style={{ display: "block", overflow: "hidden", paddingBottom: ".08em" }}>
                    <span className="ln" style={{ "--d": ".4s", display: "block", fontStyle: "italic" } as CSSProperties}>{t("titleB")}</span>
                  </span>
                </h1>
                <p className="in serif" style={{ "--d": ".55s", margin: "0", fontSize: "clamp(22px, 2.2vw, 28px)", color: "#D4A017", fontStyle: "italic" } as CSSProperties}>{t("languages")}</p>
                <p className="in" style={{ "--d": ".65s", margin: "0", fontSize: "17px", fontWeight: "300", color: "#DCE3EB", maxWidth: "34em", textWrap: "pretty" } as CSSProperties}>{t("intro")}</p>
                <div className="in" style={{ "--d": ".8s", display: "flex", flexWrap: "wrap", gap: "14px", marginTop: "4px" } as CSSProperties}>
                  <Link className="btn btn-ivory" href="/anfrage">{t("heroCta")} <span className="arr" aria-hidden="true">→</span></Link>
                  <a className="btn btn-line-light" href="#formen">{t("ctaSecondary")}</a>
                </div>
              </div>
              <div style={{ position: "relative" }}>
                <div className="unveil" style={{ position: "relative", overflow: "hidden", aspectRatio: "4 / 3.6", background: "#0F2A45" }}>
                  <Image src="/images/dolmetschen.jpg" alt={t("imgAlt")} fill sizes="(max-width: 980px) 100vw, 50vw" style={{ objectFit: "cover", objectPosition: "55% 45%" }} priority />
                  {" "}
                  <span style={{ position: "absolute", left: "14px", bottom: "12px", fontSize: "10.5px", letterSpacing: ".14em", textTransform: "uppercase", color: "#FFFFFF", background: "rgba(14,26,40,.6)", padding: "3px 8px" }}>{tc("symbol")}</span>
                </div>
                <div className="dframe" aria-hidden="true" style={{ position: "absolute", top: "-18px", insetInlineEnd: "-18px", width: "42%", height: "46%", borderTop: "1px solid #D4A017", borderInlineEnd: "1px solid #D4A017", pointerEvents: "none" }}></div>
              </div>
            </div>
          </div>
        </section>
        <section aria-label={t("pairsLabel")} style={{ padding: "clamp(48px, 6vw, 72px) 0", borderBottom: "1px solid #E4DCCB" }}>
          <div className="wrap rv" style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "center", gap: "16px clamp(28px, 5vw, 72px)", textAlign: "center" }}>
            <span className="serif" style={pairStyle}>{t("pairA")} <span aria-label={t("pairAnd")} style={{ color: "#D4A017" }}>⇄</span> {t("pairB1")}</span>
            <span aria-hidden="true" style={{ width: "1px", height: "40px", background: "#D9CFBB" }}></span>
            <span className="serif" style={pairStyle}>{t("pairA")} <span aria-label={t("pairAnd")} style={{ color: "#D4A017" }}>⇄</span> {t("pairB2")}</span>
          </div>
        </section>
        <section id="formen" aria-labelledby="formen-title" style={{ padding: "clamp(80px, 10vw, 140px) 0" }}>
          <div className="wrap">
            <div className="rv" style={{ maxWidth: "760px", marginBottom: "clamp(40px, 5vw, 64px)" }}>
              <div className="eyebrow" style={{ color: "#8A6508", display: "flex", alignItems: "center", gap: "14px" }}><Hair />{t("forms.eyebrow")}</div>
              <h2 id="formen-title" className="serif" style={{ margin: "18px 0 0", fontSize: "clamp(38px, 4.4vw, 58px)", lineHeight: "1.08", fontWeight: "500", color: "#163A5F" }}>{t("forms.title")}</h2>
            </div>
            <div className="two">
              <div className="card rv" style={{ background: "#FFFFFF", border: "1px solid #ECE6D8", padding: "clamp(28px, 4vw, 48px)", display: "flex", flexDirection: "column", gap: "16px" }}>
                <svg aria-hidden="true" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#8A6508" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 6.5A2.5 2.5 0 0 1 5.5 4h7A2.5 2.5 0 0 1 15 6.5v4a2.5 2.5 0 0 1-2.5 2.5H8l-3 2.5V13h0a2 2 0 0 1-2-2z"></path>
                  <path d="M17 9h1.5A2.5 2.5 0 0 1 21 11.5v4a2 2 0 0 1-2 2v2.5l-3-2.5h-3.5a2.5 2.5 0 0 1-2.4-1.8"></path>
                </svg>
                <h3 className="serif" style={{ margin: "0", fontSize: "34px", fontWeight: "600", lineHeight: "1.1", color: "#163A5F" }}>{t("forms.aTitle")}</h3>
                <p style={{ margin: "0", fontSize: "15.5px", color: "#2B3644" }}>{t("forms.aText")}</p>
                <ul style={{ margin: "0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", fontSize: "15px", color: "#2B3644", borderTop: "1px solid #E4DCCB" }}>
                  {(t.raw("forms.aItems") as string[]).map((item) => (
                    <li key={item} style={li}><span aria-hidden="true" style={{ color: "#D4A017" }}>—</span>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="card rv" style={{ background: "#FFFFFF", border: "1px solid #ECE6D8", padding: "clamp(28px, 4vw, 48px)", display: "flex", flexDirection: "column", gap: "16px" }}>
                <svg aria-hidden="true" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#8A6508" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"></path>
                  <path d="M14 3v5h5M8.5 12.5h7M8.5 16h5"></path>
                </svg>
                <h3 className="serif" style={{ margin: "0", fontSize: "34px", fontWeight: "600", lineHeight: "1.1", color: "#163A5F" }}>{t("forms.bTitle")}</h3>
                <p style={{ margin: "0", fontSize: "15.5px", color: "#2B3644" }}>{t("forms.bText")}</p>
                <ul style={{ margin: "0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", fontSize: "15px", color: "#2B3644", borderTop: "1px solid #E4DCCB" }}>
                  {(t.raw("forms.bItems") as string[]).map((item) => (
                    <li key={item} style={li}><span aria-hidden="true" style={{ color: "#D4A017" }}>—</span>{item}</li>
                  ))}
                </ul>
                <p style={{ margin: "0", fontSize: "13.5px", color: "#4A5563" }}>{t("forms.certified")}</p>
              </div>
            </div>
          </div>
        </section>
        <section aria-labelledby="fuerwen-title" style={{ background: "#F3EEE4", padding: "clamp(80px, 10vw, 130px) 0" }}>
          <div className="wrap split" style={{ alignItems: "center" }}>
            <div className="rv">
              <div className="eyebrow" style={{ color: "#8A6508", display: "flex", alignItems: "center", gap: "14px" }}><Hair />{t("audience.eyebrow")}</div>
              <h2 id="fuerwen-title" className="serif" style={{ margin: "18px 0 0", fontSize: "clamp(38px, 4.4vw, 58px)", lineHeight: "1.08", fontWeight: "500", color: "#163A5F" }}>{t("audience.title")}</h2>
              <div style={{ position: "relative", overflow: "hidden", aspectRatio: "3 / 2", marginTop: "clamp(28px, 4vw, 40px)" }}>
                <Image src="/images/dolmetschen-arzt.jpg" alt={t("audience.imgAlt")} fill sizes="(max-width: 980px) 100vw, 42vw" style={{ objectFit: "cover" }} />
                <span style={{ position: "absolute", left: "12px", bottom: "10px", fontSize: "10px", letterSpacing: ".14em", textTransform: "uppercase", color: "#FFFFFF", background: "rgba(14,26,40,.55)", padding: "2px 7px" }}>{tc("symbol")}</span>
              </div>
            </div>
            <div className="rv" style={{ display: "flex", flexDirection: "column", borderTop: "1px solid #D9CFBB" }}>
              {audience.map((a) => (
                <div key={a.t} style={{ padding: "28px 0", borderBottom: "1px solid #D9CFBB" }}>
                  <h3 className="serif" style={{ margin: "0", fontSize: "28px", fontWeight: "600", color: "#163A5F" }}>{a.t}</h3>
                  <p style={{ margin: "8px 0 0", fontSize: "15.5px", color: "#2B3644" }}>{a.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section aria-labelledby="rolle-title" style={{ background: "#FFFFFF", padding: "clamp(80px, 10vw, 140px) 0" }}>
          <div className="wrap split">
            <div className="rv">
              <div className="eyebrow" style={{ color: "#8A6508", display: "flex", alignItems: "center", gap: "14px" }}><Hair />{t("role.eyebrow")}</div>
              <h2 id="rolle-title" className="serif" style={{ margin: "18px 0 0", fontSize: "clamp(38px, 4.4vw, 58px)", lineHeight: "1.08", fontWeight: "500", color: "#163A5F" }}>{t("role.title")}</h2>
            </div>
            <div className="rv" style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              <p className="serif" style={{ margin: "0", fontSize: "clamp(24px, 2.4vw, 32px)", lineHeight: "1.35", color: "#163A5F" }}>{t("role.lead")}</p>
              <div className="amb-card" style={{ border: "1px solid #E4DCCB", borderTop: "2px solid #163A5F", padding: "24px 26px", background: "#FAF9F5" }}>
                <div className="eyebrow" style={{ color: "#8A6508", fontSize: "11px" }}>{t("role.noteEyebrow")}</div>
                <p style={{ margin: "10px 0 0", fontSize: "15.5px", color: "#2B3644" }}>{t("role.note")}</p>
              </div>
            </div>
          </div>
        </section>
        <section aria-labelledby="ablauf-title" style={{ padding: "clamp(80px, 10vw, 140px) 0" }}>
          <div className="wrap">
            <div className="rv split" style={{ alignItems: "end", marginBottom: "clamp(44px, 5vw, 64px)" }}>
              <div>
                <div className="eyebrow" style={{ color: "#8A6508", display: "flex", alignItems: "center", gap: "14px" }}><Hair />{t("process.eyebrow")}</div>
                <h2 id="ablauf-title" className="serif" style={{ margin: "18px 0 0", fontSize: "clamp(38px, 4.4vw, 58px)", lineHeight: "1.08", fontWeight: "500", color: "#163A5F" }}>{t("process.title")}</h2>
              </div>
              <div className="amb-card" style={{ background: "#FFFFFF", border: "1px solid #ECE6D8", padding: "22px 24px" }}>
                <div className="eyebrow" style={{ color: "#8A6508", fontSize: "11px" }}>{t("process.boxEyebrow")}</div>
                <p style={{ margin: "8px 0 0", fontSize: "14.5px", color: "#2B3644" }}>{t("process.boxText")}</p>
              </div>
            </div>
            <ol style={{ margin: "0", padding: "0", listStyle: "none", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: "32px" }}>
              {steps.map((s, i) => (
                <li key={i} className="rv" style={{ display: "flex", flexDirection: "column", gap: "12px", paddingTop: "22px", borderTop: i === 0 ? "2px solid #163A5F" : "1px solid #D9CFBB" }}>
                  <span className="eyebrow" style={{ color: "#8A6508", fontSize: "11px" }}>{t("process.step", { n: i + 1 })}</span>
                  <h3 className="serif" style={{ margin: "0", fontSize: "26px", fontWeight: "600", color: "#163A5F" }}>{s.t}</h3>
                  <p style={{ margin: "0", fontSize: "15px", color: "#2B3644" }}>{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section aria-labelledby="faq-title" style={{ background: "#FFFFFF", padding: "clamp(80px, 10vw, 130px) 0", borderTop: "1px solid #ECE6D8" }}>
          <div className="wrap split">
            <div className="rv">
              <div className="eyebrow" style={{ color: "#8A6508", display: "flex", alignItems: "center", gap: "14px" }}><Hair />{tc("faq")}</div>
              <h2 id="faq-title" className="serif" style={{ margin: "18px 0 0", fontSize: "clamp(36px, 4.2vw, 54px)", lineHeight: "1.08", fontWeight: "500", color: "#163A5F" }}>{tc("goodToKnow")}</h2>
            </div>
            <div className="faq rv" style={{ borderTop: "1px solid #D9CFBB" }}>
              <FaqList items={t.raw("faq") as { q: string; a: string }[]} />
            </div>
          </div>
        </section>
        <section aria-labelledby="weitere-title" style={{ padding: "clamp(72px, 9vw, 120px) 0" }}>
          <div className="wrap">
            <h2 id="weitere-title" className="serif rv" style={{ margin: "0 0 clamp(32px, 4vw, 48px)", fontSize: "clamp(32px, 3.6vw, 46px)", lineHeight: "1.1", fontWeight: "500", color: "#163A5F" }}>{tc("moreServices")}</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(320px, 100%), 1fr))", gap: "clamp(20px, 3vw, 32px)" }}>
              <ServiceCard k="admin" text={t("more.admin")} />
              <ServiceCard k="youth" text={t("more.youth")} />
            </div>
          </div>
        </section>
        <section className="lux-host" id="anfrage" aria-labelledby="cta-title" style={{ background: "#F3EEE4", padding: "clamp(88px, 11vw, 150px) 0", position: "relative", overflow: "hidden", borderTop: "1px solid #E4DCCB" }}>
          <LuxuryOrnaments />
          <div aria-hidden="true" style={{ position: "absolute", left: "50%", top: "0", width: "1px", height: "72px", background: "linear-gradient(#D4A017, rgba(212,160,23,0))" }}></div>
          <div className="wrap rv" style={{ maxWidth: "920px", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: "24px" }}>
            <ServiceIllustration kind="bridge" />
            <div className="eyebrow" style={{ color: "#8A6508" }}>{tc("intake")}</div>
            <h2 id="cta-title" className="serif" style={{ margin: "0", fontSize: "clamp(42px, 5.4vw, 72px)", lineHeight: "1.04", fontWeight: "500", color: "#163A5F" }}>{t.rich("cta.title", { em: goldEm })}</h2>
            <p style={{ margin: "0", fontSize: "17px", fontWeight: "300", color: "#2B3644", maxWidth: "34em" }}>{t("cta.text")}</p>
            <CtaButtons />
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
