import type { ReactNode } from "react";
import type { PageKey } from "@/config/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { localePath, type Href } from "@/lib/seo";
import Footer from "./Footer";
import Header from "./Header";
import PrototypeBar from "./PrototypeBar";
import ScrollReveal from "./ScrollReveal";
import AmbientMotion from "./AmbientMotion";
import CallButton from "./CallButton";
import WhatsAppButton from "./WhatsAppButton";

const pageClass: Record<PageKey, string> = {
  home: "page-home",
  about: "page-about",
  admin: "page-admin",
  youth: "page-youth",
  interp: "page-interp",
  intake: "page-intake",
  // Kontakt and Rechtliche Hinweise use the "Über mich" page styles (breadcrumb, buttons, breakpoints).
  contact: "page-about",
  legal: "page-about",
  none: "page-about",
  // City landing pages reuse the home page layout.
  city: "page-home",
};

type Props = {
  page: PageKey;
  children: ReactNode;
  /** The floating WhatsApp and call buttons are hidden on the form page so they never cover form controls. */
  showCallButton?: boolean;
  /** Internal route of the page (e.g. "/ueber-mich"); the language switcher links to it in every language. Defaults to the home page. */
  href?: Href;
};

/**
 * Common frame for every page: prototype notice, sticky header, content, footer and
 * the floating WhatsApp and call buttons. The `.page-*` wrapper scopes the few page-specific
 * styles in globals.css; `.motion` enables the (reduced-motion aware) animations.
 */
export default function SiteShell({ page, children, showCallButton = true, href = "/" }: Props) {
  const langLinks = Object.fromEntries(routing.locales.map((l) => [l, localePath(l, href)])) as Record<Locale, string>;
  return (
    <div className={pageClass[page]}>
      <div
        className="motion"
        style={{
          fontFamily: "var(--font-sans)",
          color: "#0E1A28",
          background: "#FAF9F5",
          fontSize: "16px",
          lineHeight: 1.7,
          fontWeight: 400,
          overflowX: "clip",
        }}
      >
        <PrototypeBar />
        <Header current={page} langLinks={langLinks} />
        {children}
        {/* Continuous ambient animations – remove this line to switch them all off */}
        <AmbientMotion />
        <Footer />
        {showCallButton ? (
          <>
            <WhatsAppButton />
            <CallButton />
          </>
        ) : null}
        <ScrollReveal />
      </div>
    </div>
  );
}
