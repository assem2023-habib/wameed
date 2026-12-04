import { useEffect, useRef } from "react";

export interface SectionMarker {
  id: string;
  label: string;
}

/**
 * نقاط تقدم جانبية لكل قسم (تُخفى تحت 1024px) ووميض نيون يعبر الشاشة
 * عند كل تغيّر في القسم الحالي، كما في توثيق Stacking Sections.
 */
export function SectionProgress({
  items,
  active,
}: {
  items: SectionMarker[];
  active: string;
}) {
  const flash = useRef<HTMLDivElement>(null);
  const previous = useRef(active);

  useEffect(() => {
    if (previous.current === active) return;
    previous.current = active;

    const node = flash.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    node.classList.remove("go");
    void node.offsetWidth;
    node.classList.add("go");
  }, [active]);

  const goTo = (id: string) => {
    const panel = document.getElementById(`${id}-panel`) ?? document.getElementById(id);
    if (!panel) return;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: panel.getBoundingClientRect().top + window.scrollY,
      behavior: smooth ? "smooth" : "instant",
    });
  };

  return (
    <>
      <div ref={flash} aria-hidden="true" className="section-flash" />

      <nav className="section-dots" aria-label="أقسام الصفحة">
        {items.map((item) => {
          const current = item.id === active;
          return (
            <button
              key={item.id}
              type="button"
              className="section-dot"
              data-label={item.label}
              aria-current={current ? "true" : undefined}
              aria-label={item.label}
              onClick={() => goTo(item.id)}
            >
              <span aria-hidden="true" />
            </button>
          );
        })}
      </nav>
    </>
  );
}
