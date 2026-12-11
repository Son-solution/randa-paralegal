import type { Metadata } from "next";
import Image from "next/image";
import type { CSSProperties } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import SiteShell from "@/components/layout/SiteShell";
import LuxuryOrnaments from "@/components/ui/LuxuryOrnaments";
import { Crumb, CtaButtons, goldEm, Hair, ServiceCard } from "@/components/ui/PageParts";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: Locale }> };
type Item = { t: string; d: string };

// Content ported 1:1 from the approved prototype (Ueber-mich).
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Meta" });
  return pageMetadata({ locale, href: "/ueber-mich", title: t("about.title"), description: t("about.description"), ogDescription: true });
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("About");
  const tc = await getTranslations("Common");
  const approach = t.raw("approach.items") as Item[];
  const jobItems = t.raw("career.jobItems") as Item[];
  const stations = t.raw("career.stations") as { role: string; place: string }[];
  const engagement = t.raw("engagement.items") as (Item & { icon: string })[];
  const principles = t.raw("principles.items") as Item[];
  const languages = t.raw("languages.items") as Item[];
  return (
    <SiteShell page="about" href="/ueber-mich">
      <main>
        <section className="lux-host" aria-labelledby="page-title" style={{ padding: "clamp(36px, 5vw, 56px) 0 clamp(72px, 9vw, 120px)" }}>
          <LuxuryOrnaments />
          <div className="wrap">
            <Crumb current={t("crumb")} marginBottom="clamp(36px, 5vw, 64px)" />
            <div className="hero2">
              <div style={{ display: "flex", flexDirection: "column", gap: "26px" }}>
                <div className="in eyebrow" style={{ "--d": ".05s", color: "#8A6508", display: "flex", alignItems: "center", gap: "14px" } as CSSProperties}><span className="hair" aria-hidden="true" style={{ "--d": ".15s", display: "inline-block", width: "40px", height: "1px", background: "#D4A017" } as CSSProperties}></span>{t("eyebrow")}</div>
                <h1 id="page-title" className="serif" style={{ margin: "0", fontSize: "clamp(54px, 7.4vw, 104px)", lineHeight: ".98", fontWeight: "500", color: "#163A5F", letterSpacing: "-.01em" }}>
                  <span style={{ display: "block", overflow: "hidden", paddingBottom: ".06em" }}>
                    <span className="ln" style={{ "--d": ".2s", display: "block" } as CSSProperties}>{t("nameA")}</span>
                  </span>
                  {" "}
                  <span style={{ display: "block", overflow: "hidden", paddingBottom: ".08em" }}>
                    <span className="ln" style={{ "--d": ".35s", display: "block", fontStyle: "italic", color: "#0E1A28" } as CSSProperties}>{t("nameB")}</span>
                  </span>
                </h1>
                <p className="in serif" style={{ "--d": ".6s", margin: "0", fontSize: "clamp(24px, 2.4vw, 32px)", lineHeight: "1.3", color: "#163A5F", fontWeight: "500", maxWidth: "22em" } as CSSProperties}>{t("tagline")}</p>
              </div>
              <div className="in" style={{ "--d": ".4s", position: "relative" } as CSSProperties}>
                <div style={{ aspectRatio: "4 / 5", background: "#163A5F", position: "relative", overflow: "hidden", boxShadow: "0 40px 80px -40px rgba(14,26,40,.55)" }}>
                  <Image src="/images/randa-portrait.jpg" alt={t("portraitAlt")} fill priority sizes="(max-width: 980px) 100vw, 45vw" style={{ objectFit: "cover", objectPosition: "50% 20%" }} />
                  <div aria-hidden="true" style={{ position: "absolute", inset: "18px", border: "1px solid rgba(212,160,23,.6)", pointerEvents: "none" }}></div>
                  <div aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: "34%", background: "linear-gradient(to top, rgba(14,26,40,.72), rgba(14,26,40,0))", pointerEvents: "none" }}></div>
                  <div style={{ position: "absolute", left: "38px", right: "38px", bottom: "34px", display: "flex", flexDirection: "column", gap: "6px" }}>
                    <span className="serif" style={{ fontSize: "clamp(24px, 2.4vw, 30px)", lineHeight: "1.1", color: "#FAF9F5", fontWeight: "500" }}>Randa Kale</span>
                    <span className="eyebrow" style={{ color: "#D4A017", fontSize: "11px" }}>{t("portraitRole")}</span>
                  </div>
                </div>
                <div className="pframe" aria-hidden="true" style={{ position: "absolute", top: "-18px", insetInlineEnd: "-18px", width: "44%", height: "40%", borderTop: "1px solid #D4A017", borderInlineEnd: "1px solid #D4A017", pointerEvents: "none" }}></div>
              </div>
            </div>
          </div>
        </section>
        <section aria-labelledby="willkommen-title" style={{ padding: "0 0 clamp(80px, 10vw, 140px)" }}>
          <div className="wrap split">
            <div className="rv">
              <div className="eyebrow" style={{ color: "#8A6508", display: "flex", alignItems: "center", gap: "14px" }}><Hair />{t("welcome.eyebrow")}</div>
              <h2 id="willkommen-title" className="serif" style={{ margin: "18px 0 0", fontSize: "clamp(38px, 4.4vw, 58px)", lineHeight: "1.08", fontWeight: "500", color: "#163A5F" }}>{t("welcome.title")}</h2>
              <div style={{ position: "relative", overflow: "hidden", aspectRatio: "3 / 2", marginTop: "clamp(28px, 4vw, 40px)" }}>
                <Image src="/images/behoerden.jpg" alt={t("welcome.imgAlt")} fill sizes="(max-width: 980px) 100vw, 42vw" style={{ objectFit: "cover" }} />
                <span style={{ position: "absolute", left: "12px", bottom: "10px", fontSize: "10px", letterSpacing: ".14em", textTransform: "uppercase", color: "#FFFFFF", background: "rgba(14,26,40,.55)", padding: "2px 7px" }}>{tc("symbol")}</span>
              </div>
            </div>
            <div className="rv" style={{ display: "flex", flexDirection: "column", gap: "18px", fontSize: "17px", fontWeight: "300", color: "#2B3644", textWrap: "pretty" } as CSSProperties}>
              {(t.raw("welcome.paragraphs") as string[]).map((p) => (
                <p key={p} style={{ margin: "0" }}>{p}</p>
              ))}
            </div>
          </div>
        </section>
        <section aria-labelledby="ansatz-title" style={{ background: "#FFFFFF", padding: "clamp(80px, 10vw, 140px) 0", borderTop: "1px solid #ECE6D8" }}>
          <div className="wrap">
            <div className="rv" style={{ textAlign: "center", maxWidth: "900px", margin: "0 auto clamp(48px, 6vw, 80px)" }}>
              <div className="eyebrow" style={{ color: "#8A6508" }}>{t("approach.eyebrow")}</div>
              <h2 id="ansatz-title" className="serif" style={{ margin: "18px 0 0", fontSize: "clamp(40px, 5vw, 68px)", lineHeight: "1.05", fontWeight: "500", color: "#163A5F" }}>{t.rich("approach.title", { em: goldEm })}</h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))", gap: "0", borderTop: "1px solid #D9CFBB" }}>
              {approach.map((a, i) => (
                <div key={i} className="rv" style={{ paddingBlock: "36px 40px", paddingInline: "0 32px", display: "flex", flexDirection: "column", gap: "12px" }}>
                  <span className="serif" style={{ fontSize: "44px", lineHeight: "1", color: "#D4A017" }}>{["I.", "II.", "III."][i]}</span>
                  <h3 className="serif" style={{ margin: "0", fontSize: "30px", fontWeight: "600", color: "#163A5F" }}>{a.t}</h3>
                  <p style={{ margin: "0", fontSize: "15.5px", color: "#2B3644" }}>{a.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section aria-labelledby="bio-title" style={{ padding: "clamp(80px, 10vw, 140px) 0" }}>
          <div className="wrap split">
            <div className="rv">
              <div className="eyebrow" style={{ color: "#8A6508", display: "flex", alignItems: "center", gap: "14px" }}><Hair />{t("career.eyebrow")}</div>
              <h2 id="bio-title" className="serif" style={{ margin: "18px 0 0", fontSize: "clamp(38px, 4.4vw, 58px)", lineHeight: "1.08", fontWeight: "500", color: "#163A5F" }}>{t("career.title")}</h2>
            </div>
            <div className="rv" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <h3 className="serif" style={{ margin: "0", fontSize: "28px", fontWeight: "600", color: "#163A5F" }}>{t("career.jobTitle")}</h3>
              <p style={{ margin: "0", fontSize: "16px", color: "#2B3644" }}>{t("career.jobIntro")}</p>
              <ul style={{ margin: "0", paddingInlineStart: "20px", fontSize: "15.5px", color: "#2B3644", display: "flex", flexDirection: "column", gap: "10px" }}>
                {jobItems.map((j) => (
                  <li key={j.t}><strong>{j.t}</strong> {j.d}</li>
                ))}
              </ul>
              <h3 className="serif" style={{ margin: "24px 0 0", fontSize: "28px", fontWeight: "600", color: "#163A5F" }}>{t("career.stationsTitle")}</h3>
              <ul style={{ margin: "0", padding: "0", listStyle: "none", fontSize: "15.5px", color: "#2B3644", borderTop: "1px solid #E4DCCB" }}>
                {stations.map(({ role, place }) => (
                  <li key={role} style={{ display: "flex", flexDirection: "column", gap: "2px", padding: "14px 0", borderBottom: "1px solid #E4DCCB" }}>
                    <strong style={{ fontWeight: 600, color: "#163A5F" }}>{role}</strong>
                    <span style={{ fontSize: "14.5px", color: "#4A5563" }}>{place}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="wrap split" style={{ marginTop: "clamp(64px, 8vw, 110px)" }}>
            <div className="rv">
              <div className="eyebrow" style={{ color: "#8A6508", display: "flex", alignItems: "center", gap: "14px" }}><Hair />{t("engagement.eyebrow")}</div>
              <h2 id="engagement-title" className="serif" style={{ margin: "18px 0 0", fontSize: "clamp(38px, 4.4vw, 58px)", lineHeight: "1.08", fontWeight: "500", color: "#163A5F" }}>{t("engagement.title")}</h2>
            </div>
            <div className="rv" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <p style={{ margin: "0", fontSize: "16px", color: "#2B3644" }}>{t("engagement.intro")}</p>
              <ul style={{ margin: "0", padding: "0", listStyle: "none", fontSize: "15.5px", color: "#2B3644", display: "flex", flexDirection: "column", gap: "10px" }}>
                {engagement.map((e) => (
                  <li key={e.t}>{e.icon} <strong>{e.t}</strong> {e.d}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="wrap" style={{ marginTop: "clamp(64px, 8vw, 110px)" }}>
            <div className="rv" style={{ borderInlineStart: "2px solid #D4A017", padding: "8px 0", paddingInlineStart: "clamp(20px, 3vw, 36px)", maxWidth: "820px" }}>
              <h3 className="serif" style={{ margin: "0", fontSize: "30px", fontWeight: "600", color: "#163A5F" }}>{t("promise.title")}</h3>
              <p className="serif" style={{ margin: "14px 0 0", fontSize: "clamp(20px, 2vw, 24px)", lineHeight: "1.4", fontStyle: "italic", color: "#163A5F" }}>{t("promise.text")}</p>
            </div>
          </div>
        </section>
        <section aria-labelledby="prinzip-title" style={{ background: "#163A5F", color: "#FFFFFF", padding: "clamp(80px, 10vw, 130px) 0", position: "relative", overflow: "hidden" }}>
          <div aria-hidden="true" style={{ position: "absolute", inset: "24px", border: "1px solid rgba(212,160,23,.22)", pointerEvents: "none" }}></div>
          <div className="wrap" style={{ position: "relative" }}>
            <div className="rv" style={{ maxWidth: "760px", marginBottom: "clamp(40px, 5vw, 64px)" }}>
              <div className="eyebrow" style={{ color: "#D4A017" }}>{t("principles.eyebrow")}</div>
              <h2 id="prinzip-title" className="serif" style={{ margin: "18px 0 0", fontSize: "clamp(36px, 4.2vw, 56px)", lineHeight: "1.1", fontWeight: "500" }}>{t("principles.title")}</h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: "0 32px" }}>
              {principles.map((p) => (
                <div key={p.t} className="rv" style={{ padding: "26px 0", borderTop: "1px solid rgba(255,255,255,.2)" }}>
                  <h3 className="serif" style={{ margin: "0", fontSize: "28px", fontWeight: "500", color: "#FAF9F5" }}>{p.t}</h3>
                  <p style={{ margin: "8px 0 0", fontSize: "15px", color: "#C9D3DE" }}>{p.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section aria-labelledby="sprachen-title" style={{ padding: "clamp(80px, 10vw, 140px) 0" }}>
          <div className="wrap split" style={{ alignItems: "center" }}>
            <div className="rv" style={{ position: "relative" }}>
              <div style={{ position: "relative", overflow: "hidden", aspectRatio: "4 / 3.4" }}>
                <Image src="/images/hero.jpg" alt={t("languages.imgAlt")} fill className="drift" sizes="(max-width: 980px) 100vw, 50vw" style={{ objectFit: "cover", objectPosition: "35% 40%" }} />
                {" "}
                <span style={{ position: "absolute", left: "12px", bottom: "10px", fontSize: "10px", letterSpacing: ".14em", textTransform: "uppercase", color: "#FFFFFF", background: "rgba(14,26,40,.55)", padding: "2px 7px" }}>{tc("symbol")}</span>
              </div>
            </div>
            <div className="rv" style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
              <div className="eyebrow" style={{ color: "#8A6508", display: "flex", alignItems: "center", gap: "14px" }}><Hair />{t("languages.eyebrow")}</div>
              <h2 id="sprachen-title" className="serif" style={{ margin: "0", fontSize: "clamp(38px, 4.4vw, 58px)", lineHeight: "1.08", fontWeight: "500", color: "#163A5F" }}>{t("languages.title")}</h2>
              <ul style={{ margin: "0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", borderTop: "1px solid #D9CFBB" }}>
                {languages.map((l) => (
                  <li key={l.t} style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "20px", padding: "18px 0", borderBottom: "1px solid #D9CFBB" }}>
                    <span className="serif" style={{ fontSize: "30px", color: "#163A5F", fontWeight: "500" }}>{l.t}</span>
                    <span style={{ fontSize: "13px", color: "#4A5563" }}>{l.d}</span>
                  </li>
                ))}
              </ul>
              <p style={{ margin: "0", fontSize: "15.5px", color: "#2B3644" }}>{t("languages.text")}</p>
            </div>
          </div>
        </section>
        <section aria-labelledby="bereiche-title" style={{ background: "#FFFFFF", padding: "clamp(80px, 10vw, 140px) 0", borderTop: "1px solid #ECE6D8" }}>
          <div className="wrap">
            <div className="rv" style={{ maxWidth: "760px", marginBottom: "clamp(40px, 5vw, 64px)" }}>
              <div className="eyebrow" style={{ color: "#8A6508", display: "flex", alignItems: "center", gap: "14px" }}><Hair />{t("areas.eyebrow")}</div>
              <h2 id="bereiche-title" className="serif" style={{ margin: "18px 0 0", fontSize: "clamp(38px, 4.4vw, 58px)", lineHeight: "1.08", fontWeight: "500", color: "#163A5F" }}>{t("areas.title")}</h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))", gap: "clamp(20px, 3vw, 32px)" }}>
              <ServiceCard k="admin" text={t("areas.admin")} />
              <ServiceCard k="youth" text={t("areas.youth")} />
              <ServiceCard k="interp" text={t("areas.interp")} />
            </div>
          </div>
        </section>
        <section className="lux-host" id="anfrage" aria-labelledby="cta-title" style={{ background: "#F3EEE4", padding: "clamp(88px, 11vw, 150px) 0", position: "relative", overflow: "hidden", borderTop: "1px solid #E4DCCB" }}>
          <LuxuryOrnaments />
          <div aria-hidden="true" style={{ position: "absolute", left: "50%", top: "0", width: "1px", height: "72px", background: "linear-gradient(#D4A017, rgba(212,160,23,0))" }}></div>
          <div className="wrap rv" style={{ maxWidth: "920px", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: "24px" }}>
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
