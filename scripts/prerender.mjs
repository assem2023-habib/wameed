import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { renderRoute } from "../dist-ssr/entry-server.js";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const distDir = join(root, "dist");
const LOCALES = ["ar", "en"];
const LOCALE_TAG = { ar: "ar_AR", en: "en_US" };

const content = {
  ar: JSON.parse(await readFile(join(root, "src/content/ar.json"), "utf8")),
  en: JSON.parse(await readFile(join(root, "src/content/en.json"), "utf8")),
};

const escapeHtml = (value) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/** كل مسار منشور في لغة، مطابق لما يعرفه App.tsx. */
function routesFor(locale) {
  const copy = content[locale];
  return [
    "/",
    "/services",
    ...copy.services.map((service) => `/services/${service.id}`),
    "/projects",
    ...copy.pages.projects.projects.map((project) => `/projects/${project.id}`),
    "/team",
    "/sama",
    "/process",
    "/contact",
    "/demo",
    "/states",
  ];
}

function outputFile(locale, path) {
  const segments = [
    locale === "en" ? "en" : "",
    path === "/" ? "" : path.replace(/^\//, ""),
  ].filter(Boolean);

  return join(distDir, ...segments, "index.html");
}

function headTags(meta, locale, siteName) {
  const tags = [
    `<link rel="canonical" href="${meta.canonical}" />`,
    `<link rel="alternate" hreflang="${locale}" href="${meta.canonical}" />`,
    `<link rel="alternate" hreflang="${locale === "ar" ? "en" : "ar"}" href="${meta.alternate}" />`,
    `<link rel="alternate" hreflang="x-default" href="${meta.defaultHref}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${escapeHtml(siteName)}" />`,
    `<meta property="og:title" content="${escapeHtml(meta.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(meta.description)}" />`,
    `<meta property="og:url" content="${meta.canonical}" />`,
    `<meta property="og:locale" content="${LOCALE_TAG[locale]}" />`,
    ...(meta.ogImage
      ? [
          `<meta property="og:image" content="${escapeHtml(meta.ogImage)}" />`,
          `<meta name="twitter:image" content="${escapeHtml(meta.ogImage)}" />`,
        ]
      : []),
    `<meta name="twitter:card" content="${meta.ogImage ? "summary_large_image" : "summary"}" />`,
    `<meta name="twitter:title" content="${escapeHtml(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(meta.description)}" />`,
  ].join("\n    ");

  return tags;
}

function pageHtml(template, { html, meta }, locale, siteName) {
  const dir = locale === "ar" ? "rtl" : "ltr";
  const head = headTags(meta, locale, siteName);

  return template
    .replace(/<html[^>]*>/, `<html lang="${locale}" dir="${dir}">`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(meta.title)}</title>`)
    .replace(
      /<meta\s+name="description"[^>]*>/,
      `<meta name="description" content="${escapeHtml(meta.description)}" />`,
    )
    .replace(/<\/head>/, `    ${head}\n  </head>`)
    .replace(/<div id="root"><\/div>/, `<div id="root">${html}</div>`);
}

const template = await readFile(join(distDir, "index.html"), "utf8");
const published = [];
let pages = 0;

for (const locale of LOCALES) {
  const siteName = content[locale].site.name;

  for (const path of routesFor(locale)) {
    const rendered = renderRoute(path, locale);
    if (rendered.meta.status !== 200) {
      throw new Error(`المسار ${locale}${path} لم يُصيّر بصفحة موجودة`);
    }

    const file = outputFile(locale, path);
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, pageHtml(template, rendered, locale, siteName), "utf8");

    published.push(rendered.meta);
    pages += 1;
  }
}

// صفحتا 404 لكل لغة؛ Vercel يقدّم dist/404.html لحالة 404.
for (const locale of LOCALES) {
  const rendered = renderRoute("/__not-found", locale);
  const file =
    locale === "ar" ? join(distDir, "404.html") : join(distDir, "en", "404.html");
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, pageHtml(template, rendered, locale, content[locale].site.name), "utf8");
}

const origin = new URL(published[0].canonical).origin;
const urls = published
  .map(
    (meta) =>
      `  <url>\n    <loc>${meta.canonical}</loc>\n    <lastmod>${new Date().toISOString().slice(0, 10)}</lastmod>\n  </url>`,
  )
  .join("\n");

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${published
  .map(
    (meta) =>
      `  <url>\n    <loc>${meta.canonical}</loc>\n    <xhtml:link rel="alternate" hreflang="ar" href="${meta.defaultHref}" />\n    <xhtml:link rel="alternate" hreflang="en" href="${meta.alternate}" />\n    <lastmod>${new Date().toISOString().slice(0, 10)}</lastmod>\n  </url>`,
  )
  .join("\n")}\n</urlset>\n`;

await writeFile(join(distDir, "sitemap.xml"), sitemap, "utf8");
await writeFile(
  join(distDir, "robots.txt"),
  `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`,
  "utf8",
);

console.log(`prerender: ${pages} صفحة، ${published.length} رابط في sitemap`);
