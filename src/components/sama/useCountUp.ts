import { useEffect, useRef } from "react";

const DURATION = 1400;

const format = (value: number, decimals: number) =>
  decimals ? value.toFixed(decimals) : String(Math.round(value));

/**
 * عدّاد أرقام ساما: يبدأ من صفر عند استقرار اللوحة، ويعود إلى الصفر عند خروجها
 * ليعمل مرة أخرى في كل زيارة. يحترم تقليل الحركة فيعرض الرقم النهائي مباشرة.
 */
export function useCountUp(pageId: string) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const nodes = Array.from(root.querySelectorAll<HTMLElement>("[data-count]"));
    if (!nodes.length) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const decimalsOf = (node: HTMLElement) => Number(node.dataset.decimals) || 0;
    const targetOf = (node: HTMLElement) => Number(node.dataset.count) || 0;
    let timers: number[] = [];

    const reset = () => {
      nodes.forEach((node) => {
        node.textContent = reduced
          ? format(targetOf(node), decimalsOf(node))
          : format(0, decimalsOf(node));
      });
    };

    const count = (node: HTMLElement) => {
      const target = targetOf(node);
      const decimals = decimalsOf(node);
      const start = performance.now();

      const step = (now: number) => {
        const t = Math.min(1, (now - start) / DURATION);
        node.textContent = format(target * (1 - Math.pow(1 - t, 3)), decimals);
        if (t < 1) requestAnimationFrame(step);
      };

      requestAnimationFrame(step);
    };

    const onShown = (event: Event) => {
      const id = (event as CustomEvent<{ id?: string }>).detail?.id;
      if (id !== pageId) return;
      timers.forEach(window.clearTimeout);
      timers = [window.setTimeout(() => nodes.forEach(count), 700)];
    };

    const onHidden = (event: Event) => {
      const id = (event as CustomEvent<{ id?: string }>).detail?.id;
      if (id !== pageId) return;
      timers.forEach(window.clearTimeout);
      timers = [];
      reset();
    };

    reset();
    window.addEventListener("sama:shown", onShown);
    window.addEventListener("sama:hidden", onHidden);

    return () => {
      window.removeEventListener("sama:shown", onShown);
      window.removeEventListener("sama:hidden", onHidden);
      timers.forEach(window.clearTimeout);
    };
  }, [pageId]);

  return ref;
}
