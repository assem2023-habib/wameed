import { useEffect } from "react";

/**
 * يكشف عناصر `[data-reveal]` بالاتجاه المناسب:
 *
 * - النزول: تدخل من الجانب كما في التصميم الأصلي.
 * - الصعود: المحتوى الذي تجاوزناه يعود من أعلى الشاشة بحركة أقصر وأهدأ،
 *   فتصبح الحركة قابلة للعكس بدل أن تُنفَّذ مرة واحدة.
 *
 * لا نخفي ما هو ظاهر: إعادة التسليح لا تحدث إلا بعد أن يخرج العنصر بالكامل
 * أعلى الشاشة، وعندها فقط يعود للظهور معاكسًا عند الصعود. الاتجاه يُحفظ على
 * العنصر نفسه وقت ظهوره، لا على الصفحة، حتى لا تُعاد حركة العناصر الظاهرة
 * عند تبديل اتجاه التمرير.
 *
 * الفحص المباشر للإحداثيات (بدل IntersectionObserver) لأنه حتمي: يعمل في أول رسم
 * ولا يتأخر عندما يخنق المتصفح مراقبات التقاطع، فلا تبقى لوحة مثبّتة فارغة.
 * الأنماط الأولية مشروطة بصنف `js`، فيبقى HTML المولّد مسبقاً ظاهراً بلا جافاسكربت.
 */
/** `key` يعيد الفحص عند تغيير المسار (تمريره عند الاستدعاء العام في App). */
export function useReveal(selector = "[data-reveal]", key?: string) {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>(selector));
    if (!nodes.length) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lastY = window.scrollY;
    let travel = 0;
    let frame = 0;
    let direction: "up" | "down" = "down";

    const revealNode = (node: HTMLElement) => {
      node.setAttribute("data-reveal-dir", direction);
      node.setAttribute("data-revealed", "");
    };

    const check = () => {
      const y = window.scrollY;
      const delta = y - lastY;
      lastY = y;

      if (delta !== 0) {
        // اتجاه هادئ: لا نقلب الحركة عند ارتداد بسيط، بل بعد 4px متتابعة.
        travel = delta * travel < 0 ? delta : travel + delta;
        if (Math.abs(travel) >= 4) {
          direction = travel > 0 ? "down" : "up";
          travel = 0;
        }
      }

      const height = window.innerHeight;
      const reveal: HTMLElement[] = [];
      const rearm: HTMLElement[] = [];

      nodes.forEach((node) => {
        const rect = node.getBoundingClientRect();

        if (node.hasAttribute("data-revealed")) {
          // خرج بالكامل من أعلى الشاشة: أعده ليظهر معاكسًا عند الصعود.
          if (rect.bottom < -120) rearm.push(node);
          return;
        }

        // عند الصعود يكفي أن يظهر أي جزء من أسفل العنصر، فلا يبقى شريط
        // أعلى الشاشة مخفيًا لأن حدوده لم تتجاوز هامشًا ثابتًا.
        const entered =
          direction === "up"
            ? rect.bottom > 0 && rect.top < height - 40
            : rect.top < height - 40 && rect.bottom > 0;

        if (entered) reveal.push(node);
      });

      // نقرأ الإحداثيات كلها أولًا ثم نكتب، فلا نعيد حساب التنسيق لكل عنصر.
      reveal.forEach(revealNode);
      if (!reduced.matches) {
        rearm.forEach((node) => node.removeAttribute("data-revealed"));
      }
    };

    const schedule = () => {
      if (!frame) {
        frame = requestAnimationFrame(() => {
          frame = 0;
          check();
        });
      }
    };

    check();

    const onFocus = (event: FocusEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const node = target.closest<HTMLElement>(selector);
      if (node && !node.hasAttribute("data-revealed")) revealNode(node);
    };

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    document.addEventListener("visibilitychange", schedule);
    document.addEventListener("focusin", onFocus);
    reduced.addEventListener("change", schedule);

    // شبكة أمان: إن لم يصل أي حدث (تبويب مخنوق)، تُكشف عناصر الشاشة بعد لحظة.
    const fallback = window.setTimeout(() => {
      const height = window.innerHeight;
      nodes.forEach((node) => {
        if (node.hasAttribute("data-revealed")) return;
        const rect = node.getBoundingClientRect();
        if (rect.bottom > 0 && rect.top < height) revealNode(node);
      });
    }, 1200);

    return () => {
      window.clearTimeout(fallback);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      document.removeEventListener("visibilitychange", schedule);
      document.removeEventListener("focusin", onFocus);
      reduced.removeEventListener("change", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [selector, key]);
}
