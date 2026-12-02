import { useEffect, useState } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

/** هل طلب المستخدم تقليل الحركة في نظام التشغيل؟ */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(
    () => typeof window !== "undefined" && window.matchMedia(QUERY).matches,
  );

  useEffect(() => {
    const query = window.matchMedia(QUERY);
    const onChange = () => setReduced(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return reduced;
}
