import { useEffect, useRef } from "react";

/** يضبط `--gx`/`--gy` لموضع المؤشر داخل البطاقة؛ للمؤشر الدقيق فقط. */
export function useCardGlow<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const onMove = (event: PointerEvent) => {
      const rect = node.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      node.style.setProperty("--gx", `${x.toFixed(1)}%`);
      node.style.setProperty("--gy", `${y.toFixed(1)}%`);
    };

    node.addEventListener("pointermove", onMove);
    return () => node.removeEventListener("pointermove", onMove);
  }, []);

  return ref;
}
