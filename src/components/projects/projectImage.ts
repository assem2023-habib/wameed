import { useEffect, useState } from "react";

import type { ProjectImageSources } from "../../content/types";

export type SiteTheme = "dark" | "light";

/** يختار مصدر الصورة حسب ثيم الموقع: مصدر الثيم المطابق ثم المصدر العام ثم لا شيء. */
export function pickImageSource(
  sources: ProjectImageSources,
  theme: SiteTheme,
): string | null {
  const url = theme === "light" ? sources.light ?? sources.default : sources.dark ?? sources.default;
  return url ?? null;
}

/** ثيم وميض الحالي (data-theme على عنصر html) مع متابعته عند التبديل. */
export function useSiteTheme(): SiteTheme {
  const [theme, setTheme] = useState<SiteTheme>(() =>
    typeof document !== "undefined" && document.documentElement.dataset.theme === "light"
      ? "light"
      : "dark",
  );

  useEffect(() => {
    const root = document.documentElement;
    const read = () => setTheme(root.dataset.theme === "light" ? "light" : "dark");
    read();
    const observer = new MutationObserver(read);
    observer.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
  }, []);

  return theme;
}

/** يبني srcset للصورة الكبيرة من مسار -1440.webp وبقية المقاسات المحفوظة. */
export function projectImageSrcSet(src: string): string | undefined {
  const match = src.match(/^(.*)-1440\.webp$/);
  if (!match) return undefined;
  return `${match[1]}-480.webp 480w, ${match[1]}-960.webp 960w, ${src} 1440w`;
}

/** نسخة مصغّرة للمعاينات داخل النوافذ. */
export function projectThumbSrc(src: string): string {
  return src.endsWith("-1440.webp") ? src.replace(/-1440\.webp$/, "-480.webp") : src;
}
