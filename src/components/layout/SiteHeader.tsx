import { useEffect, useRef, useState } from "react";

import { Icon } from "../ui/Icon";
import { BrandLockup } from "./BrandMark";
import { ThemeToggle } from "./ThemeToggle";
import { useButtonFill } from "../motion/useButtonFill";

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

interface SiteHeaderProps {
  brand: string;
  nav: NavItem[];
  cta: { label: string; href: string };
  /** رابط التبديل إلى اللغة الأخرى وتسميته بلغة الصفحة الحالية. */
  language: { label: string; href: string; lang: string };
  controls: { menu: string; light: string; dark: string };
}

export function SiteHeader({ brand, nav, cta, language, controls }: SiteHeaderProps) {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const ctaButton = useButtonFill<HTMLAnchorElement>();

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const navLink =
    "text-[15px] text-muted transition-colors hover:text-accent focus-visible:text-accent";

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/70 bg-canvas/85 backdrop-blur-xl">
      <div className="mx-auto grid h-20 w-full max-w-7xl grid-cols-[1fr_auto] items-center gap-4 px-6 lg:grid-cols-[1fr_auto_1fr]">
        <a
          href="#top"
          className="justify-self-start rounded-brand focus-visible:outline-2"
          aria-label={brand}
        >
          <BrandLockup name={brand} />
        </a>

        <nav
          aria-label={brand}
          className="hidden items-center gap-5 justify-self-center lg:flex"
        >
          {nav.map((item) => (
            <a key={item.id} href={item.href} className={navLink}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 justify-self-end">
          <a
            ref={ctaButton}
            href={cta.href}
            className="relative isolate hidden items-center justify-center overflow-hidden rounded-full bg-accent px-6 py-2.5 text-sm font-bold text-accent-ink shadow-[0_0_20px_var(--accent-glow)] transition-all hover:brightness-110 hover:shadow-[0_0_30px_var(--accent-glow)] active:scale-[0.98] sm:inline-flex"
          >
            <span aria-hidden="true" className="btn-fill" />
            {cta.label}
          </a>

          <a
            href={language.href}
            hrefLang={language.lang}
            lang={language.lang}
            title={language.label}
            aria-label={language.label}
            className="inline-flex h-10 items-center gap-1.5 rounded-full border border-line/80 px-3 text-ink/80 transition-colors hover:border-accent/70 hover:text-accent"
          >
            <Icon name="globe" className="h-4 w-4" />
            <span
              dir="ltr"
              className="font-mono text-[10px] font-bold uppercase tracking-[0.12em]"
            >
              {language.lang}
            </span>
          </a>

          <ThemeToggle labels={{ light: controls.light, dark: controls.dark }} />

          <button
            ref={menuButton}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={controls.menu}
            onClick={() => setOpen((value) => !value)}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-200 lg:hidden ${
              open
                ? "border-accent/70 bg-panel-soft text-accent"
                : "border-line/80 text-ink hover:border-accent/70 hover:text-accent"
            }`}
          >
            <span className="burger" data-open={open} aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>

      {/*
        تبقى القائمة مركّبة حتى تُغلق بحركة، لا تختفي فجأة.
        صف الشبكة ينتقل من 0fr إلى 1fr فيتحرّك الارتفاع بسلاسة،
        وinert يمنع الوصول إلى روابطها وهي مغلقة.
      */}
      <div
        id="mobile-nav"
        aria-hidden={!open}
        inert={!open}
        className={`grid overflow-hidden bg-canvas/95 backdrop-blur-xl transition-[grid-template-rows,opacity] duration-300 ease-out lg:hidden ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <div
            className={`border-t border-line/70 px-6 pb-6 pt-3 transition-transform duration-300 ease-out ${
              open ? "translate-y-0" : "-translate-y-3"
            }`}
          >
            <a
              href={language.href}
              hrefLang={language.lang}
              lang={language.lang}
              className="mb-2 inline-flex w-fit rounded-full border border-line/80 px-4 py-1.5 text-xs font-bold text-accent"
            >
              {language.label}
            </a>

            <nav className="flex flex-col">
              {nav.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-line/50 py-3 text-base text-ink last:border-b-0 hover:text-accent"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <a
              href={cta.href}
              onClick={() => setOpen(false)}
              className="mt-4 flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-bold text-accent-ink"
            >
              {cta.label}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
