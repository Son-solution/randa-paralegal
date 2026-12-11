"use client";

import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { useLocale, useTranslations } from "next-intl";
import { hrefLang, routing, type Locale } from "@/i18n/routing";

type Props = {
  /** URL of the current page in every language, computed on the server (SiteShell). */
  links: Record<Locale, string>;
  /** "bar": compact trigger in the desktop header, the list floats below it; "list": in the mobile menu, the list opens in place. */
  variant: "bar" | "list";
  onNavigate?: () => void;
};

/**
 * Language selector: globe + current language code + chevron; opens a small list (Deutsch, English, العربية).
 * Stays on the same page (same city on city pages). The options are plain links to the final URL of each
 * language (German without prefix, no redirect) and are always in the HTML, so search engines can follow
 * them; a full page load on purpose, because the language changes <html lang dir> and the fonts.
 * Disclosure pattern: button with aria-expanded; arrow keys, Home/End, Escape; closes on outside click.
 */
export default function LanguageSwitcher({ links, variant, onNavigate }: Props) {
  const t = useTranslations("Switcher");
  const locale = useLocale() as Locale;
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listId = useId();

  const items = () => Array.from(rootRef.current?.querySelectorAll<HTMLAnchorElement>(".lang-opt") ?? []);
  const focusItem = (i: number, retry = 2) => {
    const list = items();
    if (!list.length) return;
    const el = list[(i + list.length) % list.length];
    el.focus();
    // Fallback: if the panel was not yet visible this frame, try again on the next one.
    if (document.activeElement !== el && retry > 0) requestAnimationFrame(() => focusItem(i, retry - 1));
  };
  const currentIndex = routing.locales.indexOf(locale);

  const close = useCallback((returnFocus = false) => {
    setOpen(false);
    if (returnFocus) buttonRef.current?.focus();
  }, []);

  // Keyboard opening: move focus into the list once it is rendered open (links are unfocusable while closed).
  const pendingFocus = useRef<number | null>(null);
  useEffect(() => {
    if (open && pendingFocus.current !== null) {
      focusItem(pendingFocus.current);
      pendingFocus.current = null;
    }
  });

  // Outside click / tap closes the list.
  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) close();
    };
    document.addEventListener("pointerdown", onPointer);
    return () => document.removeEventListener("pointerdown", onPointer);
  }, [open, close]);

  const onButtonKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const target = e.key === "ArrowDown" ? currentIndex : routing.locales.length - 1;
      if (open) focusItem(target);
      else {
        pendingFocus.current = target;
        setOpen(true);
      }
    } else if (e.key === "Escape" && open) {
      // Only close the language list (in the mobile menu, a second Escape then closes the menu).
      e.preventDefault();
      e.stopPropagation();
      e.nativeEvent.stopImmediatePropagation();
      close();
    }
  };

  const onListKey = (e: KeyboardEvent<HTMLUListElement>) => {
    const list = items();
    const i = list.indexOf(document.activeElement as HTMLAnchorElement);
    if (e.key === "ArrowDown") { e.preventDefault(); focusItem(i + 1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); focusItem(i - 1); }
    else if (e.key === "Home") { e.preventDefault(); focusItem(0); }
    else if (e.key === "End") { e.preventDefault(); focusItem(list.length - 1); }
    else if (e.key === "Escape") {
      // Only close the language list; React listens on the document (App Router), like the mobile menu.
      e.preventDefault();
      e.stopPropagation();
      e.nativeEvent.stopImmediatePropagation();
      close(true);
    }
    else if (e.key === "Tab") close();
  };

  return (
    <div ref={rootRef} className={`lang lang-${variant}${open ? " is-open" : ""}`}>
      <button
        ref={buttonRef}
        type="button"
        className="lang-btn"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={onButtonKey}
      >
        <svg className="lang-globe" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z" />
        </svg>
        <span className="lang-code">{t("short." + locale)}</span>
        <span className="sr">
          {" – "}
          {t("label")}. {t("current", { language: t("names." + locale) })}
        </span>
        <svg className="lang-chev" viewBox="0 0 10 6" width="9" height="6" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
          <path d="M1 1l4 4 4-4" />
        </svg>
      </button>

      <div className="lang-pop">
        <nav aria-label={t("label")}>
          <ul id={listId} className="lang-menu" onKeyDown={onListKey}>
            {routing.locales.map((l) => {
              const current = l === locale;
              return (
                <li key={l}>
                  <a
                    href={links[l]}
                    lang={l === "de" ? "de-CH" : l}
                    hrefLang={hrefLang[l]}
                    className={`lang-opt lang-link${current ? " is-current" : ""}`}
                    aria-current={current ? "true" : undefined}
                    tabIndex={open ? 0 : -1}
                    onClick={() => {
                      setOpen(false);
                      onNavigate?.();
                    }}
                  >
                    <span className="lang-name" dir={l === "ar" ? "rtl" : "ltr"}>
                      {t("names." + l)}
                    </span>
                    <svg className="lang-check" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                      <path d="M3.5 8.5l3 3 6-7" />
                    </svg>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </div>
  );
}
