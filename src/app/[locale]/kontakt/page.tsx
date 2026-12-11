import type { Metadata } from "next";
import { Fragment, type CSSProperties } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import SiteShell from "@/components/layout/SiteShell";
import LuxuryOrnaments from "@/components/ui/LuxuryOrnaments";
import ContactValue from "@/components/ui/ContactValue";
import CallCta from "@/components/ui/CallCta";
import WhatsAppCta from "@/components/ui/WhatsAppCta";
import MapEmbed from "@/components/ui/MapEmbed";
import { Crumb, inkEm } from "@/components/ui/PageParts";
import { routes } from "@/config/navigation";
import { site, whatsappHref } from "@/config/site";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: Locale }> };

// Only confirmed facts: phone, e-mail, WhatsApp and address show "[folgt]" until set in src/config/site.ts.
// Anfahrt and the Google Maps links come from the client briefing.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Meta" });
  return pageMetadata({ locale, href: routes.contact, title: t("contact.title"), description: t("contact.description") });
}

const subStyle = { margin: "0 0 6px", fontSize: "16px", fontWeight: 600, color: "#163A5F" } as const;
const textStyle = { margin: 0, fontSize: "15.5px", color: "#2B3644" } as const;

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Contact");
  const tc = await getTranslations("Common");
  const address = site.contact.address;
  const waHref = whatsappHref();
  const routeHref = address ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address.join(", "))}` : null;
  return (
    <SiteShell page="contact" href={routes.contact}>
      <main>
        <section className="lux-host" aria-labelledby="page-title" style={{ padding: "clamp(36px, 5vw, 56px) 0 clamp(80px, 10vw, 130px)" }}>
          <LuxuryOrnaments />
          <div className="wrap">
            <Crumb current={t("crumb")} marginBottom="clamp(36px, 5vw, 64px)" />
            <div className="split">
              <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
                <div className="in eyebrow" style={{ "--d": ".05s", color: "#8A6508", display: "flex", alignItems: "center", gap: "14px" } as CSSProperties}><span className="hair" aria-hidden="true" style={{ "--d": ".15s", display: "inline-block", width: "40px", height: "1px", background: "#D4A017" } as CSSProperties}></span>{t("eyebrow")}</div>
                <h1 id="page-title" className="in serif" style={{ "--d": ".15s", margin: "0", fontSize: "clamp(44px, 5.6vw, 78px)", lineHeight: "1.02", fontWeight: "500", color: "#163A5F" } as CSSProperties}>{t.rich("title", { em: inkEm })}</h1>
                <p className="in" style={{ "--d": ".3s", margin: "0", fontSize: "17px", fontWeight: "300", color: "#2B3644", maxWidth: "34em" } as CSSProperties}>{t("intro")}</p>
                <div className="in" style={{ "--d": ".4s", display: "flex", flexWrap: "wrap", gap: "14px", marginTop: "6px" } as CSSProperties}>
                  <Link className="btn btn-navy" href={routes.intake} aria-describedby={site.showDemoNotices ? "contact-proto" : undefined}>{t("cta")} <span className="arr" aria-hidden="true">→</span></Link>
                  <CallCta className="btn btn-line" describedBy={site.showDemoNotices ? "contact-proto" : undefined} />
                  <WhatsAppCta className="btn btn-line" describedBy={site.showDemoNotices ? "contact-proto" : undefined} />
                </div>
                {site.showDemoNotices ? (
                  <p id="contact-proto" style={{ margin: "0", fontSize: "12px", color: "#4A5563" }}>{tc("demoNotice")}</p>
                ) : null}
              </div>
              <div className="in" style={{ "--d": ".45s" } as CSSProperties}>
                <dl style={{ margin: "0", borderTop: "1px solid #D9CFBB" }}>
                  <div className="kv">
                    <dt>{t("phone")}</dt>
                    <dd><ContactValue kind="phone" /></dd>
                  </div>
                  <div className="kv">
                    <dt>{t("email")}</dt>
                    <dd><ContactValue kind="email" /></dd>
                  </div>
                  <div className="kv">
                    <dt>{t("whatsapp")}</dt>
                    <dd>{waHref ? <a href={waHref} target="_blank" rel="noopener noreferrer" style={{ color: "#8A6508" }} dir="ltr">{site.contact.whatsapp}</a> : <span style={{ color: "#8A6508" }}>{tc("pending")}</span>}</dd>
                  </div>
                  <div className="kv">
                    <dt>{t("languages")}</dt>
                    <dd>{[tc("languages.de"), tc("languages.ar"), tc("languages.arc")].join(" · ")}</dd>
                  </div>
                  <div className="kv">
                    <dt>{t("appointments")}</dt>
                    <dd>{t("appointmentsText")}</dd>
                  </div>
                  <div className="kv">
                    <dt>{t("prices")}</dt>
                    <dd>{t.rich("pricesText", { link: (chunks) => <Link href={{ pathname: routes.legal, hash: "stornierung" }} style={{ color: "#8A6508" }}>{chunks}</Link> })}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </section>
        <section aria-labelledby="standort-title" style={{ background: "#F3EEE4", padding: "clamp(72px, 9vw, 120px) 0", borderTop: "1px solid #E4DCCB" }}>
          <div className="wrap split" style={{ alignItems: "start" }}>
            <div className="rv" style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              <div className="eyebrow" style={{ color: "#8A6508", display: "flex", alignItems: "center", gap: "14px" }}><span aria-hidden="true" style={{ display: "inline-block", width: "40px", height: "1px", background: "#D4A017" }}></span>{t("location")}</div>
              <h2 id="standort-title" className="serif" style={{ margin: "0", fontSize: "clamp(38px, 4.4vw, 58px)", lineHeight: "1.08", fontWeight: "500", color: "#163A5F" }}>{t("region")}</h2>
            </div>
            <div className="rv" style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <div>
                <h3 style={subStyle}>{t("address")}</h3>
                <p style={textStyle}>{address ? address.map((line, i) => <Fragment key={line}>{i > 0 ? <br /> : null}<bdi>{line}</bdi></Fragment>) : <span style={{ color: "#8A6508" }}>{t("addressPending")}</span>}</p>
              </div>
              {address && routeHref ? (
                <>
                  <div>
                    <a className="btn btn-navy" href={routeHref} target="_blank" rel="noopener noreferrer" style={{ whiteSpace: "normal", textAlign: "center" }}>{t("route")} <span className="arr" aria-hidden="true">→</span></a>
                  </div>
                  <MapEmbed query={address.join(", ")} />
                </>
              ) : null}
              <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                <h3 style={{ ...subStyle, margin: 0 }}>{t("directions")}</h3>
                <div>
                  <h4 style={{ ...subStyle, fontSize: "15px" }}>{t("transitTitle")}</h4>
                  <p style={textStyle}>{t("transitText")}</p>
                </div>
                <div>
                  <h4 style={{ ...subStyle, fontSize: "15px" }}>{t("carTitle")}</h4>
                  <p style={textStyle}>{t("carText")}</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
