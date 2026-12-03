import type { Locale } from "../content/types";

export interface ServiceRoute {
  locale: Locale;
  id: string;
}

/** رابط صفحة تفاصيل الخدمة في اللغة المطلوبة، بشرطة أخيرة موحّدة. */
export function servicePath(id: string, locale: Locale = "ar"): string {
  const encoded = encodeURIComponent(id);
  return locale === "en"
    ? `/en/services/${encoded}/`
    : `/services/${encoded}/`;
}

/** يحلل مسار تفاصيل الخدمة، ويعيد null لأي مسار آخر. */
export function parseServicePath(path: string): ServiceRoute | null {
  const match = path.match(/^\/(en\/)?services\/([^/]+)$/);
  if (!match) return null;

  return {
    locale: match[1] ? "en" : "ar",
    id: decodeURIComponent(match[2]),
  };
}
