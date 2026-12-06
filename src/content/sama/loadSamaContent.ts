import ar from "./sama.ar.json";
import en from "./sama.en.json";
import type { SamaContent, SamaLocale } from "./sama.types";
import { validateSamaContent } from "./validateSama";

const CONTENT: Record<SamaLocale, SamaContent> = {
  ar: { ...(ar as Omit<SamaContent, "locale">), locale: "ar" },
  en: { ...(en as Omit<SamaContent, "locale">), locale: "en" },
};

// يعمل في التطوير والبناء معًا: التوليد المسبق يستدعي هذا الملف، فأي انفصال
// في المعرّفات يوقف البناء بدل أن يظهر شاشة نصف مترجمة.
validateSamaContent(CONTENT);

/** يعيد محتوى ساما للغة واحدة، كائنًا جاهزًا بلا JSON في المكوّنات. */
export function loadSamaContent(locale: SamaLocale): SamaContent {
  return CONTENT[locale];
}
