import { useEffect } from "react";

/**
 * يكشف عناصر `[data-reveal]` عند دخولها الشاشة مرة واحدة، فتتحرك عبر CSS.
 * الأنماط الأولية مشروطة بصنف `js` على `<html>`، فيبقى HTML المولّد مسبقاً ظاهراً بلا جافاسكربت.
 */
export function useReveal(selector = "[data-reveal]") {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>(selector));
    if (!nodes.length) return;

    const reveal = (node: Element) => node.setAttribute("data-revealed", "");

    if (!("IntersectionObserver" in window)) {
      nodes.forEach(reveal);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          reveal(entry.target);
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.12 },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [selector]);
}
