import { loadSamaContent } from "../content/sama/loadSamaContent";
import { resolveService } from "../content/resolveService";
import type { Locale, SiteContent } from "../content/types";
import { localizeUrl } from "./locale";
import { parseServicePath } from "./services";
import { SITE_ORIGIN } from "./site";

export interface ResolvedMeta {
  title: string;
  description: string;
  status: 200 | 404;
  /** رابط الصفحة المطلق في لغتها. */
  canonical: string;
  /** رابط الترجمة المطلق. */
  alternate: string;
  /** رابط النسخة العربية، لوسم x-default. */
  defaultHref: string;
  /** صورة المشاركة المطلقة إن وُجد غلاف للمشروع. */
  ogImage?: string;
}

const withBrand = (title: string, content: SiteContent) =>
  title.includes(content.site.name) ? title : `${title} | ${content.site.name}`;

/**
 * عنوان ووصف وحالة كل مسار، مشتقة من محتوى اللغة نفسها.
 * تُستعمل في التوليد المسبق، وفي تحديث الوثيقة إن لزم.
 */
export function resolveMeta(content: SiteContent, path: string): ResolvedMeta {
  const otherLocale: Locale = content.locale === "ar" ? "en" : "ar";
  const absolute = (target: string) => `${SITE_ORIGIN}${localizeUrl(target, content.locale)}`;
  const notFound = content.pages.states.notFound;

  const result = (
    title: string,
    description: string,
    status: 200 | 404 = 200,
    ogImage?: string,
  ): ResolvedMeta => ({
    title: withBrand(title, content),
    description,
    status,
    canonical: absolute(path),
    alternate: `${SITE_ORIGIN}${localizeUrl(path, otherLocale)}`,
    defaultHref: `${SITE_ORIGIN}${localizeUrl(path, "ar")}`,
    ...(ogImage ? { ogImage } : {}),
  });

  if (path === "/") {
    return {
      title: content.meta.title,
      description: content.meta.description,
      status: 200,
      canonical: absolute("/"),
      alternate: `${SITE_ORIGIN}${localizeUrl("/", otherLocale)}`,
      defaultHref: `${SITE_ORIGIN}${localizeUrl("/", "ar")}`,
    };
  }

  if (path === "/services") {
    const copy = content.pages.services;
    return result(copy.title, copy.summary);
  }

  const serviceRoute = parseServicePath(path);
  if (serviceRoute) {
    const service = resolveService(content, serviceRoute.id);
    if (!service) return result(notFound.title, notFound.body, 404);
    return result(service.meta.title, service.meta.description);
  }

  if (path === "/projects") {
    const copy = content.pages.projects;
    return result(copy.title, copy.summary);
  }

  const projectMatch = path.match(/^\/projects\/([^/]+)$/);
  if (projectMatch) {
    const id = decodeURIComponent(projectMatch[1]);
    const project = content.pages.projects.projects.find((item) => item.id === id);
    if (!project) {
      const copy = content.pages.projectDetail;
      return result(copy.notFoundTitle, copy.notFoundSummary, 404);
    }
    const cover = project.cover?.sources.default;
    const ogImage = cover
      ? cover.startsWith("http")
        ? cover
        : `${SITE_ORIGIN}${cover}`
      : undefined;
    return result(project.title, project.summary, 200, ogImage);
  }

  if (path === "/team") {
    const copy = content.pages.team;
    return result(copy.titleLead + copy.titleAccent, copy.summary);
  }

  if (path === "/process") {
    const copy = content.pages.process;
    return result(copy.titleLead + copy.titleAccent, copy.summary);
  }

  if (path === "/contact") {
    const copy = content.pages.contact;
    return result(copy.title, copy.summary);
  }

  if (path === "/demo") {
    const copy = content.pages.demo;
    return result(`${content.site.nav.demo} — ${copy.titleLead}${copy.titleAccent}`, copy.summary);
  }

  if (path === "/states") {
    const copy = content.pages.states;
    return result(copy.title, copy.summary);
  }

  if (path === "/sama") {
    const sama = loadSamaContent(content.locale);
    return result(sama.meta.title, sama.meta.description);
  }

  return result(notFound.title, notFound.body, 404);
}
