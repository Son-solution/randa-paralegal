import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ServicesRibbon } from "@/components/layout/AmbientMotion";
import LuxuryOrnaments from "@/components/ui/LuxuryOrnaments";
import ContactValue from "@/components/ui/ContactValue";
import CallCta from "@/components/ui/CallCta";
import WhatsAppCta from "@/components/ui/WhatsAppCta";
import { regionOf, type City } from "@/config/cities";
import { site, whatsappHref } from "@/config/site";
import { cityText, regionGroups } from "@/content/cities";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

type Item = { t: string; d: string };
type Faq = { q: string; a: string };

const em = (chunks: ReactNode) => <span style={{ fontStyle: "italic", color: "#8A6508" }}>{chunks}</span>;
const dash = <span aria-hidden="true" style={{ color: "#D4A017" }}>—</span>;
const hair = <span aria-hidden="true" style={{ display: "inline-block", width: "40px", height: "1px", background: "#D4A017" }}></span>;
const symbolStyle = { position: "absolute", left: "12px", bottom: "10px", fontSize: "10px", letterSpacing: ".14em", textTransform: "uppercase", color: "#FFFFFF", background: "rgba(14,26,40,.55)", padding: "2px 7px" } as const;

/**
 * Content of the home page (ported 1:1 from the approved prototype). With `city` it renders
 * a local landing page: the same layout, with the city in the headings and texts, a city intro,
 * a "Vor Ort" section and a city question at the top of the FAQ. All texts come from the
 * messages (namespace "Home") and the city texts of the current language.
 */
export default function HomeContent({ city }: { city?: City }) {
  const locale = useLocale() as Locale;
  const t = useTranslations("Home");
  const tc = useTranslations("Common");
  const tRegions = useTranslations("Regions");
  const ct = city ? cityText(city, locale) : null;
  const place = ct?.name ?? tc("zurich");
  const placeArea = tc("placeArea", { place });
  const svc = [{ key: "admin", num: "I." }, { key: "youth", num: "II." }, { key: "interp", num: "III." }] as const;
  const cards = {
    admin: { img: "/images/administrative.jpg", pos: "60% 50%", href: "/administrative-unterstuetzung" as const },
    youth: { img: "/images/jugendcoaching.jpg", pos: "50% 40%", href: "/jugendcoaching" as const },
    interp: { img: "/images/dolmetschen.jpg", pos: "55% 45%", href: "/dolmetschen" as const },
  };
  const limits = t.raw("limits.items") as Item[];
  const audience = t.raw("audience.items") as Item[];
  const process = t.raw("process.items") as Item[];
  const facts = t.raw("appointments.facts") as Item[];
  const faqs = t.raw("faq.items") as Faq[];
  const group = city ? regionGroups(locale).find((g) => g.key === regionOf(city).key) : undefined;
  const summaryStyle = { display: "flex", justifyContent: "space-between", alignItems: "center", gap: "24px", padding: "26px 0", minHeight: "44px" } as const;
  const qStyle = { fontSize: "24px", lineHeight: "1.25", fontWeight: "600", color: "#163A5F", transition: "color .3s" } as const;
  const pmStyle = { fontSize: "26px", color: "#8A6508", lineHeight: "1", fontWeight: "300" } as const;
  const ansStyle = { paddingBlock: "0 28px", paddingInline: "0 48px", fontSize: "15.5px", color: "#2B3644" } as const;
  return (
    <>
      <main id="start">
        <section className="lux-host" aria-labelledby="hero-title" style={{ position: "relative", padding: "clamp(56px, 8vw, 112px) 0 clamp(72px, 9vw, 128px)" }}>
          <LuxuryOrnaments />
          <div className="wrap hero-grid">
            <div style={{ display: "flex", flexDirection: "column", gap: "28px", position: "relative", zIndex: "2" }}>
              {/* Main heading per briefing: the business name. The large slogan below keeps its look as the visual headline. */}
              <h1 id="hero-title" className="in eyebrow" style={{ "--d": ".1s", margin: "0", color: "#8A6508", display: "flex", alignItems: "center", gap: "14px" } as CSSProperties}>
                <span className="hair" aria-hidden="true" style={{ "--d": ".2s", display: "inline-block", width: "40px", height: "1px", background: "#D4A017" } as CSSProperties}></span>
                <span>{t("hero.h1", { place })}</span>
              </h1>
              <p className="serif" style={{ margin: "0", fontSize: "clamp(46px, 6.2vw, 88px)", lineHeight: "1.02", fontWeight: "500", color: "#163A5F", letterSpacing: "-.01em" }}>
                <span style={{ display: "block", overflow: "hidden", paddingBottom: ".06em" }}>
                  <span className="ln" style={{ "--d": ".25s", display: "block" } as CSSProperties}>{t("hero.l1")}</span>
                </span>
                {" "}
                <span style={{ display: "block", overflow: "hidden", paddingBottom: ".06em" }}>
                  <span className="ln" style={{ "--d": ".4s", display: "block" } as CSSProperties}>{t("hero.l2")}</span>
                </span>
                {" "}
                <span style={{ display: "block", overflow: "hidden", paddingBottom: ".08em" }}>
                  <span className="ln" style={{ "--d": ".55s", display: "block", fontStyle: "italic", color: "#0E1A28" } as CSSProperties}>{t("hero.l3")}</span>
                </span>
              </p>
              <p className="in" style={{ "--d": ".8s", margin: "0", fontSize: "15px", fontWeight: "600", letterSpacing: ".04em", color: "#163A5F", lineHeight: "1.6" } as CSSProperties}>{t("hero.tagline", { placeArea })}</p>
              <p className="in" style={{ "--d": ".9s", margin: "0", fontSize: "17px", fontWeight: "300", color: "#2B3644", maxWidth: "34em", textWrap: "pretty" } as CSSProperties}>{ct ? ct.intro : t("hero.intro")}</p>
              <div className="in" style={{ "--d": "1.05s", display: "flex", flexWrap: "wrap", gap: "14px", marginTop: "8px" } as CSSProperties}>
                <Link className="btn btn-navy" href="/anfrage">{t("hero.cta")} <span className="arr" aria-hidden="true">→</span></Link>
                <a className="btn btn-line" href="#leistungen">{t("hero.ctaServices")}</a>
              </div>
            </div>
            <div style={{ position: "relative" }}>
              <div className="unveil" style={{ position: "relative", overflow: "hidden", aspectRatio: "5 / 5.4", background: "#E8E1D2" }}>
                <Image src="/images/hero.jpg" alt={t("hero.imgAlt")} fill className="drift" sizes="(max-width: 980px) 100vw, 50vw" style={{ objectFit: "cover", objectPosition: "38% 50%" }} priority />
                {" "}
                <span style={{ position: "absolute", left: "14px", bottom: "12px", fontSize: "10.5px", letterSpacing: ".14em", textTransform: "uppercase", color: "#FFFFFF", background: "rgba(14,26,40,.55)", padding: "3px 8px" }}>{tc("symbol")}</span>
              </div>
              <div className="hframe" aria-hidden="true" style={{ position: "absolute", top: "-18px", insetInlineEnd: "-18px", width: "42%", height: "46%", borderTop: "1px solid #D4A017", borderInlineEnd: "1px solid #D4A017", pointerEvents: "none" }}></div>
              <div className="hero-float in" style={{ "--d": "1.3s", position: "absolute", insetInlineStart: "-56px", bottom: "-48px", maxWidth: "330px", background: "#163A5F", color: "#FFFFFF", padding: "28px 30px", boxShadow: "0 30px 60px -30px rgba(14,26,40,.6)" } as CSSProperties}>
                <div className="eyebrow" style={{ color: "#D4A017", fontSize: "11px" }}>{t("hero.floatEyebrow")}</div>
                <p className="serif" style={{ margin: "8px 0 0", fontSize: "24px", lineHeight: "1.25", fontWeight: "500" }}>{t("hero.floatTitle", { placeArea })}</p>
                <p style={{ margin: "12px 0 0", fontSize: "13px", color: "#C9D3DE" }}>{t("hero.floatNote")}</p>
              </div>
            </div>
          </div>
        </section>
        <ServicesRibbon items={tc.raw("ribbon") as string[]} place={placeArea} />
        <section id="leistungen" aria-labelledby="leistungen-title" style={{ background: "#FFFFFF", padding: "clamp(80px, 10vw, 140px) 0", borderTop: "1px solid #ECE6D8" }}>
          <div className="wrap">
            <div className="rv split" style={{ alignItems: "end", marginBottom: "clamp(48px, 6vw, 80px)" }}>
              <div>
                <div className="eyebrow" style={{ color: "#8A6508", display: "flex", alignItems: "center", gap: "14px" }}>{hair}{t("services.eyebrow")}</div>
                <h2 id="leistungen-title" className="serif" style={{ margin: "18px 0 0", fontSize: "clamp(38px, 4.4vw, 60px)", lineHeight: "1.08", fontWeight: "500", color: "#163A5F" }}>{t("services.title")}</h2>
              </div>
              <p style={{ margin: "0", fontSize: "17px", fontWeight: "300", color: "#2B3644", maxWidth: "36em", textWrap: "pretty" }}>{t("services.text")}</p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(320px, 100%), 1fr))", gap: "clamp(24px, 3vw, 40px)" }}>
              {svc.map(({ key, num }) => (
                <article key={key} className="card rv" style={{ background: "#FAF9F5", display: "flex", flexDirection: "column", border: "1px solid #ECE6D8" }}>
                  <div className="ph" style={{ position: "relative", aspectRatio: "4 / 3" }}>
                    <Image src={cards[key].img} alt={t(`services.${key}.alt`)} fill sizes="(max-width: 980px) 100vw, 400px" style={{ objectFit: "cover", objectPosition: cards[key].pos }} />
                    {" "}
                    <span style={symbolStyle}>{tc("symbol")}</span>
                  </div>
                  <div style={{ padding: "34px 32px 36px", display: "flex", flexDirection: "column", gap: "16px", flexGrow: "1" }}>
                    <div className="serif" aria-hidden="true" style={{ fontSize: "22px", color: "#8A6508", fontStyle: "italic" }}>{num}</div>
                    <h3 className="serif" style={{ margin: "0", fontSize: "31px", lineHeight: "1.12", fontWeight: "600", color: "#163A5F" }}>{t(`services.${key}.title`)}</h3>
                    <p style={{ margin: "0", fontSize: "15.5px", color: "#2B3644" }}>{t(`services.${key}.text`)}</p>
                    <ul style={{ margin: "4px 0 0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "10px", fontSize: "14.5px", color: "#2B3644" }}>
                      {(t.raw(`services.${key}.items`) as string[]).map((item) => (
                        <li key={item} style={{ display: "flex", gap: "12px" }}>{dash}{item}</li>
                      ))}
                    </ul>
                    <div style={{ marginTop: "auto", paddingTop: "18px", borderTop: "1px solid #E4DCCB", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "12px" }}>
                      <span style={{ fontSize: "12.5px", color: "#4A5563" }}>{t(`services.${key}.note`)}</span>
                      <Link className="tlink" href={cards[key].href} aria-label={t(`services.${key}.aria`)}>{tc("learnMore")} <span aria-hidden="true">→</span></Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        {city && ct ? (
          <section aria-labelledby="vorort-title" style={{ background: "#F3EEE4", padding: "clamp(72px, 9vw, 120px) 0", borderTop: "1px solid #E4DCCB" }}>
            <div className="wrap split">
              <div className="rv">
                <div className="eyebrow" style={{ color: "#8A6508", display: "flex", alignItems: "center", gap: "14px" }}>{hair}{t("local.eyebrow")}</div>
                <h2 id="vorort-title" className="serif" style={{ margin: "18px 0 0", fontSize: "clamp(36px, 4vw, 54px)", lineHeight: "1.1", fontWeight: "500", color: "#163A5F" }}>{t("local.title", { city: ct.name, area: ct.area })}</h2>
              </div>
              <div className="rv" style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
                <p style={{ margin: "0", fontSize: "17px", fontWeight: "300", color: "#2B3644", textWrap: "pretty" }}>{ct.local}</p>
                <p style={{ margin: "0", fontSize: "15.5px", color: "#2B3644" }}>{t("local.meet", { city: ct.name })}</p>
                <nav aria-label={t("local.navLabel")} style={{ paddingTop: "18px", borderTop: "1px solid #D9CFBB" }}>
                  <div className="eyebrow" style={{ color: "#4A5563", fontSize: "11px", marginBottom: "12px" }}>{t("local.more", { region: group ? tRegions(group.key) : "" })}</div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 18px", fontSize: "14.5px" }}>
                    {regionOf(city).cantons.includes("ZH") ? <Link href="/" style={{ color: "#163A5F" }}>{tc("zurich")}</Link> : null}
                    {(group?.cities ?? []).filter((c) => c.slug !== city.slug).map((c) => (
                      <Link key={c.slug} href={{ pathname: "/[stadt]", params: { stadt: c.slug } }} style={{ color: "#163A5F" }}>{c.name}</Link>
                    ))}
                  </div>
                </nav>
              </div>
            </div>
          </section>
        ) : null}
        <section aria-labelledby="grenzen-title" style={{ background: "#163A5F", color: "#FFFFFF", padding: "clamp(72px, 9vw, 120px) 0", position: "relative", overflow: "hidden" }}>
          <div aria-hidden="true" style={{ position: "absolute", inset: "24px", border: "1px solid rgba(212,160,23,.22)", pointerEvents: "none" }}></div>
          <div className="wrap split" style={{ position: "relative" }}>
            <div className="rv">
              <div className="eyebrow" style={{ color: "#D4A017" }}>{t("limits.eyebrow")}</div>
              <h2 id="grenzen-title" className="serif" style={{ margin: "18px 0 0", fontSize: "clamp(36px, 4vw, 54px)", lineHeight: "1.1", fontWeight: "500" }}>{t("limits.title")}</h2>
              <p style={{ margin: "22px 0 0", fontSize: "16.5px", fontWeight: "300", color: "#DCE3EB", maxWidth: "30em" }}>{t("limits.text")}</p>
            </div>
            <div className="rv" style={{ display: "flex", flexDirection: "column" }}>
              {limits.map((item, i) => (
                <div key={i} style={{ display: "grid", gridTemplateColumns: "56px minmax(0, 1fr)", gap: "20px", padding: "26px 0", borderTop: "1px solid rgba(255,255,255,.18)", ...(i === limits.length - 1 ? { borderBottom: "1px solid rgba(255,255,255,.18)" } : {}) }}>
                  <span className="serif" aria-hidden="true" style={{ fontSize: "28px", color: "#D4A017", lineHeight: "1", height: "27px", display: "flex", alignItems: "center", justifyContent: "center" }}>{["§", "⁂", "◦"][i]}</span>
                  <div>
                    <h3 style={{ margin: "0", fontSize: "16px", fontWeight: "600", letterSpacing: ".02em" }}>{item.t}</h3>
                    <p style={{ margin: "6px 0 0", fontSize: "15px", color: "#C9D3DE" }}>{item.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section aria-labelledby="fuerwen-title" style={{ padding: "clamp(80px, 10vw, 140px) 0" }}>
          <div className="wrap">
            <div className="rv" style={{ maxWidth: "760px", marginBottom: "clamp(44px, 5vw, 72px)" }}>
              <div className="eyebrow" style={{ color: "#8A6508", display: "flex", alignItems: "center", gap: "14px" }}>{hair}{t("audience.eyebrow")}</div>
              <h2 id="fuerwen-title" className="serif" style={{ margin: "18px 0 0", fontSize: "clamp(38px, 4.4vw, 60px)", lineHeight: "1.08", fontWeight: "500", color: "#163A5F" }}>{t("audience.title", { place })}</h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: "0", borderTop: "1px solid #D9CFBB" }}>
              {audience.map((item) => (
                <div key={item.t} className="rv" style={{ paddingBlock: "32px 36px", paddingInline: "0 28px", display: "flex", flexDirection: "column", gap: "12px" }}>
                  <span className="serif" style={{ fontSize: "18px", color: "#8A6508", fontStyle: "italic" }}>{item.t}</span>
                  <p style={{ margin: "0", fontSize: "15.5px", color: "#2B3644" }}>{item.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section id="ueber-mich" aria-labelledby="about-title" style={{ background: "#F3EEE4", padding: "clamp(80px, 10vw, 140px) 0" }}>
          <div className="wrap split" style={{ alignItems: "center" }}>
            <div className="rv" style={{ position: "relative" }}>
              <div style={{ aspectRatio: "4 / 5", background: "#163A5F", position: "relative", overflow: "hidden", boxShadow: "0 40px 80px -40px rgba(14,26,40,.5)" }}>
                <Image src="/images/randa-portrait-2.jpg" alt={t("about.portraitAlt")} fill sizes="(max-width: 980px) 100vw, 45vw" style={{ objectFit: "cover", objectPosition: "50% 25%" }} />
                <div aria-hidden="true" style={{ position: "absolute", inset: "16px", border: "1px solid rgba(212,160,23,.6)", pointerEvents: "none" }}></div>
                <div aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: "30%", background: "linear-gradient(to top, rgba(14,26,40,.7), rgba(14,26,40,0))", pointerEvents: "none" }}></div>
                <div style={{ position: "absolute", left: "34px", right: "34px", bottom: "30px", display: "flex", flexDirection: "column", gap: "6px" }}>
                  <span className="serif" style={{ fontSize: "26px", lineHeight: "1.1", color: "#FAF9F5", fontWeight: "500" }}>Randa Kale</span>
                  <span className="eyebrow" style={{ color: "#D4A017", fontSize: "11px" }}>Randa Paralegal Services</span>
                </div>
              </div>
            </div>
            <div className="rv" style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
              <div className="eyebrow" style={{ color: "#8A6508", display: "flex", alignItems: "center", gap: "14px" }}>{hair}{t("about.eyebrow")}</div>
              <h2 id="about-title" className="serif" style={{ margin: "0", fontSize: "clamp(38px, 4.4vw, 58px)", lineHeight: "1.08", fontWeight: "500", color: "#163A5F" }}>{t("about.title")}</h2>
              <p style={{ margin: "0", fontSize: "17px", fontWeight: "300", color: "#2B3644", textWrap: "pretty" }}>{t("about.p1", { where: ct ? t("about.whereCity", { city: ct.name }) : t("about.whereHome") })}</p>
              <p style={{ margin: "0", fontSize: "17px", fontWeight: "300", color: "#2B3644", textWrap: "pretty" }}>{t("about.p2")}</p>
              <p style={{ margin: "0", fontSize: "17px", fontWeight: "300", color: "#2B3644", textWrap: "pretty" }}>{t("about.p3")}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                {(["de", "ar", "arc"] as const).map((l) => (
                  <span key={l} style={{ fontSize: "12px", fontWeight: "600", letterSpacing: ".12em", textTransform: "uppercase", color: "#163A5F", border: "1px solid rgba(22,58,95,.3)", padding: "8px 14px" }}>{tc("languages." + l)}</span>
                ))}
              </div>
              <div>
                <Link className="tlink" href="/ueber-mich">{t("about.more")} <span aria-hidden="true">→</span></Link>
              </div>
            </div>
          </div>
        </section>
        <section aria-labelledby="ablauf-title" style={{ background: "#FFFFFF", padding: "clamp(80px, 10vw, 140px) 0" }}>
          <div className="wrap split-r">
            <div className="rv">
              <div className="eyebrow" style={{ color: "#8A6508", display: "flex", alignItems: "center", gap: "14px" }}>{hair}{t("process.eyebrow")}</div>
              <h2 id="ablauf-title" className="serif" style={{ margin: "18px 0 40px", fontSize: "clamp(38px, 4.4vw, 58px)", lineHeight: "1.08", fontWeight: "500", color: "#163A5F" }}>{t("process.title")}</h2>
              <ol style={{ margin: "0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column" }}>
                {process.map((item, i) => (
                  <li key={i} style={{ display: "grid", gridTemplateColumns: "72px minmax(0, 1fr)", gap: "16px", padding: "26px 0", borderTop: "1px solid #E4DCCB", ...(i === process.length - 1 ? { borderBottom: "1px solid #E4DCCB" } : {}) }}>
                    <span className="serif" style={{ fontSize: "40px", lineHeight: "1", color: "#D4A017", fontWeight: "500" }}>{"0" + (i + 1)}</span>
                    <div>
                      <h3 style={{ margin: "0", fontSize: "17px", fontWeight: "600", color: "#163A5F" }}>{item.t}</h3>
                      <p style={{ margin: "6px 0 0", fontSize: "15.5px", color: "#2B3644" }}>{i === 1 ? t("process.items.1.d", { placeArea }) : item.d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="rv order-first-m" style={{ position: "relative" }}>
              <div style={{ position: "relative", overflow: "hidden", aspectRatio: "4 / 5.4" }}>
                <Image src="/images/about.jpg" alt={t("process.imgAlt")} fill className="drift" sizes="(max-width: 980px) 100vw, 50vw" style={{ objectFit: "cover", objectPosition: "50% 40%" }} />
                {" "}
                <span style={symbolStyle}>{tc("symbol")}</span>
              </div>
              <div aria-hidden="true" style={{ position: "absolute", insetInlineStart: "-18px", bottom: "-18px", width: "46%", height: "40%", borderInlineStart: "1px solid #D4A017", borderBottom: "1px solid #D4A017", pointerEvents: "none" }}></div>
            </div>
          </div>
        </section>
        <section aria-labelledby="termin-title" style={{ padding: "clamp(80px, 10vw, 140px) 0" }}>
          <div className="wrap">
            <div className="rv split" style={{ alignItems: "end", marginBottom: "clamp(44px, 5vw, 64px)" }}>
              <div>
                <div className="eyebrow" style={{ color: "#8A6508", display: "flex", alignItems: "center", gap: "14px" }}>{hair}{t("appointments.eyebrow")}</div>
                <h2 id="termin-title" className="serif" style={{ margin: "18px 0 0", fontSize: "clamp(38px, 4.4vw, 58px)", lineHeight: "1.08", fontWeight: "500", color: "#163A5F" }}>{t("appointments.title")}</h2>
              </div>
              <p style={{ margin: "0", fontSize: "17px", fontWeight: "300", color: "#2B3644", maxWidth: "34em" }}>{t("appointments.text")}</p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(340px, 100%), 1fr))", gap: "clamp(20px, 3vw, 32px)" }}>
              <div className="card rv" style={{ background: "#FFFFFF", border: "1px solid #ECE6D8", padding: "40px 36px", display: "flex", flexDirection: "column", gap: "14px" }}>
                <svg aria-hidden="true" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#8A6508" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2.5" y="5" width="14" height="12" rx="1.5"></rect>
                  <path d="M16.5 10l5-3v10l-5-3"></path>
                </svg>
                <h3 className="serif" style={{ margin: "0", fontSize: "30px", fontWeight: "600", color: "#163A5F" }}>{t("appointments.onlineTitle")}</h3>
                <p style={{ margin: "0", fontSize: "15.5px", color: "#2B3644" }}>{t("appointments.onlineText")}</p>
              </div>
              <div className="card rv" style={{ background: "#FFFFFF", border: "1px solid #ECE6D8", padding: "40px 36px", display: "flex", flexDirection: "column", gap: "14px" }}>
                <svg aria-hidden="true" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#8A6508" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"></path>
                  <circle cx="12" cy="9.5" r="2.5"></circle>
                </svg>
                <h3 className="serif" style={{ margin: "0", fontSize: "30px", fontWeight: "600", color: "#163A5F" }}>{t("appointments.inPersonTitle")}</h3>
                <p style={{ margin: "0", fontSize: "15.5px", color: "#2B3644" }}>{t("appointments.inPersonText", { placeArea })}</p>
              </div>
            </div>
            <dl className="rv" style={{ margin: "clamp(28px, 4vw, 44px) 0 0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: "0", borderTop: "1px solid #D9CFBB", borderBottom: "1px solid #D9CFBB" }}>
              {facts.map((f) => (
                <div key={f.t} style={{ paddingBlock: "22px", paddingInline: "0 20px" }}>
                  <dt className="eyebrow" style={{ color: "#4A5563", fontSize: "11px" }}>{f.t}</dt>
                  <dd className="serif" style={{ margin: "6px 0 0", fontSize: "24px", color: "#163A5F", fontWeight: "500" }}>{f.d}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
        <section id="faq" aria-labelledby="faq-title" style={{ background: "#FFFFFF", padding: "clamp(80px, 10vw, 140px) 0", borderTop: "1px solid #ECE6D8" }}>
          <div className="wrap split">
            <div className="rv">
              <div className="eyebrow" style={{ color: "#8A6508", display: "flex", alignItems: "center", gap: "14px" }}>{hair}{t("faq.eyebrow")}</div>
              <h2 id="faq-title" className="serif" style={{ margin: "18px 0 0", fontSize: "clamp(38px, 4.4vw, 58px)", lineHeight: "1.08", fontWeight: "500", color: "#163A5F" }}>{t("faq.title")}</h2>
              <p style={{ margin: "20px 0 0", fontSize: "16px", fontWeight: "300", color: "#2B3644", maxWidth: "26em" }}>{t("faq.text")}</p>
            </div>
            <div className="faq rv" style={{ borderTop: "1px solid #D9CFBB" }}>
              {ct ? (
                <details style={{ borderBottom: "1px solid #D9CFBB" }} open>
                  <summary style={summaryStyle}>
                    <span className="q serif" style={qStyle}>{ct.faq.q}</span>
                    <span className="pm" aria-hidden="true" style={pmStyle}>+</span>
                  </summary>
                  <div className="ans" style={ansStyle}>{ct.faq.a}</div>
                </details>
              ) : null}
              {faqs.map((f, i) => (
                <details key={i} style={{ borderBottom: "1px solid #D9CFBB" }} open={i === 0 ? !city : undefined}>
                  <summary style={summaryStyle}>
                    <span className="q serif" style={qStyle}>{f.q}</span>
                    <span className="pm" aria-hidden="true" style={pmStyle}>+</span>
                  </summary>
                  <div className="ans" style={ansStyle}>
                    {i === 2 ? t.rich("faq.items.2.a", { link: (chunks) => <Link href={{ pathname: "/rechtliche-hinweise", hash: "zahlung" }} style={{ color: "#8A6508" }}>{chunks}</Link> }) : f.a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
        <section className="lux-host" id="anfrage" aria-labelledby="cta-title" style={{ background: "#F3EEE4", padding: "clamp(88px, 11vw, 150px) 0", position: "relative", overflow: "hidden", borderTop: "1px solid #E4DCCB" }}>
          <LuxuryOrnaments />
          <div aria-hidden="true" style={{ position: "absolute", left: "50%", top: "0", width: "1px", height: "72px", background: "linear-gradient(#D4A017, rgba(212,160,23,0))" }}></div>
          <div className="wrap rv" style={{ maxWidth: "920px", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: "24px" }}>
            <div className="eyebrow" style={{ color: "#8A6508" }}>{tc("intake")}</div>
            <h2 id="cta-title" className="serif" style={{ margin: "0", fontSize: "clamp(42px, 5.4vw, 76px)", lineHeight: "1.04", fontWeight: "500", color: "#163A5F" }}>{t.rich("cta.title", { em })}</h2>
            <p style={{ margin: "0", fontSize: "17px", fontWeight: "300", color: "#2B3644", maxWidth: "36em" }}>{t("cta.text")}</p>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "14px", marginTop: "10px" }}>
              <Link className="btn btn-navy" href="/anfrage" aria-describedby="cta-proto">{tc("startRequest")} <span className="arr" aria-hidden="true">→</span></Link>
              <CallCta className="btn btn-line" describedBy="cta-proto" />
              <WhatsAppCta className="btn btn-line" describedBy="cta-proto" />
            </div>
            {site.showDemoNotices ? (
              <p id="cta-proto" style={{ margin: "0", fontSize: "12px", color: "#4A5563" }}>{tc("demoNotice")}</p>
            ) : null}
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "12px 36px", marginTop: "18px", paddingTop: "26px", borderTop: "1px solid #D9CFBB", fontSize: "14px", color: "#2B3644" }}>
              <span>{tc("phone")} <ContactValue kind="phone" /></span>
              <span>{tc("email")} <ContactValue kind="email" /></span>
              {site.contact.whatsapp ? <span>{tc("whatsapp")} <a href={whatsappHref() ?? undefined} target="_blank" rel="noopener noreferrer" style={{ color: "#8A6508" }} dir="ltr">{site.contact.whatsapp}</a></span> : null}
              <span>{placeArea}</span>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
