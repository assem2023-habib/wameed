import { useEffect, useRef } from "react";

const ENTER = { duration: 1000, easing: "cubic-bezier(.25, .7, .2, 1)" };
const LEAVE = { duration: 700, easing: "cubic-bezier(.4, 0, .2, 1)" };

const circle = (radius: number, x: number, y: number) =>
  `circle(${radius.toFixed(1)}px at ${x.toFixed(1)}px ${y.toFixed(1)}px)`;

/**
 * الزر يمتلئ من نقطة دخول المؤشر ويعود إلى نقطة خروجه،
 * عبر تحريك `clip-path` للطبقة `.btn-fill`. يتجاهل اللمس ويحترم تقليل الحركة.
 */
export function useButtonFill<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const node = ref.current;
    const fill = node?.querySelector<HTMLElement>(".btn-fill");
    if (!node || !fill || typeof fill.animate !== "function") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let animation: Animation | null = null;

    const current = () => {
      const match = /circle\(([\d.]+)px at (-?[\d.]+)px (-?[\d.]+)px\)/.exec(
        getComputedStyle(fill).clipPath,
      );
      return match ? { r: Number(match[1]), x: Number(match[2]), y: Number(match[3]) } : null;
    };

    const local = (event: PointerEvent) => {
      const rect = fill.getBoundingClientRect();
      return {
        x: Math.min(rect.width, Math.max(0, event.clientX - rect.left)),
        y: Math.min(rect.height, Math.max(0, event.clientY - rect.top)),
        w: rect.width,
        h: rect.height,
      };
    };

    const reach = (point: { x: number; y: number; w: number; h: number }) =>
      Math.max(
        Math.hypot(point.x, point.y),
        Math.hypot(point.w - point.x, point.y),
        Math.hypot(point.x, point.h - point.y),
        Math.hypot(point.w - point.x, point.h - point.y),
      ) + 1;

    const run = (
      radius: number,
      x: number,
      y: number,
      timing: { duration: number; easing: string },
    ) => {
      const from = current() ?? { r: 0, x, y };
      animation?.cancel();
      animation = fill.animate(
        [{ clipPath: circle(from.r < 0.5 ? 0 : from.r, from.x, from.y) }, { clipPath: circle(radius, x, y) }],
        { ...timing, fill: "forwards" },
      );
    };

    const onEnter = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const point = local(event);
      run(reach(point), point.x, point.y, ENTER);
    };

    const onLeave = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const point = local(event);
      run(0, point.x, point.y, LEAVE);
    };

    const onFocus = () => {
      if (!node.matches(":focus-visible")) return;
      const rect = fill.getBoundingClientRect();
      const point = { x: rect.width / 2, y: rect.height / 2, w: rect.width, h: rect.height };
      run(reach(point), point.x, point.y, ENTER);
    };

    const onBlur = () => {
      const rect = fill.getBoundingClientRect();
      run(0, rect.width / 2, rect.height / 2, LEAVE);
    };

    node.addEventListener("pointerenter", onEnter);
    node.addEventListener("pointerleave", onLeave);
    node.addEventListener("focus", onFocus);
    node.addEventListener("blur", onBlur);

    return () => {
      node.removeEventListener("pointerenter", onEnter);
      node.removeEventListener("pointerleave", onLeave);
      node.removeEventListener("focus", onFocus);
      node.removeEventListener("blur", onBlur);
      animation?.cancel();
    };
  }, []);

  return ref;
}
