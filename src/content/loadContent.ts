import ar from "./ar.json";
import en from "./en.json";
import type { Locale, SiteContent } from "./types";

const CONTENT: Record<Locale, SiteContent> = {
  ar: ar as SiteContent,
  en: en as SiteContent,
};

/** يعيد محتوى لغة واحدة كاملة، لتستقبل المكوّنات نصوصًا جاهزة بلا JSON. */
export function loadContent(locale: Locale): SiteContent {
  return CONTENT[locale];
}
