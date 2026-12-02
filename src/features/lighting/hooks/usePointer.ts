import { useEffect, useRef, type RefObject } from "react";

export interface PointerTarget {
  x: number;
  y: number;
}

const clampAxis = (value: number) => Math.min(1, Math.max(-1, value));

/**
 * موضع المؤشر/اللمس، كل محور في -1..1.
 * عند تمرير الحاوية يُقاس الأفقي نسبةً إلى عرضها (لا النافذة)،
 * فيبقى الأثر صحيحًا مهما اتسع القسم أو ضاق.
 */
export function usePointer<T extends HTMLElement>(
  element?: RefObject<T | null>,
): RefObject<PointerTarget> {
  const target = useRef<PointerTarget>({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      const rect = element?.current?.getBoundingClientRect();
      const width = rect?.width || window.innerWidth;
      const centerX = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;

      target.current.x = clampAxis((event.clientX - centerX) / (width / 2));
      target.current.y = clampAxis((event.clientY / window.innerHeight - 0.5) * 2);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [element]);

  return target;
}
