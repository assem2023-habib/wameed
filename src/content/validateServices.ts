import type { Locale, SiteContent } from "./types";

const DETAIL_KEYS = [
  "back",
  "scopeTitle",
  "scopeNote",
  "technologiesTitle",
  "technologiesNote",
  "ctaBadge",
  "ctaTitle",
  "ctaSummary",
  "ctaPrimary",
  "ctaSecondary",
  "relatedTitle",
  "relatedSummary",
  "detailsLink",
  "notFoundTitle",
  "notFoundSummary",
  "notFoundAction",
] as const;

/** يجمع مشكلات عقد الخدمات في لغة واحدة دون رمي استثناء. */
function auditLocale(content: SiteContent): string[] {
  const problems: string[] = [];
  const locale = content.locale;
  const copy = content.pages.services.detail;

  for (const key of DETAIL_KEYS) {
    if (typeof copy[key] !== "string" || copy[key].trim() === "") {
      problems.push(`[${locale}] pages.services.detail.${key} فارغ`);
    }
  }

  const seen = new Set<string>();

  for (const card of content.pages.services.serviceCards) {
    if (!card.serviceId.trim()) {
      problems.push(`[${locale}] بطاقة خدمة بلا serviceId`);
      continue;
    }

    if (seen.has(card.serviceId)) {
      problems.push(`[${locale}] serviceId مكرر: ${card.serviceId}`);
    }
    seen.add(card.serviceId);

    if (!content.services.some((service) => service.id === card.serviceId)) {
      problems.push(
        `[${locale}] بطاقة بلا سجل خدمة مقابل: ${card.serviceId}`,
      );
    }

    if (!card.title.trim()) {
      problems.push(`[${locale}] ${card.serviceId}: العنوان فارغ`);
    }
    if (!card.summary.trim()) {
      problems.push(`[${locale}] ${card.serviceId}: الملخص فارغ`);
    }
    if (card.deliverables.length === 0) {
      problems.push(`[${locale}] ${card.serviceId}: نطاق التسليم فارغ`);
    }
    if (card.meta && !card.meta.title.trim()) {
      problems.push(`[${locale}] ${card.serviceId}: meta.title فارغ`);
    }
    if (card.meta && !card.meta.description.trim()) {
      problems.push(`[${locale}] ${card.serviceId}: meta.description فارغ`);
    }
  }

  for (const service of content.services) {
    if (!seen.has(service.id)) {
      problems.push(`[${locale}] خدمة بلا بطاقة تفاصيل: ${service.id}`);
    }
  }

  return problems;
}

function ids(content: SiteContent): string {
  return content.services
    .map((service) => service.id)
    .sort()
    .join("|");
}

/** يتحقق من تطابق معرّفات الخدمات بين العربية والإنجليزية. */
export function validateServiceContent(
  contents: Record<Locale, SiteContent>,
): void {
  const problems = [
    ...auditLocale(contents.ar),
    ...auditLocale(contents.en),
  ];

  if (ids(contents.ar) !== ids(contents.en)) {
    problems.push("معرّفات الخدمات تختلف بين ar.json وen.json");
  }

  if (problems.length > 0) {
    throw new Error(
      `[wameed] عقد الخدمات غير متماسك:\n- ${problems.join("\n- ")}`,
    );
  }
}
