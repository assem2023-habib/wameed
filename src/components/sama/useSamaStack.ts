import { useEffect, useRef, useState } from "react";

/** مدة الانتقال الآلي بين اللوحات ومنحناه. */
const DURATION = 900;
const WHEEL_THRESHOLD = 4;
const TOUCH_THRESHOLD = 30;

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/**
 * محرك تكدّس ساما: كل لوحة شاشة كاملة تُثبَّت، واللوحة التالية تصعد فوقها
 * فتصغر السابقة وتعتّم. التنقل بلوحة واحدة لكل إيماءة: عجلة أو سحب أو مفاتيح،
 * مع احترام التمرير الداخلي على الهاتف وفتح النافذة.
 */
export function useSamaStack() {
  const rootRef = useRef<HTMLDivElement>(null);
  const goToRef = useRef<(target: number) => void>(() => undefined);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const pages = Array.from(root.querySelectorAll<HTMLElement>(".s-page"));
    if (!pages.length) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let locked = false;
    let lastWheel = 0;
    let touchStart: number | null = null;
    let glowFrame = 0;

    const viewport = () => window.innerHeight;
    const clampIndex = (value: number) => Math.min(pages.length - 1, Math.max(0, value));
    const currentIndex = () => clampIndex(Math.round(window.scrollY / viewport()));
    // النافذة تُرسم خارج جذر التكدّس، فنتحقّق منها في الصفحة كلها.
    const modalOpen = () => Boolean(document.querySelector(".s-modal"));

    const clearDepth = (inner: HTMLElement) => {
      if (!inner.style.transform) return;
      inner.style.removeProperty("transform");
      inner.style.removeProperty("filter");
    };

    const paint = () => {
      frame = 0;
      const height = viewport();

      pages.forEach((page, i) => {
        const inner = page.querySelector<HTMLElement>(".s-inner");
        if (!inner) return;
        const next = pages[i + 1];

        if (!next || reduced.matches) {
          clearDepth(inner);
          return;
        }

        const progress = clamp(1 - next.getBoundingClientRect().top / height);
        inner.style.transform = `scale(${(1 - 0.07 * progress).toFixed(4)}) translateY(${(progress * -14).toFixed(1)}px)`;
        inner.style.filter = `brightness(${(1 - 0.55 * progress).toFixed(3)})`;
      });

      pages.forEach((page, i) => {
        if (i === 0) {
          page.classList.add("s-shown");
          return;
        }
        const progress = clamp(1 - page.getBoundingClientRect().top / height);
        const shown = page.classList.contains("s-shown");
        const id = page.id;

        if (progress > 0.995 && !shown) {
          page.classList.add("s-shown");
          window.dispatchEvent(new CustomEvent("sama:shown", { detail: { id } }));
        } else if (progress < 0.6 && shown) {
          page.classList.remove("s-shown");
          window.dispatchEvent(new CustomEvent("sama:hidden", { detail: { id } }));
        }
      });

      const next = currentIndex();
      setIndex((previous) => (previous === next ? previous : next));
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };

    const release = () => {
      const wait = () => {
        if (Date.now() - lastWheel > 100) locked = false;
        else window.setTimeout(wait, 50);
      };
      wait();
    };

    const goTo = (target: number) => {
      const destination = clampIndex(target) * viewport();
      if (Math.abs(destination - window.scrollY) < 2) return;
      if (reduced.matches) {
        window.scrollTo(0, destination);
        return;
      }

      const from = window.scrollY;
      const distance = destination - from;
      const start = performance.now();
      locked = true;

      const step = (now: number) => {
        const t = Math.min(1, (now - start) / DURATION);
        window.scrollTo(0, from + distance * ease(t));
        if (t < 1) requestAnimationFrame(step);
        else release();
      };

      requestAnimationFrame(step);
    };

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey) return;
      const target = event.target instanceof Element ? event.target : null;

      if (modalOpen()) {
        if (!target?.closest(".s-m-card")) event.preventDefault();
        return;
      }

      event.preventDefault();
      if (Math.abs(event.deltaY) < WHEEL_THRESHOLD) return;
      lastWheel = Date.now();
      if (locked) return;
      goTo(currentIndex() + (event.deltaY > 0 ? 1 : -1));
    };

    const onTouchStart = (event: TouchEvent) => {
      touchStart = event.touches[0]?.clientY ?? null;
    };

    const onTouchEnd = (event: TouchEvent) => {
      if (touchStart === null || locked || modalOpen()) {
        touchStart = null;
        return;
      }

      const end = event.changedTouches[0]?.clientY ?? touchStart;
      const dy = touchStart - end;
      touchStart = null;

      const inner = pages[currentIndex()]?.querySelector<HTMLElement>(".s-inner");
      if (inner && inner.scrollHeight > inner.clientHeight + 2) {
        if (dy > 0 && inner.scrollTop + inner.clientHeight < inner.scrollHeight - 2) return;
        if (dy < 0 && inner.scrollTop > 2) return;
      }

      if (Math.abs(dy) > TOUCH_THRESHOLD) goTo(currentIndex() + (dy > 0 ? 1 : -1));
    };

    const onKey = (event: KeyboardEvent) => {
      if (modalOpen()) return;
      const target = event.target instanceof Element ? event.target : null;
      if (target?.closest("input, textarea, select, [contenteditable]")) return;

      const key = event.key;
      let delta = 0;

      if (key === "ArrowDown" || key === "PageDown") delta = 1;
      else if (key === "ArrowUp" || key === "PageUp") delta = -1;
      else if (key === " " && !target?.closest("button, a")) delta = event.shiftKey ? -1 : 1;
      else if (key === "Home" || key === "End") {
        event.preventDefault();
        goTo(key === "Home" ? 0 : pages.length - 1);
        return;
      }

      if (!delta) return;
      event.preventDefault();
      if (!locked) goTo(currentIndex() + delta);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (reduced.matches || event.pointerType === "touch") return;
      const x = event.clientX;
      const y = event.clientY;
      if (glowFrame) return;
      glowFrame = requestAnimationFrame(() => {
        glowFrame = 0;
        root.style.setProperty("--mx", `${x}px`);
        root.style.setProperty("--my", `${y}px`);
      });
    };

    const onResize = () => onScroll();
    const onReduced = () => onScroll();

    goToRef.current = goTo;
    paint();
    pages[0]?.classList.add("s-shown");
    window.dispatchEvent(new CustomEvent("sama:shown", { detail: { id: pages[0]?.id } }));

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    reduced.addEventListener("change", onReduced);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointermove", onPointerMove);
      reduced.removeEventListener("change", onReduced);
      if (frame) cancelAnimationFrame(frame);
      if (glowFrame) cancelAnimationFrame(glowFrame);
      pages.forEach((page) => {
        page.classList.remove("s-shown");
        const inner = page.querySelector<HTMLElement>(".s-inner");
        if (inner) clearDepth(inner);
      });
      root.style.removeProperty("--mx");
      root.style.removeProperty("--my");
    };
  }, []);

  return { rootRef, index, goTo: (target: number) => goToRef.current(target) };
}
