import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";

import type { SamaContent, SamaThemeId } from "../../content/sama/sama.types";
import { SAMA_THEME_KEY, SAMA_THEMES, isSamaThemeId } from "../../content/sama/samaThemes";

const MENU_ID = "s-theme-menu";
const ANIM_CLASS = "theme-anim";

/** المظهر الفعلي: اختيار ساما المحفوظ، ثم السمة المطبّقة، ثم وضع الموقع. */
function readTheme(): SamaThemeId {
  if (typeof document === "undefined") return "neon";
  const html = document.documentElement;
  try {
    const stored = localStorage.getItem(SAMA_THEME_KEY);
    if (isSamaThemeId(stored)) return stored;
  } catch {
    /* التخزين محجوب: نكمل بالسمة الحالية */
  }
  if (isSamaThemeId(html.dataset.sTheme)) return html.dataset.sTheme;
  return html.dataset.theme === "light" ? "light" : "neon";
}

/**
 * زر لوحة الألوان وقائمة المظاهر الثمانية: معاينة بلون كل مظهر، اختيار فوري،
 * حفظ في sama-theme، وإغلاق بالنقر خارجها أو Escape مع إعادة التركيز للزر.
 */
export function SamaThemePicker({ content }: { content: SamaContent }) {
  const { themePicker: text } = content.nav;
  const [theme, setTheme] = useState<SamaThemeId>("neon");
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const initial = readTheme();
    setTheme(initial);
    document.documentElement.dataset.sTheme = initial;
  }, []);

  const choose = (id: SamaThemeId) => {
    const html = document.documentElement;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      html.classList.add(ANIM_CLASS);
      window.setTimeout(() => html.classList.remove(ANIM_CLASS), 600);
    }
    html.dataset.sTheme = id;
    setTheme(id);
    try {
      localStorage.setItem(SAMA_THEME_KEY, id);
    } catch {
      /* التخزين محجوب: يبقى المظهر لهذه الجلسة */
    }
  };

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (menu.current?.contains(target) || button.current?.contains(target)) return;
      setOpen(false);
    };

    const onEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onEscape);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onEscape);
    };
  }, [open]);

  // عند الفتح ينتقل التركيز إلى المظهر الحالي، كما في التوثيق.
  useEffect(() => {
    if (!open) return;
    menu.current?.querySelector<HTMLElement>('.s-theme-opt[aria-checked="true"]')?.focus();
  }, [open]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const options = Array.from(menu.current?.querySelectorAll<HTMLElement>(".s-theme-opt") ?? []);
    const index = options.indexOf(document.activeElement as HTMLElement);
    if (index < 0) return;

    const rtl = getComputedStyle(document.documentElement).direction === "rtl";
    let next = index;

    if (event.key === "ArrowLeft") next = index + (rtl ? 1 : -1);
    else if (event.key === "ArrowRight") next = index + (rtl ? -1 : 1);
    else if (event.key === "ArrowDown") next = index + 2;
    else if (event.key === "ArrowUp") next = index - 2;
    else return;

    event.preventDefault();
    // أسهم القائمة لا تُحرّك شاشات البورتفوليو.
    event.stopPropagation();
    const count = options.length;
    const target = (next + count) % count;
    options[target]?.focus();
  };

  return (
    <div className="s-theme-wrap">
      <button
        ref={button}
        className="s-theme"
        type="button"
        aria-label={text.label}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={MENU_ID}
        onClick={() => setOpen((value) => !value)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3a9 9 0 1 0 0 18h1.4a2.1 2.1 0 0 0 0-4.2h-.3a1.9 1.9 0 0 1 0-3.8h3.3A4.6 4.6 0 0 0 21 8.4C21 5.3 17 3 12 3z" />
          <circle cx="7.8" cy="10" r="1.15" />
          <circle cx="12" cy="7.4" r="1.15" />
          <circle cx="16.2" cy="10" r="1.15" />
        </svg>
      </button>

      <div
        ref={menu}
        id={MENU_ID}
        className={`s-theme-menu${open ? " open" : ""}`}
        role="dialog"
        aria-label={text.title}
      >
        <h4>{text.title}</h4>
        <div className="s-theme-grid" role="radiogroup" aria-label={text.title} onKeyDown={onKeyDown}>
          {SAMA_THEMES.map(({ id, preview }) => (
            <button
              key={id}
              className="s-theme-opt"
              type="button"
              role="radio"
              aria-checked={theme === id}
              data-theme-id={id}
              style={
                {
                  "--p-ink": preview.ink,
                  "--p-a": preview.accent,
                  "--p-b": preview.accent2,
                } as CSSProperties
              }
              onClick={() => choose(id)}
            >
              <i aria-hidden="true" />
              <span>{text.options[id]}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
