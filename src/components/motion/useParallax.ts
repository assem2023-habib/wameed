import { useEffect, useRef } from "react";

/** يحرّك العنصر رأسياً بمعدل بطيء مع التمرير، بحدّ أقصى، وبتحديث إطار واحد لكل تمرير. */
export function useParallax<T extends HTMLElement>(factor = 0.15, max = 140) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;

    const apply = () => {
      frame = 0;
      const shift = Math.min(window.scrollY * factor, max);
      node.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(apply);
    };

    apply();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
      node.style.removeProperty("transform");
    };
  }, [factor, max]);

  return ref;
}
