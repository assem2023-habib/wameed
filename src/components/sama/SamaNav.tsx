import { useEffect, useState } from "react";

import type { SamaContent } from "../../content/sama/sama.types";
import { CatSLogo } from "./CatSLogo";
import { SamaButton } from "./SamaButton";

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
  const [light, setLight] = useState(false);
  const { nav } = content;

  useEffect(() => {
    const read = () => {
      setClear(window.scrollY > 8);
      setLight(document.documentElement.dataset.theme === "light");
    };
    read();
    window.addEventListener("scroll", read, { passive: true });
    return () => window.removeEventListener("scroll", read);
  }, []);

  const toggleTheme = () => {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    setLight(next === "light");
    try {
      localStorage.setItem("wameed-theme", next);
    } catch {
      /* التخزين محجوب: يبقى الثيم للجلسة */
    }
  };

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

          <button
            className="s-theme"
            type="button"
            onClick={toggleTheme}
            aria-label={nav.theme.switchLabel}
            aria-pressed={light}
          >
            <svg className="sun" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
            <svg className="moon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
            </svg>
          </button>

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
