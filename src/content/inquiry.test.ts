import { describe, expect, it } from "vitest";

import { parseInquiry, toInquiryPayload } from "./inquiry";

const KNOWN = ["mobile", "web"];

const valid = {
  name: "عصام",
  contact: "@assem_dev",
  idea: "أريد تطبيق متجر صغير",
  serviceIds: ["mobile"],
  locale: "ar",
};

describe("parseInquiry", () => {
  it("يقبل طلبًا صحيحًا ويطبّع الحقول", () => {
    const result = parseInquiry({ ...valid, name: "  عصام  " }, KNOWN);

    expect(result.ok).toBe(true);
    expect(result.value?.name).toBe("عصام");
    expect(result.value?.serviceIds).toEqual(["mobile"]);
  });

  it("يرفض وسيلة تواصل غير معروفة", () => {
    const result = parseInquiry({ ...valid, contact: "??? " }, KNOWN);

    expect(result.ok).toBe(false);
    expect(result.errors.contact).toBe("invalid");
  });

  it("يرفض فكرة قصيرة جدًا", () => {
    const result = parseInquiry({ ...valid, idea: "سريع" }, KNOWN);

    expect(result.ok).toBe(false);
    expect(result.errors.idea).toBe("invalid");
  });

  it("يرفض خدمة غير منشورة", () => {
    const result = parseInquiry({ ...valid, serviceIds: ["unknown"] }, KNOWN);

    expect(result.ok).toBe(false);
    expect(result.errors.serviceIds).toBe("invalid");
  });

  it("يطالب بخدمة واحدة على الأقل", () => {
    const result = parseInquiry({ ...valid, serviceIds: [] }, KNOWN);

    expect(result.ok).toBe(false);
    expect(result.errors.serviceIds).toBe("no-service");
  });

  it("يمرر الحقول الاختيارية بعد التطبيع", () => {
    const result = parseInquiry(
      { ...valid, budgetId: " 5k ", interestIds: [" seo ", ""] },
      KNOWN,
    );

    expect(result.value?.budgetId).toBe("5k");
    expect(result.value?.interestIds).toEqual(["seo"]);
  });
});

describe("toInquiryPayload", () => {
  it("يقصّ الفراغات ويحفظ اللغة", () => {
    const payload = toInquiryPayload(
      { name: " Assem ", contact: " @a_bcd ", idea: " فكرة طويلة بما يكفي ", serviceIds: ["web"] },
      "en",
    );

    expect(payload).toEqual({
      name: "Assem",
      contact: "@a_bcd",
      idea: "فكرة طويلة بما يكفي",
      serviceIds: ["web"],
      locale: "en",
    });
  });
});
