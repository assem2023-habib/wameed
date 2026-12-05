import { useEffect } from "react";

/**
 * يكشف عناصر `[data-reveal]` عند دخولها الشاشة مرة واحدة.
 *
 * الفحص المباشر للإحداثيات (بدل IntersectionObserver) لأنه حتمي: يعمل في أول رسم
 * ولا يتأخر عندما يخنق المتصفح مراقبات التقاطع، فلا تبقى لوحة مثبّتة فارغة.
 * الأنماط الأولية مشروطة بصنف `js`، فيبقى HTML المولّد مسبقاً ظاهراً بلا جافاسكربت.
 */
/** `key` يعيد الفحص عند تغيير المسار (تمريره عند الاستدعاء العام في App). */
export function useReveal(selector = "[data-reveal]", key?: string) {
  useEffect(() => {
    let nodes = Array.from(document.querySelectorAll<HTMLElement>(selector));
    if (!nodes.length) return;

    const check = () => {
      const viewport = window.innerHeight;

      nodes = nodes.filter((node) => {
        if (node.hasAttribute("data-revealed")) return false;
        // يكفي أن يدخل أعلى العنصر نطاق الشاشة: من قفز فوقه (مرساة أو شريط تمرير)
        // لا يجوز أن يعود إليه فيجده مخفيًا.
        const visible = node.getBoundingClientRect().top < viewport - 40;
        if (visible) node.setAttribute("data-revealed", "");
        return !visible;
      });
    };

    // قراءة الإحداثيات رخيصة، والعناصر تُحذف من القائمة بعد كشفها، فلا داعي لتأجيلها.
    const schedule = () => check();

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
    };
  }, [selector, key]);
}
