import { describe, expect, it } from "vitest";

import { localizeUrl, normalizePath, splitLocalePath } from "./locale";

describe("splitLocalePath", () => {
  it("يعيد العربية للمسار بلا بادئة", () => {
    expect(splitLocalePath("/services/")).toEqual({ locale: "ar", path: "/services" });
  });

  it("يفصل بادئة الإنجليزية", () => {
    expect(splitLocalePath("/en/services/mobile/")).toEqual({
      locale: "en",
      path: "/services/mobile",
    });
  });

  it("يعامل جذر الإنجليزية كالصفحة الرئيسية", () => {
    expect(splitLocalePath("/en/")).toEqual({ locale: "en", path: "/" });
    expect(splitLocalePath("/en")).toEqual({ locale: "en", path: "/" });
  });

  it("يوحّد الجذر والشرطات الأخيرة", () => {
    expect(splitLocalePath("")).toEqual({ locale: "ar", path: "/" });
    expect(normalizePath("///")).toBe("/");
  });
});

describe("localizeUrl", () => {
  it("يضيف البادئة ويوحّد الشرطة", () => {
    expect(localizeUrl("/services", "en")).toBe("/en/services/");
    expect(localizeUrl("/services/", "ar")).toBe("/services/");
  });

  it("يترك الجذر صحيحًا في اللغتين", () => {
    expect(localizeUrl("/", "en")).toBe("/en/");
    expect(localizeUrl("/", "ar")).toBe("/");
  });

  it("يحافظ على الاستعلام والمرساة", () => {
    expect(localizeUrl("/contact/?service=mobile", "en")).toBe(
      "/en/contact/?service=mobile",
    );
    expect(localizeUrl("/#contact", "en")).toBe("/en/#contact");
  });

  it("لا يكرر بادئة موجودة", () => {
    expect(localizeUrl("/en/projects/", "en")).toBe("/en/projects/");
  });

  it("يترك الروابط الخارجية والمراسي كما هي", () => {
    expect(localizeUrl("https://example.com/x", "en")).toBe("https://example.com/x");
    expect(localizeUrl("#contact", "en")).toBe("#contact");
  });
});
