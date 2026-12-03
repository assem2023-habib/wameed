/**
 * أصل الموقع المطلق لبناء canonical وhreflang وsitemap.
 * يُضبط في بيئة البناء عبر VITE_SITE_URL، ويبقى الافتراضي للتطوير فقط.
 */
export const SITE_ORIGIN = (
  import.meta.env.VITE_SITE_URL ?? "https://wameed.vercel.app"
).replace(/\/+$/, "");
