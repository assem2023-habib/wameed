import { useCallback, useEffect, useRef, useState } from "react";

const PROBE_URL = "/favicon.svg";
const RETRY_INTERVAL = 12000;

/**
 * يفصل بين «المتصفح يظن أنه غير متصل» و«الشبكة فعلًا لا تعمل».
 * بعض المتصفحات تعيد navigator.onLine = false رغم توفر الشبكة،
 * فلا نُظهر شريط الانقطاع إلا بعد فشل طلب حقيقي، ونعيد الفحص دوريًا.
 */
export function useConnectionStatus() {
  const [online, setOnline] = useState(true);
  const probing = useRef(false);

  const check = useCallback(async () => {
    if (probing.current) return;
    probing.current = true;

    try {
      if (typeof navigator !== "undefined" && navigator.onLine) {
        setOnline(true);
        return;
      }

      await fetch(`${PROBE_URL}?ping=${Date.now()}`, {
        method: "HEAD",
        cache: "no-store",
      });
      setOnline(true);
    } catch {
      setOnline(false);
    } finally {
      probing.current = false;
    }
  }, []);

  useEffect(() => {
    void check();

    const onOnline = () => {
      setOnline(true);
      void check();
    };
    const onOffline = () => void check();
    const onFocus = () => void check();

    window.addEventListener("online", onOnline);
    window.addEventListener("offline", onOffline);
    window.addEventListener("focus", onFocus);

    return () => {
      window.removeEventListener("online", onOnline);
      window.removeEventListener("offline", onOffline);
      window.removeEventListener("focus", onFocus);
    };
  }, [check]);

  // أثناء الانقطاع نعيد الفحص حتى تعود الشبكة دون تدخل من الزائر.
  useEffect(() => {
    if (online) return;

    const timer = window.setInterval(() => void check(), RETRY_INTERVAL);
    return () => window.clearInterval(timer);
  }, [online, check]);

  return { online, retry: check };
}
