import ar from "./ar.json";
import en from "./en.json";
import type { Locale, SiteContent } from "./types";
import { validateServiceContent } from "./validateServices";

const CONTENT: Record<Locale, SiteContent> = {
  ar: ar as SiteContent,
  en: en as SiteContent,
};

// تحقق تطويري مبكر: يفشل عند فتح الموقع إذا انفصلت معرّفات الخدمات.
if (import.meta.env.DEV) {
  validateServiceContent(CONTENT);
}

/** يعيد محتوى لغة واحدة كاملة، لتستقبل المكوّنات نصوصًا جاهزة بلا JSON. */
export function loadContent(locale: Locale): SiteContent {
  return CONTENT[locale];
}
