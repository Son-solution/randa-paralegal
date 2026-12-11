import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import CookieSettingsLink from "@/components/consent/CookieSettingsLink";
import CitiesMenu from "./CitiesMenu";
import { routes, services } from "@/config/navigation";
import { site } from "@/config/site";
import { regionGroups } from "@/content/cities";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

const labelStyle = {
  color: "#D4A017",
  fontSize: "11px",
  paddingBottom: "12px",
  marginBottom: "4px",
  borderBottom: "1px solid rgba(212,160,23,.3)",
} as const;

const navStyle = { display: "flex", flexDirection: "column", gap: "12px", fontSize: "14px" } as const;

type LegalHref = "/impressum" | "/datenschutz" | "/cookie-richtlinie" | "/rechtliche-hinweise";

function LegalItem({ href, label, pending }: { href: string | null; label: string; pending: string }) {
  return href ? (
    <Link className="flink" href={href as LegalHref}>
      {label}
    </Link>
  ) : (
    // Page not written yet: shown as plain text (as in the prototype), not as a link.
    <span className="flink" title={pending}>
      {label}
    </span>
  );
}

/** Deep-navy footer with the high-contrast logo variant. */
export default function Footer() {
  const t = useTranslations("Footer");
  const tc = useTranslations("Common");
  const locale = useLocale() as Locale;
  return (
    <footer style={{ background: "#163A5F", color: "#DCE3EB", padding: "clamp(64px, 8vw, 96px) 0 32px", position: "relative" }}>
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 0,
          height: "1px",
          background: "linear-gradient(90deg, rgba(212,160,23,0), rgba(212,160,23,.8) 50%, rgba(212,160,23,0))",
        }}
      ></div>
      <div className="wrap" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(200px, 100%), 1fr))", gap: "44px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <Link
            href={routes.home}
            aria-label={t("logoLabel")}
            style={{ display: "block", lineHeight: 0, alignSelf: "flex-start" }}
          >
            <Image
              src="/logo/randa-logo-footer.webp"
              alt="Randa Paralegal Services"
              width={820}
              height={230}
              style={{ width: "250px", height: "auto", display: "block" }}
            />
          </Link>
          <p className="serif" style={{ margin: 0, fontSize: "21px", fontStyle: "italic", color: "#FAF9F5", lineHeight: 1.35 }}>
            {t("sloganA")}
            <br />
            {t("sloganB")}
          </p>
        </div>
        <nav aria-label={t("services")} style={navStyle}>
          <span className="eyebrow" style={labelStyle}>
            {t("services")}
          </span>
          {services.map((s) => (
            <Link key={s.key} className="flink" href={s.href}>
              {tc("serviceTitles." + s.key)}
            </Link>
          ))}
        </nav>
        <nav aria-label={t("pages")} style={navStyle}>
          <span className="eyebrow" style={labelStyle}>
            {t("pages")}
          </span>
          <Link className="flink" href={routes.home}>
            {t("home")}
          </Link>
          <Link className="flink" href={routes.about}>
            {t("about")}
          </Link>
          <Link className="flink" href={routes.intake}>
            {t("intake")}
          </Link>
          <Link className="flink" href={{ pathname: routes.home, hash: "faq" }}>
            {t("faq")}
          </Link>
          <Link className="flink" href={routes.contact}>
            {t("contact")}
          </Link>
          <CitiesMenu groups={regionGroups(locale)} />
        </nav>
        <nav aria-label={t("legal")} style={navStyle}>
          <span className="eyebrow" style={labelStyle}>
            {t("legal")}
          </span>
          <LegalItem href={site.legal.impressum} label={t("impressum")} pending={t("pagePending")} />
          <LegalItem href={site.legal.datenschutz} label={t("datenschutz")} pending={t("pagePending")} />
          <LegalItem href={site.legal.cookies} label={t("cookies")} pending={t("pagePending")} />
          {site.analytics.gaId ? <CookieSettingsLink /> : null}
          <LegalItem href={site.legal.agb} label={t("agb")} pending={t("pagePending")} />
        </nav>
      </div>
      <div className="wrap" style={{ marginTop: "56px" }}>
        <div
          style={{
            paddingTop: "24px",
            borderTop: "1px solid rgba(255,255,255,.16)",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            gap: "12px 32px",
            fontSize: "12.5px",
            color: "#C9D3DE",
          }}
        >
          <span style={{ maxWidth: "46em" }}>{t("disclaimer")}</span>
          <span>{t("copyright", { year: new Date().getFullYear() })}</span>
        </div>
      </div>
      {/* Layer for the ambient glow and gold dust (ambient.css) */}
      <div className="amb-footer-fx" aria-hidden="true"></div>
    </footer>
  );
}
