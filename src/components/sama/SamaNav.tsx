import { useEffect, useState } from "react";

import type { SamaContent } from "../../content/sama/sama.types";
import { CatSLogo } from "./CatSLogo";
import { SamaButton } from "./SamaButton";
import { SamaThemePicker } from "./SamaThemePicker";

/** ترويسة ساما: شعار Cat S، روابط اللوحات، نقاط التنقل، ومبدّلا اللغة والثيم. */
export function SamaNav({
  content,
  index,
  onGo,
}: {
  content: SamaContent;
  index: number;
  onGo: (target: number) => void;
}) {
  const [clear, setClear] = useState(false);
  const { nav } = content;

  useEffect(() => {
    const read = () => setClear(window.scrollY > 8);
    read();
    window.addEventListener("scroll", read, { passive: true });
    return () => window.removeEventListener("scroll", read);
  }, []);

  const languageHref = content.locale === "ar" ? "/en/sama/" : "/sama/";

  return (
    <>
      <header className={`s-nav${clear ? " is-clear" : ""}`}>
        <button className="s-logo" type="button" onClick={() => onGo(0)} aria-label={nav.brand}>
          <CatSLogo className="s-logo-mark" />
          <span>
            {nav.brand}
            <small>{nav.brandSub}</small>
          </span>
        </button>

        <nav className="s-links" aria-label={nav.brand}>
          {nav.items.map((item, i) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onGo(i)}
              aria-current={index === i ? "true" : undefined}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="s-nav-end">
          <a className="s-lang" href={languageHref} hrefLang={content.locale === "ar" ? "en" : "ar"}>
            {nav.language.short}
          </a>

          <SamaThemePicker content={content} />

          <SamaButton
            label={nav.cta}
            href={`mailto:${content.email}`}
            icon={
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 6h16v12H4z" />
                <path d="m4 7 8 6 8-6" />
              </svg>
            }
          />
        </div>
      </header>

      <div className="s-dots" aria-label={nav.brand}>
        {nav.items.map((item, i) => (
          <button
            key={item.id}
            className="s-dot"
            type="button"
            aria-label={item.label}
            aria-current={index === i ? "true" : undefined}
            onClick={() => onGo(i)}
          />
        ))}
      </div>
    </>
  );
}
