import type { ServiceDetail, SiteContent } from "./types";

/**
 * يدمج سجل الخدمة مع بطاقة التسليم في كائن واحد لصفحة التفاصيل.
 * يعيد null إذا لم يوجد المعرّف في السجلين معًا.
 */
export function resolveService(
  content: SiteContent,
  id: string,
): ServiceDetail | null {
  const service = content.services.find((item) => item.id === id);
  const card = content.pages.services.serviceCards.find(
    (item) => item.serviceId === id,
  );

  if (!service || !card) return null;

  const summary = card.summary.trim() || service.summary;
  const longDescription = card.longDescription?.trim() || summary;
  const title = card.title.trim() || service.title;

  return {
    id: service.id,
    module: card.module,
    tag: card.tag,
    title,
    summary,
    longDescription,
    deliverables: card.deliverables,
    technologies:
      card.technologies.length > 0 ? card.technologies : service.technologies,
    meta: {
      title: card.meta?.title.trim() || `${title} | ${content.site.name}`,
      description: card.meta?.description.trim() || summary,
      image: card.meta?.image,
    },
  };
}

/** يعيد بقية الخدمات لاقتراحها أسفل صفحة التفاصيل. */
export function relatedServices(
  content: SiteContent,
  id: string,
): ServiceDetail[] {
  return content.services
    .filter((service) => service.id !== id)
    .map((service) => resolveService(content, service.id))
    .filter((service): service is ServiceDetail => service !== null);
}
