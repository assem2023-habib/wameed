import { useEffect } from "react";

/**
 * يكشف عناصر `[data-reveal]` عند دخولها الشاشة مرة واحدة.
 *
 * الفحص المباشر للإحداثيات (بدل IntersectionObserver) لأنه حتمي: يعمل في أول رسم
 * ولا يتأخر عندما يخنق المتصفح مراقبات التقاطع، فلا تبقى لوحة مثبّتة فارغة.
 * الأنماط الأولية مشروطة بصنف `js`، فيبقى HTML المولّد مسبقاً ظاهراً بلا جافاسكربت.
 */
export function useReveal(selector = "[data-reveal]") {
  useEffect(() => {
    let nodes = Array.from(document.querySelectorAll<HTMLElement>(selector));
    if (!nodes.length) return;

    let frame = 0;

    const check = () => {
      frame = 0;
      const viewport = window.innerHeight;

      nodes = nodes.filter((node) => {
        if (node.hasAttribute("data-revealed")) return false;
        const rect = node.getBoundingClientRect();
        const visible = rect.top < viewport - 40 && rect.bottom > 0;
        if (visible) node.setAttribute("data-revealed", "");
        return !visible;
      });
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };

    check();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    document.addEventListener("visibilitychange", schedule);

    // شبكة أمان: إن لم يصل أي حدث (تبويب مخنوق)، تُكشف العناصر بعد لحظة.
    const fallback = window.setTimeout(() => {
      const viewport = window.innerHeight;
      nodes.forEach((node) => {
        if (node.getBoundingClientRect().top < viewport) {
          node.setAttribute("data-revealed", "");
        }
      });
    }, 1200);

    return () => {
      window.clearTimeout(fallback);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      document.removeEventListener("visibilitychange", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [selector]);
}
