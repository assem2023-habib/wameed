import type { Locale } from "../content/types";

const EN_PREFIX = "/en";

/** يزيل الشرطات الأخيرة ويوحّد الجذر إلى "/". */
export function normalizePath(path: string): string {
  const trimmed = path.replace(/\/+$/, "");
  return trimmed === "" ? "/" : trimmed;
}

/** يفصل بادئة /en عن المسار المنطقي داخل التطبيق. */
export function splitLocalePath(rawPath: string): { locale: Locale; path: string } {
  const path = normalizePath(rawPath || "/");

  if (path === EN_PREFIX) return { locale: "en", path: "/" };
  if (path.startsWith(`${EN_PREFIX}/`)) {
    return { locale: "en", path: normalizePath(path.slice(EN_PREFIX.length)) };
  }

  return { locale: "ar", path };
}

/**
 * يبني رابطًا داخليًا باللغة المطلوبة، مع الحفاظ على الاستعلام والمرساة.
 * الروابط غير المبدوءة بشرطة (خارجية أو مراسي) تعود كما هي.
 */
export function localizeUrl(url: string, locale: Locale): string {
  if (!url.startsWith("/")) return url;

  const hashIndex = url.indexOf("#");
  const hash = hashIndex >= 0 ? url.slice(hashIndex) : "";
  const beforeHash = hashIndex >= 0 ? url.slice(0, hashIndex) : url;
  const queryIndex = beforeHash.indexOf("?");
  const query = queryIndex >= 0 ? beforeHash.slice(queryIndex) : "";
  const { path } = splitLocalePath(queryIndex >= 0 ? beforeHash.slice(0, queryIndex) : beforeHash);

  if (path === "/") {
    return `${locale === "en" ? "/en/" : "/"}${query}${hash}`;
  }

  return `${locale === "en" ? `${EN_PREFIX}${path}` : path}/${query}${hash}`;
}
