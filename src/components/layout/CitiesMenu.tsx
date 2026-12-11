"use client";

import { useParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import type { RegionGroup } from "@/content/cities";
import { Link, usePathname } from "@/i18n/navigation";

/**
 * Footer entry "Standorte": opens a floating list with links to the city pages.
 * The links stay in the markup while the list is closed, so search engines can follow them.
 * Closes with Escape, an outside click or after navigation.
 * City and region names come translated from the server (Footer), so no city texts are shipped to the browser.
 */
export default function CitiesMenu({ groups }: { groups: RegionGroup[] }) {
  const t = useTranslations("Footer");
  const tr = useTranslations("Regions");
  const tc = useTranslations("Common");
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const current = useParams<{ stadt?: string }>().stadt;

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      btn.current?.focus();
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={wrap} className="cities">
      <button
        ref={btn}
        className="flink cities-btn"
        type="button"
        aria-expanded={open}
        aria-controls="cities-panel"
        onClick={() => setOpen((v) => !v)}
      >
        {t("cities")}
        <svg className="chev" aria-hidden="true" width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.4">
          <path d="M2 3.5l3 3 3-3" />
        </svg>
      </button>
      <div id="cities-panel" className={`cities-panel${open ? " is-open" : ""}`}>
        <div className="eyebrow cities-title">{t("citiesTitle")}</div>
        <div className="cities-scroll">
          {groups.map((r, i) => (
            <div key={r.key} className="cities-region">
              <div className="cities-region-title">{tr(r.key)}</div>
              <ul>
                {i === 0 ? (
                  <li>
                    <Link className="flink" href="/">
                      {tc("zurich")}
                    </Link>
                  </li>
                ) : null}
                {r.cities.map((c) => (
                  <li key={c.slug}>
                    <Link className="flink" href={{ pathname: "/[stadt]", params: { stadt: c.slug } }} aria-current={current === c.slug ? "page" : undefined}>
                      {c.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
