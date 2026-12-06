import { describe, expect, it } from "vitest";

import ar from "./sama.ar.json";
import en from "./sama.en.json";
import type { SamaContent } from "./sama.types";
import { validateSamaContent } from "./validateSama";

const base: Record<"ar" | "en", SamaContent> = {
  ar: { ...(ar as Omit<SamaContent, "locale">), locale: "ar" },
  en: { ...(en as Omit<SamaContent, "locale">), locale: "en" },
};

const clone = () => JSON.parse(JSON.stringify(base)) as Record<"ar" | "en", SamaContent>;

describe("validateSamaContent", () => {
  it("يقبل الملفين الحاليين", () => {
    expect(() => validateSamaContent(clone())).not.toThrow();
  });

  it("يرفض معرّف مشروع مختلفًا بين اللغتين", () => {
    const content = clone();
    content.en.projects.items[3].id = "other";
    expect(() => validateSamaContent(content)).toThrow(/projects ids/);
  });

  it("يرفض نقص عدد المشاريع", () => {
    const content = clone();
    content.ar.projects.items.pop();
    content.en.projects.items.pop();
    expect(() => validateSamaContent(content)).toThrow(/projects expects 10/);
  });

  it("يرفض تغيّر عدد المهارات", () => {
    const content = clone();
    content.en.skills.groups[0].items.pop();
    expect(() => validateSamaContent(content)).toThrow(/skills/);
  });

  it("يرفض ترقيم مشروع غير متتابع", () => {
    const content = clone();
    content.ar.projects.items[0].indexLabel = "10";
    content.en.projects.items[0].indexLabel = "10";
    expect(() => validateSamaContent(content)).toThrow(/label 10 should be 01/);
  });

  it("يرفض اختلاف مسار السيرة بين اللغتين", () => {
    const content = clone();
    content.en.cvHref = "/team/sama/other.pdf";
    expect(() => validateSamaContent(content)).toThrow(/cvHref/);
  });
});
