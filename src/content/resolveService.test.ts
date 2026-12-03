import { describe, expect, it } from "vitest";

import ar from "./ar.json";
import { relatedServices, resolveService } from "./resolveService";
import type { SiteContent } from "./types";

const content = ar as SiteContent;

describe("resolveService", () => {
  it("يدمج سجل الخدمة مع بطاقتها", () => {
    const service = resolveService(content, "mobile");

    expect(service).not.toBeNull();
    expect(service?.id).toBe("mobile");
    expect(service?.deliverables.length).toBeGreaterThan(0);
    expect(service?.meta.title.length).toBeGreaterThan(0);
    expect(service?.longDescription.length).toBeGreaterThanOrEqual(
      service?.summary.length ?? 0,
    );
  });

  it("يعيد null لمعرّف مجهول", () => {
    expect(resolveService(content, "does-not-exist")).toBeNull();
  });

  it("يقترح بقية الخدمات بلا الخدمة الحالية", () => {
    const related = relatedServices(content, "mobile");
    const ids = related.map((item) => item.id);

    expect(ids).not.toContain("mobile");
    expect(ids.length).toBe(content.services.length - 1);
  });
});
