import { useEffect } from "react";

/**
 * يمرّر موضع المؤشر إلى كل عنصر `[data-glow]` عبر `--mx`/`--my`،
 * فيرسم CSS توهجاً يتبع المؤشر. لا يعمل على اللمس ولا مع تقليل الحركة.
 */
/** `key` يعيد الربط عند تغيير المسار (تمريره عند الاستدعاء العام في App). */
export function usePointerGlow(selector = "[data-glow]", key?: string) {
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nodes = Array.from(document.querySelectorAll<HTMLElement>(selector));

    if (!nodes.length || !fine || reduced) return;

    let frame = 0;
    let x = 0;
    let y = 0;

    const paint = () => {
      frame = 0;
      const viewport = window.innerHeight;

      nodes.forEach((node) => {
        const rect = node.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > viewport) return;
        node.style.setProperty("--mx", `${x - rect.left}px`);
        node.style.setProperty("--my", `${y - rect.top}px`);
      });
    };

    const onMove = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = requestAnimationFrame(paint);
    };

    const clear = () => {
      nodes.forEach((node) => {
        node.style.removeProperty("--mx");
        node.style.removeProperty("--my");
      });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("blur", clear);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("blur", clear);
      if (frame) cancelAnimationFrame(frame);
      clear();
    };
  }, [selector, key]);
}
