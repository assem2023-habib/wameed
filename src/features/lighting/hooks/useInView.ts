import { useEffect, useRef, useState, type RefObject } from "react";

/**
 * هل المسرح ظاهر؟ يوقف حلقة الرسم عندما يخرج من الشاشة
 * أو يُخفى التبويب، فلا يستهلك بطارية أثناء تصفح قسم آخر.
 */
export function useInView<T extends HTMLElement>(element: RefObject<T | null>): boolean {
  const [active, setActive] = useState(true);
  const intersecting = useRef(true);

  useEffect(() => {
    const node = element.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        intersecting.current = entry.isIntersecting;
        setActive(entry.isIntersecting && !document.hidden);
      },
      { rootMargin: "120px" },
    );
    observer.observe(node);

    const onVisibility = () => setActive(intersecting.current && !document.hidden);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [element]);

  return active;
}
