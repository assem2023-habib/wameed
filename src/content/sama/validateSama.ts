import { SAMA_THEME_IDS } from "./samaThemes";
import type { SamaContent, SamaLocale } from "./sama.types";

/** الأعداد المعتمدة في التصميم؛ تغيّرها يغيّر تتابع الحركة والعدادات. */
export const SAMA_COUNTS = {
  projects: 10,
  services: 6,
  skillGroups: 6,
  skills: 31,
  timeline: 3,
  education: 2,
} as const;

const idsOf = (list: { id: string }[]) => list.map((item) => item.id);

const sameIds = (label: string, ar: string[], en: string[]) => {
  if (ar.length !== en.length || ar.some((id, index) => id !== en[index])) {
    throw new Error(`Sama content: ${label} ids differ between ar and en (${ar.join(", ")} / ${en.join(", ")})`);
  }
};

const checkCount = (label: string, length: number, expected: number) => {
  if (length !== expected) {
    throw new Error(`Sama content: ${label} expects ${expected} entries, found ${length}`);
  }
};

/**
 * يتحقق أن النسختين تحملان المعرّفات نفسها بالترتيب نفسه، وأن الأعداد التي
 * بُني عليها التصميم لم تتغيّر. يُستدعى عند تحميل المحتوى، أي في البناء أيضًا.
 */
export function validateSamaContent(content: Record<SamaLocale, SamaContent>) {
  const { ar, en } = content;

  sameIds("nav", idsOf(ar.nav.items), idsOf(en.nav.items));
  sameIds("hero stats", idsOf(ar.hero.stats), idsOf(en.hero.stats));
  sameIds("hero thread", idsOf(ar.hero.phone.thread), idsOf(en.hero.phone.thread));
  sameIds("timeline", idsOf(ar.about.timeline), idsOf(en.about.timeline));
  sameIds("skill groups", idsOf(ar.skills.groups), idsOf(en.skills.groups));
  sameIds("skill stats", idsOf(ar.skills.stats), idsOf(en.skills.stats));
  sameIds("service steps", idsOf(ar.services.steps), idsOf(en.services.steps));
  sameIds("services", idsOf(ar.services.items), idsOf(en.services.items));
  sameIds("projects", idsOf(ar.projects.items), idsOf(en.projects.items));
  sameIds("education", idsOf(ar.contact.education), idsOf(en.contact.education));

  checkCount("nav", ar.nav.items.length, 6);
  checkCount("hero thread", ar.hero.phone.thread.length, 3);
  checkCount("projects", ar.projects.items.length, SAMA_COUNTS.projects);
  checkCount("services", ar.services.items.length, SAMA_COUNTS.services);
  checkCount("service steps", ar.services.steps.length, 4);
  checkCount("skill groups", ar.skills.groups.length, SAMA_COUNTS.skillGroups);
  checkCount("timeline", ar.about.timeline.length, SAMA_COUNTS.timeline);
  checkCount("education", ar.contact.education.length, SAMA_COUNTS.education);

  (["ar", "en"] as const).forEach((locale) => {
    const skills = content[locale].skills.groups.reduce((sum, group) => sum + group.items.length, 0);
    checkCount(`${locale} skills`, skills, SAMA_COUNTS.skills);

    const projects = content[locale].projects.items;
    projects.forEach((project, index) => {
      const expected = String(index + 1).padStart(2, "0");
      if (project.indexLabel !== expected) {
        throw new Error(`Sama content (${locale}): project ${project.id} label ${project.indexLabel} should be ${expected}`);
      }
    });

    const services = content[locale].services.items;
    services.forEach((service) => {
      if (!service.points.length) {
        throw new Error(`Sama content (${locale}): service ${service.id} has no points`);
      }
    });
  });

  // كل مظهر في القائمة يحتاج تسمية في اللغتين، وإلا ظهر خيار بلا نص.
  SAMA_THEME_IDS.forEach((id) => {
    (["ar", "en"] as const).forEach((locale) => {
      if (!content[locale].nav.themePicker.options[id]?.trim()) {
        throw new Error(`Sama content (${locale}): missing theme label for ${id}`);
      }
    });
  });

  if (ar.cvHref !== en.cvHref) {
    throw new Error("Sama content: cvHref must be identical for both locales");
  }
}
