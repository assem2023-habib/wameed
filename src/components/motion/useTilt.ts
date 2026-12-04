import { useEffect, useRef } from "react";

/** يميل البطاقة نحو المؤشر ويحرّك لمعة `--gx`/`--gy`؛ للمؤشر الدقيق فقط. */
export function useTilt<T extends HTMLElement>(maxDegrees = 7) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onMove = (event: PointerEvent) => {
      const rect = node.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;

      node.classList.add("tilting");
      node.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`);
      node.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
      node.style.transform = `perspective(900px) rotateX(${((0.5 - y) * maxDegrees).toFixed(2)}deg) rotateY(${((x - 0.5) * maxDegrees * 1.4).toFixed(2)}deg)`;
    };

    const reset = () => {
      node.classList.remove("tilting");
      node.style.removeProperty("transform");
    };

    node.addEventListener("pointermove", onMove);
    node.addEventListener("pointerleave", reset);
    node.addEventListener("pointercancel", reset);

    return () => {
      node.removeEventListener("pointermove", onMove);
      node.removeEventListener("pointerleave", reset);
      node.removeEventListener("pointercancel", reset);
      reset();
    };
  }, [maxDegrees]);

  return ref;
}
