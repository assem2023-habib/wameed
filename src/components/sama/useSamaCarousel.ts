import { useCallback, useEffect, useRef, useState } from "react";

const MOBILE = "(max-width: 900px)";
const REDUCE = "(prefers-reduced-motion: reduce)";

/**
 * سلايدر الهاتف: المسار هو نفسه شبكة القسم، فيصير شريط تمرير أفقي بمحاذاة snap.
 * يعرض صفّين من البطاقات (4 على الهاتف، 6 على الشاشات الأوسع)، ويزامن النقاط
 * مع السحب، ويتقدّم تلقائيًا ما لم يوقفه تفاعل أو خروج الشاشة أو تقليل الحركة.
 */
export function useSamaCarousel({
  count,
  perPage,
  perPageWide = perPage,
  wideFrom = 640,
  delay,
}: {
  count: number;
  perPage: number;
  perPageWide?: number;
  wideFrom?: number;
  delay: number;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [perView, setPerView] = useState(perPage);
  const pages = Math.max(1, Math.ceil(count / perView));
  const [page, setPage] = useState(0);
  const pageRef = useRef(0);

  // عدد البطاقات الظاهرة يتبع عرض الجهاز: 4 ثم 6.
  useEffect(() => {
    const query = window.matchMedia(`(min-width: ${wideFrom}px)`);
    const read = () => setPerView(query.matches ? perPageWide : perPage);
    read();
    query.addEventListener("change", read);
    return () => query.removeEventListener("change", read);
  }, [perPage, perPageWide, wideFrom]);

  const goTo = useCallback(
    (target: number) => {
      const track = trackRef.current;
      if (!track) return;

      const next = ((target % pages) + pages) % pages;
      pageRef.current = next;
      setPage(next);

      const first = Array.from(track.children)[next * perView] as HTMLElement | undefined;
      if (!first) return;

      const padding = parseFloat(getComputedStyle(track).paddingInlineStart) || 0;
      const distance = first.getBoundingClientRect().left - track.getBoundingClientRect().left - padding;
      if (Math.abs(distance) < 1) return;

      track.scrollTo({
        left: track.scrollLeft + distance,
        behavior: window.matchMedia(REDUCE).matches ? "auto" : "smooth",
      });
    },
    [pages, perView],
  );

  // مزامنة النقاط مع سحب الإصبع: أقرب شريحة إلى بداية المسار هي الصفحة الحالية.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let frame = 0;
    const sync = () => {
      frame = 0;
      const list = Array.from(track.children) as HTMLElement[];
      const padding = parseFloat(getComputedStyle(track).paddingInlineStart) || 0;
      const base = track.getBoundingClientRect().left + padding;
      let best = 0;
      let shortest = Infinity;

      for (let index = 0; index < pages; index += 1) {
        const item = list[index * perView];
        if (!item) continue;
        const distance = Math.abs(item.getBoundingClientRect().left - base);
        if (distance < shortest) {
          shortest = distance;
          best = index;
        }
      }

      if (best !== pageRef.current) {
        pageRef.current = best;
        setPage(best);
      }
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(sync);
    };

    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      track.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [pages, perView]);

  // التقدّم التلقائي: هاتف فقط، ويتوقف عند اللمس والتحويم والتركيز والنافذة.
  useEffect(() => {
    const track = trackRef.current;
    if (!track || pages < 2) return;

    const mobile = window.matchMedia(MOBILE);
    const reduce = window.matchMedia(REDUCE);
    let timer = 0;
    let resumeTimer = 0;
    let paused = false;

    const stop = () => {
      if (!timer) return;
      window.clearTimeout(timer);
      timer = 0;
    };

    const running = () =>
      !paused &&
      !reduce.matches &&
      mobile.matches &&
      !document.hidden &&
      !document.querySelector(".s-modal") &&
      Boolean(track.closest(".s-page")?.classList.contains("s-shown"));

    const schedule = () => {
      stop();
      if (!running()) return;
      timer = window.setTimeout(() => {
        goTo(pageRef.current + 1);
        schedule();
      }, delay);
    };

    const pause = () => {
      paused = true;
      stop();
    };

    const resume = () => {
      paused = false;
      schedule();
    };

    // بعد رفع الإصبع نترك وقتًا للقراءة قبل استئناف التبديل.
    const afterTouch = () => {
      window.clearTimeout(resumeTimer);
      resumeTimer = window.setTimeout(resume, 4000);
    };

    // العودة إلى الشاشة تستأنف حتى لو أُوقف التبديل عند مغادرتها.
    const onShown = () => {
      paused = false;
      schedule();
    };

    track.addEventListener("pointerenter", pause);
    track.addEventListener("pointerleave", resume);
    track.addEventListener("pointerdown", pause);
    track.addEventListener("pointerup", afterTouch);
    track.addEventListener("focusin", pause);
    track.addEventListener("focusout", resume);
    document.addEventListener("visibilitychange", schedule);
    window.addEventListener("resize", schedule);
    window.addEventListener("sama:shown", onShown);
    window.addEventListener("sama:hidden", stop);

    schedule();
    return () => {
      track.removeEventListener("pointerenter", pause);
      track.removeEventListener("pointerleave", resume);
      track.removeEventListener("pointerdown", pause);
      track.removeEventListener("pointerup", afterTouch);
      track.removeEventListener("focusin", pause);
      track.removeEventListener("focusout", resume);
      document.removeEventListener("visibilitychange", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("sama:shown", onShown);
      window.removeEventListener("sama:hidden", stop);
      window.clearTimeout(resumeTimer);
      stop();
    };
  }, [delay, goTo, pages]);

  return { trackRef, page, pages, goTo };
}
