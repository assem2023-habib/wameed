import { useEffect, useRef, type RefObject } from "react";

import { clamp01 } from "../lib/math";
import type { ScrollTarget } from "../types";

/**
 * تقدّم التمرير 0..1، يُحدَّث عند الأحداث فقط (لا في كل إطار).
 * "stage": من أعلى الحاوية حتى نهايتها — فيصلح لأي قسم.
 * "page": الصفحة كاملة، كخلفية ثابتة.
 */
export function useStageProgress<T extends HTMLElement>(
  element: RefObject<T | null>,
  target: ScrollTarget,
): RefObject<number> {
  const progress = useRef(0);

  useEffect(() => {
    const update = () => {
      if (target === "page") {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        progress.current = max > 0 ? clamp01(window.scrollY / max) : 0;
        return;
      }

      const node = element.current;
      if (!node) return;

      const rect = node.getBoundingClientRect();
      const span = Math.max(1, rect.height - window.innerHeight);
      progress.current = clamp01(-rect.top / span);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    const observer = new ResizeObserver(update);
    observer.observe(document.documentElement);
    if (element.current) observer.observe(element.current);

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      observer.disconnect();
    };
  }, [element, target]);

  return progress;
}
