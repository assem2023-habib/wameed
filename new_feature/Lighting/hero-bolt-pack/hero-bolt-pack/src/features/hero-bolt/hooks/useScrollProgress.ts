import { useEffect, useRef, type MutableRefObject } from 'react';

/**
 * تقدّم السكرول الخام 0..1 لكامل الصفحة، يُحدَّث عند الأحداث فقط
 * (وليس بقراءة scrollHeight في كل إطار كما في النموذج الأولي، تجنباً لإجبار إعادة حساب التخطيط).
 * يُرجع ref، فلا تحدث إعادة رسم React أثناء السكرول.
 */
export function useScrollProgress(): MutableRefObject<number> {
  const progress = useRef(0);

  useEffect(() => {
    const root = document.documentElement;
    const update = () => {
      const max = root.scrollHeight - window.innerHeight;
      progress.current = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    };
    update();

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    // يتغير طول الصفحة عند تحميل صور/محتوى لاحقاً
    const ro = new ResizeObserver(update);
    ro.observe(root);

    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      ro.disconnect();
    };
  }, []);

  return progress;
}
