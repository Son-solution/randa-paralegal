import type { Metadata } from "next";
import Image from "next/image";
import { Fragment, type CSSProperties } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import SiteShell from "@/components/layout/SiteShell";
import LuxuryOrnaments from "@/components/ui/LuxuryOrnaments";
import ServiceIllustration from "@/components/ui/ServiceIllustration";
import { Crumb, CtaButtons, FaqList, goldEm, Hair, inkEm, ServiceCard, Tick } from "@/components/ui/PageParts";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: Locale }> };
type Item = { t: string; d: string };

// Content ported 1:1 from the approved prototype (Administrative-Unterstuetzung).
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Meta" });
  return pageMetadata({ locale, href: "/administrative-unterstuetzung", title: t("admin.title"), description: t("admin.description"), ogDescription: true });
}

export default async function AdminPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Admin");
  const tc = await getTranslations("Common");
  const facts = t.raw("facts") as string[];
  const situations = t.raw("situations.items") as Item[];
  const offers = t.raw("offer.items") as Item[];
  const steps = t.raw("process.items") as Item[];
  return (
    <SiteShell page="admin" href="/administrative-unterstuetzung">
      <main>
        <section className="lux-host" aria-labelledby="page-title" style={{ padding: "clamp(28px, 4vw, 44px) 0 clamp(72px, 9vw, 120px)" }}>
          <LuxuryOrnaments />
          <div className="wrap">
            <Crumb current={t("crumb")} services marginBottom="24px" />
            <div className="unveil heroimg" style={{ position: "relative", overflow: "hidden", aspectRatio: "21 / 8.5", background: "#E8E1D2" }}>
              <Image src="/images/administrative.jpg" alt={t("imgAlt")} fill sizes="(max-width: 980px) 100vw, 50vw" style={{ objectFit: "cover", objectPosition: "55% 45%" }} priority />
              {" "}
              <span style={{ position: "absolute", right: "14px", top: "12px", fontSize: "10.5px", letterSpacing: ".14em", textTransform: "uppercase", color: "#FFFFFF", background: "rgba(14,26,40,.55)", padding: "3px 8px" }}>{tc("symbol")}</span>
            </div>
            <div className="panel in" style={{ "--d": ".5s", position: "relative", zIndex: "2", maxWidth: "760px", background: "#FAF9F5", paddingBlock: "clamp(28px, 4vw, 56px) 0", paddingInline: "0 clamp(24px, 4vw, 56px)", display: "flex", flexDirection: "column", gap: "22px" } as CSSProperties}>
              <div className="eyebrow" style={{ color: "#8A6508", display: "flex", alignItems: "center", gap: "14px" }}><span className="hair" aria-hidden="true" style={{ "--d": ".7s", display: "inline-block", width: "40px", height: "1px", background: "#D4A017" } as CSSProperties}></span>{t("eyebrow")}</div>
              <h1 id="page-title" className="serif" style={{ margin: "0", fontSize: "clamp(44px, 5.8vw, 80px)", lineHeight: "1.02", fontWeight: "500", color: "#163A5F" }}>{t.rich("title", { em: inkEm })}</h1>
              <p style={{ margin: "0", fontSize: "18px", fontWeight: "300", color: "#2B3644", maxWidth: "34em", textWrap: "pretty" }}>{t("intro")}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "14px", marginTop: "6px" }}>
                <Link className="btn btn-navy" href="/anfrage">{t("heroCta")} <span className="arr" aria-hidden="true">→</span></Link>
                <a className="btn btn-line" href="#situationen">{t("ctaSecondary")}</a>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 22px", paddingTop: "18px", borderTop: "1px solid #E4DCCB", fontSize: "13px", color: "#4A5563" }}>
                {facts.map((f, i) => (
                  <Fragment key={f}>
                    {i > 0 ? <span className="sep" aria-hidden="true" style={{ color: "#D4A017" }}>·</span> : null}
                    <span>{f}</span>
                  </Fragment>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section id="situationen" aria-labelledby="sit-title" style={{ background: "#F3EEE4", padding: "clamp(80px, 10vw, 140px) 0" }}>
          <div className="wrap">
            <div className="rv split" style={{ alignItems: "end", marginBottom: "clamp(44px, 5vw, 72px)" }}>
              <div>
                <div className="eyebrow" style={{ color: "#8A6508", display: "flex", alignItems: "center", gap: "14px" }}><Hair />{t("situations.eyebrow")}</div>
                <h2 id="sit-title" className="serif" style={{ margin: "18px 0 0", fontSize: "clamp(38px, 4.4vw, 58px)", lineHeight: "1.08", fontWeight: "500", color: "#163A5F" }}>{t("situations.title")}</h2>
              </div>
              <p style={{ margin: "0", fontSize: "17px", fontWeight: "300", color: "#2B3644", maxWidth: "34em" }}>{t("situations.text")}</p>
            </div>
            <div className="sit-grid">
              {situations.map((s, i) => (
                <div key={i} className="sit rv" style={{ background: "#F3EEE4", padding: "34px 32px", display: "flex", flexDirection: "column", gap: "10px" }}>
                  <span className="serif" style={{ fontSize: "34px", lineHeight: "1", color: "#D4A017" }}>{"0" + (i + 1)}</span>
                  <h3 className="serif" style={{ margin: "0", fontSize: "26px", fontWeight: "600", color: "#163A5F" }}>{s.t}</h3>
                  <p style={{ margin: "0", fontSize: "15px", color: "#2B3644" }}>{s.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section aria-labelledby="leist-title" style={{ background: "#FFFFFF", padding: "clamp(80px, 10vw, 140px) 0" }}>
          <div className="wrap split">
            <div className="rv">
              <div className="eyebrow" style={{ color: "#8A6508", display: "flex", alignItems: "center", gap: "14px" }}><Hair />{t("offer.eyebrow")}</div>
              <h2 id="leist-title" className="serif" style={{ margin: "18px 0 0", fontSize: "clamp(38px, 4.4vw, 58px)", lineHeight: "1.08", fontWeight: "500", color: "#163A5F" }}>{t("offer.title")}</h2>
              <p style={{ margin: "20px 0 0", fontSize: "16px", fontWeight: "300", color: "#2B3644", maxWidth: "26em" }}>{t("offer.text")}</p>
              <div style={{ position: "relative", overflow: "hidden", aspectRatio: "3 / 2", marginTop: "clamp(28px, 4vw, 40px)" }}>
                <Image src="/images/familie.jpg" alt={t("offer.imgAlt")} fill sizes="(max-width: 980px) 100vw, 42vw" style={{ objectFit: "cover" }} />
                <span style={{ position: "absolute", left: "12px", bottom: "10px", fontSize: "10px", letterSpacing: ".14em", textTransform: "uppercase", color: "#FFFFFF", background: "rgba(14,26,40,.55)", padding: "2px 7px" }}>{tc("symbol")}</span>
              </div>
            </div>
            <div className="rv" style={{ display: "flex", flexDirection: "column", borderTop: "1px solid #D9CFBB" }}>
              {offers.map((o, i) => (
                <div key={i} style={{ display: "grid", gridTemplateColumns: "64px minmax(0, 1fr)", gap: "18px", padding: "30px 0", borderBottom: "1px solid #D9CFBB" }}>
                  <span className="serif" style={{ fontSize: "24px", fontStyle: "italic", color: "#8A6508" }}>{["I.", "II.", "III.", "IV."][i]}</span>
                  <div>
                    <h3 className="serif" style={{ margin: "0", fontSize: "28px", fontWeight: "600", color: "#163A5F" }}>{o.t}</h3>
                    <p style={{ margin: "8px 0 0", fontSize: "15.5px", color: "#2B3644" }}>{o.d}</p>
                  </div>
                </div>
              ))}
              <div style={{ display: "grid", gridTemplateColumns: "64px minmax(0, 1fr)", gap: "18px", padding: "30px 0", borderBottom: "1px solid #D9CFBB" }}>
                <span className="serif" style={{ fontSize: "24px", fontStyle: "italic", color: "#8A6508" }}>V.</span>
                <div>
                  <h3 className="serif" style={{ margin: "0", fontSize: "28px", fontWeight: "600", color: "#163A5F" }}>{t("offer.familyTitle")}</h3>
                  <ul style={{ margin: "8px 0 0", paddingInlineStart: "20px", fontSize: "15.5px", color: "#2B3644", display: "flex", flexDirection: "column", gap: "6px" }}>
                    {(t.raw("offer.familyItems") as string[]).map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section aria-labelledby="ablauf-title" style={{ padding: "clamp(80px, 10vw, 140px) 0" }}>
          <div className="wrap">
            <div className="rv" style={{ maxWidth: "760px", marginBottom: "clamp(44px, 5vw, 64px)" }}>
              <div className="eyebrow" style={{ color: "#8A6508", display: "flex", alignItems: "center", gap: "14px" }}><Hair />{t("process.eyebrow")}</div>
              <h2 id="ablauf-title" className="serif" style={{ margin: "18px 0 0", fontSize: "clamp(38px, 4.4vw, 58px)", lineHeight: "1.08", fontWeight: "500", color: "#163A5F" }}>{t("process.title")}</h2>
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
        <section aria-labelledby="grenzen-title" style={{ background: "#163A5F", color: "#FFFFFF", padding: "clamp(80px, 10vw, 130px) 0", position: "relative", overflow: "hidden" }}>
          <div aria-hidden="true" style={{ position: "absolute", inset: "24px", border: "1px solid rgba(212,160,23,.22)", pointerEvents: "none" }}></div>
          <div className="wrap split" style={{ position: "relative" }}>
            <div className="rv">
              <div className="eyebrow" style={{ color: "#D4A017" }}>{t("limits.eyebrow")}</div>
              <h2 id="grenzen-title" className="serif" style={{ margin: "18px 0 0", fontSize: "clamp(36px, 4.2vw, 54px)", lineHeight: "1.1", fontWeight: "500" }}>{t("limits.title")}</h2>
            </div>
            <div className="rv" style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
              <p className="serif" style={{ margin: "0", fontSize: "clamp(22px, 2.2vw, 28px)", lineHeight: "1.4", color: "#FAF9F5" }}>{t("limits.lead")}</p>
              <div style={{ paddingTop: "22px", borderTop: "1px solid rgba(255,255,255,.2)" }}>
                <h3 style={{ margin: "0", fontSize: "15px", fontWeight: "600", letterSpacing: ".04em", color: "#FFFFFF" }}>{t("limits.expertTitle")}</h3>
                <p style={{ margin: "8px 0 0", fontSize: "15.5px", color: "#DCE3EB" }}>{t("limits.expertText")}</p>
              </div>
            </div>
          </div>
        </section>
        <section aria-labelledby="mitbringen-title" style={{ padding: "clamp(80px, 10vw, 140px) 0" }}>
          <div className="wrap split">
            <div className="rv">
              <div className="eyebrow" style={{ color: "#8A6508", display: "flex", alignItems: "center", gap: "14px" }}><Hair />{t("prep.eyebrow")}</div>
              <h2 id="mitbringen-title" className="serif" style={{ margin: "18px 0 0", fontSize: "clamp(36px, 4vw, 52px)", lineHeight: "1.1", fontWeight: "500", color: "#163A5F" }}>{t("prep.title")}</h2>
              <ul style={{ margin: "28px 0 0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "14px", fontSize: "15.5px", color: "#2B3644" }}>
                {(t.raw("prep.items") as string[]).map((item) => (
                  <li key={item} style={{ display: "grid", gridTemplateColumns: "26px minmax(0, 1fr)", gap: "10px" }}><Tick />{item}</li>
                ))}
              </ul>
            </div>
            <div className="faq rv" style={{ borderTop: "1px solid #D9CFBB" }}>
              <h2 className="eyebrow" style={{ margin: "0", padding: "22px 0 6px", color: "#8A6508", fontSize: "12px" }}>{tc("faq")}</h2>
              <FaqList items={t.raw("faq") as { q: string; a: string }[]} />
            </div>
          </div>
        </section>
        <section aria-labelledby="weitere-title" style={{ background: "#FFFFFF", padding: "clamp(72px, 9vw, 120px) 0", borderTop: "1px solid #ECE6D8" }}>
          <div className="wrap">
            <h2 id="weitere-title" className="serif rv" style={{ margin: "0 0 clamp(32px, 4vw, 48px)", fontSize: "clamp(32px, 3.6vw, 46px)", lineHeight: "1.1", fontWeight: "500", color: "#163A5F" }}>{tc("moreServices")}</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(320px, 100%), 1fr))", gap: "clamp(20px, 3vw, 32px)" }}>
              <ServiceCard k="youth" text={t("more.youth")} />
              <ServiceCard k="interp" text={t("more.interp")} />
            </div>
          </div>
        </section>
        <section className="lux-host" id="anfrage" aria-labelledby="cta-title" style={{ background: "#F3EEE4", padding: "clamp(88px, 11vw, 150px) 0", position: "relative", overflow: "hidden", borderTop: "1px solid #E4DCCB" }}>
          <LuxuryOrnaments />
          <div aria-hidden="true" style={{ position: "absolute", left: "50%", top: "0", width: "1px", height: "72px", background: "linear-gradient(#D4A017, rgba(212,160,23,0))" }}></div>
          <div className="wrap rv" style={{ maxWidth: "920px", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: "24px" }}>
            <ServiceIllustration kind="documents" />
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
