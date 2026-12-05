import { useEffect, useRef } from "react";

/**
 * تكدّس الأقسام: كل لوحة تناسب الشاشة تُثبَّت أعلى النافذة فيغطيها التالي،
 * والقسم المغطّى يصغر ويعتم (Depth Fade). اللوحات الأطول من الشاشة تبقى في التمرير
 * الطبيعي حتى لا يُقصّ محتواها، وكذلك على الجوال ومع تقليل الحركة.
 */
export function useStickyStack() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const panels = Array.from(root.querySelectorAll<HTMLElement>(".stack-panel"));
    if (!panels.length) return;

    const desktop = window.matchMedia("(min-width: 1024px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let measureFrame = 0;

    const measure = () => {
      const enabled = desktop.matches && !reduced.matches;

      panels.forEach((panel) => {
        panel.removeAttribute("data-pin");
        if (!enabled || panel.hasAttribute("data-no-pin")) return;

        const inner = panel.firstElementChild as HTMLElement | null;
        const height = inner ? inner.scrollHeight : panel.scrollHeight;
        if (height <= window.innerHeight - 16) panel.setAttribute("data-pin", "");
      });
    };

    const paint = () => {
      frame = 0;
      const viewport = window.innerHeight;
      // على الشاشات الصغيرة لا تثبيت (الأقسام أطول من الشاشة)،
      // فيُبقى أثر العمق وحده: القسم يرتد إلى الخلف حين يصعد التالي فوقه.
      const depthOnly = !desktop.matches && !reduced.matches;

      panels.forEach((panel, index) => {
        const inner = panel.firstElementChild as HTMLElement | null;
        if (!inner) return;

        const next = panels[index + 1];
        const pinned = panel.hasAttribute("data-pin");

        if (!next || (!pinned && !depthOnly)) {
          if (inner.style.transform) {
            inner.style.removeProperty("transform");
            inner.style.removeProperty("filter");
            inner.style.removeProperty("opacity");
          }
          return;
        }

        const progress = Math.min(
          1,
          Math.max(0, 1 - next.getBoundingClientRect().top / viewport),
        );

        if (pinned) {
          inner.style.transform = `scale(${(1 - 0.07 * progress).toFixed(4)}) translateY(${(progress * -14).toFixed(1)}px)`;
          inner.style.filter = `brightness(${(1 - 0.55 * progress).toFixed(3)})`;
          return;
        }

        inner.style.transform = `scale(${(1 - 0.04 * progress).toFixed(4)}) translateY(${(progress * -10).toFixed(1)}px)`;
        inner.style.opacity = (1 - 0.3 * progress).toFixed(3);
      });
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };

    const onResize = () => {
      if (measureFrame) return;
      measureFrame = requestAnimationFrame(() => {
        measureFrame = 0;
        measure();
        paint();
      });
    };

    measure();
    paint();

    const observer = new ResizeObserver(onResize);
    observer.observe(root);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    desktop.addEventListener("change", onResize);
    reduced.addEventListener("change", onResize);

    // الخطوط تغيّر الارتفاعات بعد أول رسم، فنعيد القياس عند جاهزيتها.
    document.fonts?.ready.then(onResize).catch(() => undefined);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      desktop.removeEventListener("change", onResize);
      reduced.removeEventListener("change", onResize);
      if (frame) cancelAnimationFrame(frame);
      if (measureFrame) cancelAnimationFrame(measureFrame);
      panels.forEach((panel) => {
        panel.removeAttribute("data-pin");
        const inner = panel.firstElementChild as HTMLElement | null;
        inner?.style.removeProperty("transform");
        inner?.style.removeProperty("filter");
        inner?.style.removeProperty("opacity");
      });
    };
  }, []);

  return ref;
}
