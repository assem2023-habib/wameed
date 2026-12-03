/**
 * أصل الموقع المطلق لبناء canonical وhreflang وsitemap.
 * الأولوية: VITE_SITE_URL، ثم نطاق الإنتاج الذي توفره Vercel وقت البناء،
 * ثم نطاق النشر الحالي كافتراضي.
 */
const explicit = import.meta.env.VITE_SITE_URL;
const platform =
  typeof process !== "undefined" ? process.env.VERCEL_PROJECT_PRODUCTION_URL : undefined;

const origin = (explicit || platform || "https://wameed-omega.vercel.app").replace(/\/+$/, "");

export const SITE_ORIGIN = origin.startsWith("http") ? origin : `https://${origin}`;
