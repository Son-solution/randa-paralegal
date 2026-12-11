import type { Metadata } from "next";
import Image from "next/image";
import type { CSSProperties } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import SiteShell from "@/components/layout/SiteShell";
import LuxuryOrnaments from "@/components/ui/LuxuryOrnaments";
import ServiceIllustration from "@/components/ui/ServiceIllustration";
import { Crumb, CtaButtons, FaqList, goldEm, Hair, ServiceCard, Tick } from "@/components/ui/PageParts";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: Locale }> };
type Item = { t: string; d: string };

// Content ported 1:1 from the approved prototype (Jugendcoaching).
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Meta" });
  return pageMetadata({ locale, href: "/jugendcoaching", title: t("youth.title"), description: t("youth.description"), ogDescription: true });
}

const Cross = () => (
  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4A5563" strokeWidth="1.6" strokeLinecap="round" style={{ marginTop: "5px" }}>
    <path d="M6 6l12 12M18 6L6 18"></path>
  </svg>
);

export default async function YouthCoachingPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Youth");
  const tc = await getTranslations("Common");
  const audience = t.raw("audience.items") as Item[];
  const stages = t.raw("path.items") as Item[];
  const steps = t.raw("process.items") as Item[];
  const dashLi = { display: "flex", gap: "14px", padding: "13px 0" } as const;
  return (
    <SiteShell page="youth" href="/jugendcoaching">
      <main>
        <section className="lux-host" aria-labelledby="page-title" style={{ padding: "clamp(28px, 4vw, 44px) 0 clamp(80px, 10vw, 130px)" }}>
          <LuxuryOrnaments />
          <div className="wrap">
            <Crumb current={t("crumb")} services marginBottom="clamp(32px, 5vw, 56px)" />
            <div className="hero3">
              <div style={{ position: "relative" }}>
                <div className="unveil" style={{ position: "relative", overflow: "hidden", aspectRatio: "4 / 3.3", background: "#E8E1D2" }}>
                  <Image src="/images/jugendcoaching.jpg" alt={t("imgAlt")} fill sizes="(max-width: 980px) 100vw, 50vw" style={{ objectFit: "cover", objectPosition: "45% 40%" }} priority />
                  {" "}
                  <span style={{ position: "absolute", left: "14px", bottom: "12px", fontSize: "10.5px", letterSpacing: ".14em", textTransform: "uppercase", color: "#FFFFFF", background: "rgba(14,26,40,.55)", padding: "3px 8px" }}>{tc("symbol")}</span>
                </div>
                <div className="jframe" aria-hidden="true" style={{ position: "absolute", insetInlineStart: "-18px", bottom: "-18px", width: "40%", height: "44%", borderInlineStart: "1px solid #D4A017", borderBottom: "1px solid #D4A017", pointerEvents: "none" }}></div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                <div className="in eyebrow" style={{ "--d": ".1s", color: "#8A6508", display: "flex", alignItems: "center", gap: "14px" } as CSSProperties}><span className="hair" aria-hidden="true" style={{ "--d": ".2s", display: "inline-block", width: "40px", height: "1px", background: "#D4A017" } as CSSProperties}></span>{t("eyebrow")}</div>
                <h1 id="page-title" className="serif" style={{ margin: "0", fontSize: "clamp(40px, 4.4vw, 64px)", lineHeight: "1.04", fontWeight: "500", color: "#163A5F" }}>
                  <span style={{ display: "block", overflow: "hidden", paddingBottom: ".05em" }}>
                    <span className="ln" style={{ "--d": ".25s", display: "block" } as CSSProperties}>{t("titleA")}</span>
                  </span>
                  {" "}
                  <span style={{ display: "block", overflow: "hidden", paddingBottom: ".08em" }}>
                    <span className="ln" style={{ "--d": ".4s", display: "block", fontStyle: "italic", color: "#0E1A28" } as CSSProperties}>{t("titleB")}</span>
                  </span>
                </h1>
                <p className="in" style={{ "--d": ".6s", margin: "0", fontSize: "15px", fontWeight: "600", letterSpacing: ".04em", color: "#163A5F" } as CSSProperties}>{t("tagline")}</p>
                <p className="in" style={{ "--d": ".7s", margin: "0", fontSize: "17px", fontWeight: "300", color: "#2B3644", textWrap: "pretty" } as CSSProperties}>{t("intro")}</p>
                <div className="in" style={{ "--d": ".85s", display: "flex", flexWrap: "wrap", gap: "14px", marginTop: "4px" } as CSSProperties}>
                  <Link className="btn btn-navy" href="/anfrage">{t("heroCta")} <span className="arr" aria-hidden="true">→</span></Link>
                  <a className="btn btn-line" href="#bildungsweg">{t("ctaSecondary")}</a>
                </div>
                <p className="in" style={{ "--d": ".95s", margin: "0", fontSize: "13px", color: "#4A5563" } as CSSProperties}>{t("note")}</p>
              </div>
            </div>
          </div>
        </section>
        <section aria-labelledby="fuerwen-title" style={{ background: "#FFFFFF", padding: "clamp(80px, 10vw, 130px) 0", borderTop: "1px solid #ECE6D8" }}>
          <div className="wrap">
            <div className="rv" style={{ maxWidth: "760px", marginBottom: "clamp(40px, 5vw, 64px)" }}>
              <div className="eyebrow" style={{ color: "#8A6508", display: "flex", alignItems: "center", gap: "14px" }}><Hair />{t("audience.eyebrow")}</div>
              <h2 id="fuerwen-title" className="serif" style={{ margin: "18px 0 0", fontSize: "clamp(38px, 4.4vw, 58px)", lineHeight: "1.08", fontWeight: "500", color: "#163A5F" }}>{t("audience.title")}</h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))", gap: "0", borderTop: "1px solid #D9CFBB" }}>
              {audience.map((a) => (
                <div key={a.t} className="rv" style={{ paddingBlock: "30px 34px", paddingInline: "0 28px", display: "flex", flexDirection: "column", gap: "10px" }}>
                  <span className="serif" style={{ fontSize: "20px", color: "#8A6508", fontStyle: "italic" }}>{a.t}</span>
                  <p style={{ margin: "0", fontSize: "15.5px", color: "#2B3644" }}>{a.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section aria-labelledby="leist-title" style={{ padding: "clamp(80px, 10vw, 140px) 0" }}>
          <div className="wrap">
            <div className="rv" style={{ maxWidth: "760px", marginBottom: "clamp(40px, 5vw, 64px)" }}>
              <div className="eyebrow" style={{ color: "#8A6508", display: "flex", alignItems: "center", gap: "14px" }}><Hair />{t("offer.eyebrow")}</div>
              <h2 id="leist-title" className="serif" style={{ margin: "18px 0 0", fontSize: "clamp(38px, 4.4vw, 58px)", lineHeight: "1.08", fontWeight: "500", color: "#163A5F" }}>{t("offer.title")}</h2>
            </div>
            <div className="two">
              <div className="rv amb-card" style={{ background: "#FFFFFF", border: "1px solid #ECE6D8", padding: "clamp(28px, 4vw, 48px)", display: "flex", flexDirection: "column", gap: "18px" }}>
                <span className="serif" aria-hidden="true" style={{ fontSize: "22px", fontStyle: "italic", color: "#8A6508" }}>I.</span>
                <h3 className="serif" style={{ margin: "0", fontSize: "34px", fontWeight: "600", lineHeight: "1.1", color: "#163A5F" }}>{t("offer.aTitle")}</h3>
                <ul style={{ margin: "0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "0", fontSize: "15.5px", color: "#2B3644", borderTop: "1px solid #E4DCCB" }}>
                  {(t.raw("offer.aItems") as string[]).map((item) => (
                    <li key={item} style={{ ...dashLi, borderBottom: "1px solid #E4DCCB" }}><span aria-hidden="true" style={{ color: "#D4A017" }}>—</span>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="rv amb-card" style={{ background: "#163A5F", color: "#FFFFFF", padding: "clamp(28px, 4vw, 48px)", display: "flex", flexDirection: "column", gap: "18px" }}>
                <span className="serif" aria-hidden="true" style={{ fontSize: "22px", fontStyle: "italic", color: "#D4A017" }}>II.</span>
                <h3 className="serif" style={{ margin: "0", fontSize: "34px", fontWeight: "600", lineHeight: "1.1", color: "#FAF9F5" }}>{t("offer.bTitle")}</h3>
                <ul style={{ margin: "0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "0", fontSize: "15.5px", color: "#DCE3EB", borderTop: "1px solid rgba(255,255,255,.2)" }}>
                  {(t.raw("offer.bItems") as string[]).map((item) => (
                    <li key={item} style={{ ...dashLi, borderBottom: "1px solid rgba(255,255,255,.2)" }}><span aria-hidden="true" style={{ color: "#D4A017" }}>—</span>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
        <section id="bildungsweg" aria-labelledby="weg-title" style={{ background: "#F3EEE4", padding: "clamp(80px, 10vw, 140px) 0" }}>
          <div className="wrap">
            <div className="rv split" style={{ alignItems: "end", marginBottom: "clamp(48px, 6vw, 80px)" }}>
              <div>
                <div className="eyebrow" style={{ color: "#8A6508", display: "flex", alignItems: "center", gap: "14px" }}><Hair />{t("path.eyebrow")}</div>
                <h2 id="weg-title" className="serif" style={{ margin: "18px 0 0", fontSize: "clamp(38px, 4.4vw, 58px)", lineHeight: "1.08", fontWeight: "500", color: "#163A5F" }}>{t("path.title")}</h2>
              </div>
              <p style={{ margin: "0", fontSize: "17px", fontWeight: "300", color: "#2B3644", maxWidth: "34em" }}>{t("path.text")}</p>
            </div>
            <ol className="path" style={{ margin: "0", padding: "0", listStyle: "none" }}>
              {stages.map((s, i) => (
                <li key={i} className="stage rv" style={{ position: "relative", paddingBlock: "34px 0", paddingInline: "0 24px", borderTop: "1px solid #B9A06A" }}>
                  <span className="dot" aria-hidden="true" style={{ position: "absolute", insetInlineStart: "0", top: "-7px", width: "13px", height: "13px", borderRadius: "50%", background: "#163A5F", border: "2px solid #F3EEE4", transition: "background-color .4s" }}></span>
                  <span className="eyebrow" style={{ color: "#8A6508", fontSize: "11px" }}>{t("path.stage", { n: i + 1 })}</span>
                  <h3 className="serif" style={{ margin: "8px 0 8px", fontSize: "25px", fontWeight: "600", lineHeight: "1.15", color: "#163A5F" }}>{s.t}</h3>
                  <p style={{ margin: "0", fontSize: "14.5px", color: "#2B3644" }}>{s.d}</p>
                </li>
              ))}
            </ol>
            <p className="rv" style={{ margin: "clamp(36px, 4vw, 52px) 0 0", fontSize: "14.5px", color: "#4A5563", maxWidth: "52em" }}>{t("path.bridge")}</p>
          </div>
        </section>
        <section aria-labelledby="ablauf-title" style={{ background: "#FFFFFF", padding: "clamp(80px, 10vw, 140px) 0" }}>
          <div className="wrap split">
            <div className="rv">
              <div className="eyebrow" style={{ color: "#8A6508", display: "flex", alignItems: "center", gap: "14px" }}><Hair />{t("process.eyebrow")}</div>
              <h2 id="ablauf-title" className="serif" style={{ margin: "18px 0 0", fontSize: "clamp(38px, 4.4vw, 58px)", lineHeight: "1.08", fontWeight: "500", color: "#163A5F" }}>{t("process.title")}</h2>
              <p style={{ margin: "20px 0 0", fontSize: "16px", fontWeight: "300", color: "#2B3644", maxWidth: "26em" }}>{t("process.text")}</p>
              <div style={{ position: "relative", overflow: "hidden", aspectRatio: "3 / 2", marginTop: "clamp(28px, 4vw, 40px)" }}>
                <Image src="/images/bewerbung.jpg" alt={t("process.imgAlt")} fill sizes="(max-width: 980px) 100vw, 42vw" style={{ objectFit: "cover" }} />
                <span style={{ position: "absolute", left: "12px", bottom: "10px", fontSize: "10px", letterSpacing: ".14em", textTransform: "uppercase", color: "#FFFFFF", background: "rgba(14,26,40,.55)", padding: "2px 7px" }}>{tc("symbol")}</span>
              </div>
            </div>
            <ol className="rv" style={{ margin: "0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column" }}>
              {steps.map((s, i) => (
                <li key={i} style={{ display: "grid", gridTemplateColumns: "72px minmax(0, 1fr)", gap: "16px", padding: "26px 0", borderTop: "1px solid #E4DCCB", ...(i === steps.length - 1 ? { borderBottom: "1px solid #E4DCCB" } : {}) }}>
                  <span className="serif" style={{ fontSize: "40px", lineHeight: "1", color: "#D4A017" }}>{"0" + (i + 1)}</span>
                  <div>
                    <h3 style={{ margin: "0", fontSize: "17px", fontWeight: "600", color: "#163A5F" }}>{s.t}</h3>
                    <p style={{ margin: "6px 0 0", fontSize: "15.5px", color: "#2B3644" }}>{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section aria-labelledby="grenzen-title" style={{ padding: "clamp(80px, 10vw, 140px) 0" }}>
          <div className="wrap">
            <div className="rv" style={{ maxWidth: "760px", marginBottom: "clamp(40px, 5vw, 56px)" }}>
              <div className="eyebrow" style={{ color: "#8A6508", display: "flex", alignItems: "center", gap: "14px" }}><Hair />{t("limits.eyebrow")}</div>
              <h2 id="grenzen-title" className="serif" style={{ margin: "18px 0 0", fontSize: "clamp(36px, 4.2vw, 54px)", lineHeight: "1.08", fontWeight: "500", color: "#163A5F" }}>{t("limits.title")}</h2>
            </div>
            <div className="two">
              <div className="rv" style={{ borderTop: "2px solid #163A5F", paddingTop: "24px" }}>
                <h3 style={{ margin: "0 0 14px", fontSize: "15px", fontWeight: "600", letterSpacing: ".04em", color: "#163A5F" }}>{t("limits.isTitle")}</h3>
                <ul style={{ margin: "0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "12px", fontSize: "15.5px", color: "#2B3644" }}>
                  {(t.raw("limits.isItems") as string[]).map((item) => (
                    <li key={item} style={{ display: "grid", gridTemplateColumns: "26px minmax(0, 1fr)", gap: "10px" }}><Tick />{item}</li>
                  ))}
                </ul>
              </div>
              <div className="rv" style={{ borderTop: "1px solid #D9CFBB", paddingTop: "24px" }}>
                <h3 style={{ margin: "0 0 14px", fontSize: "15px", fontWeight: "600", letterSpacing: ".04em", color: "#163A5F" }}>{t("limits.notTitle")}</h3>
                <ul style={{ margin: "0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "12px", fontSize: "15.5px", color: "#2B3644" }}>
                  {(t.raw("limits.notItems") as string[]).map((item) => (
                    <li key={item} style={{ display: "grid", gridTemplateColumns: "26px minmax(0, 1fr)", gap: "10px" }}><Cross />{item}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="rv amb-card" style={{ marginTop: "clamp(40px, 5vw, 64px)", background: "#163A5F", color: "#FFFFFF", padding: "clamp(28px, 4vw, 44px)", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))", gap: "20px 48px", alignItems: "start", position: "relative" }}>
              <div aria-hidden="true" style={{ position: "absolute", inset: "12px", border: "1px solid rgba(212,160,23,.25)", pointerEvents: "none" }}></div>
              <div style={{ position: "relative" }}>
                <div className="eyebrow" style={{ color: "#D4A017", fontSize: "11px" }}>{t("limits.minorEyebrow")}</div>
                <h3 className="serif" style={{ margin: "10px 0 0", fontSize: "30px", fontWeight: "500", lineHeight: "1.15", color: "#FAF9F5" }}>{t("limits.minorTitle")}</h3>
              </div>
              <p style={{ margin: "0", fontSize: "15.5px", color: "#DCE3EB", position: "relative" }}>{t("limits.minorText")}</p>
            </div>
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
              <ServiceCard k="interp" text={t("more.interp")} />
            </div>
          </div>
        </section>
        <section className="lux-host" id="anfrage" aria-labelledby="cta-title" style={{ background: "#F3EEE4", padding: "clamp(88px, 11vw, 150px) 0", position: "relative", overflow: "hidden", borderTop: "1px solid #E4DCCB" }}>
          <LuxuryOrnaments />
          <div aria-hidden="true" style={{ position: "absolute", left: "50%", top: "0", width: "1px", height: "72px", background: "linear-gradient(#D4A017, rgba(212,160,23,0))" }}></div>
          <div className="wrap rv" style={{ maxWidth: "920px", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: "24px" }}>
            <ServiceIllustration kind="path" />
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
