import { describe, expect, it } from "vitest";

import {
  STRIKE_MIN_LENGTH,
  STRIKE_TOP_LIMIT,
  boltStroke,
  branchStroke,
  strikeOrigin,
} from "./bolt";

describe("strikeOrigin", () => {
  it("يبدأ فوق النقر بطول الطلب عندما تتسع الشاشة", () => {
    expect(strikeOrigin(600, 380)).toBe(220);
  });

  it("لا يخرج فوق أعلى الشاشة بل يتوقف عند الحد", () => {
    expect(strikeOrigin(300, 380)).toBe(STRIKE_TOP_LIMIT);
    expect(strikeOrigin(100, 380)).toBe(STRIKE_TOP_LIMIT);
  });

  it("لا يجعل الضربة أقصر من الحد الأدنى", () => {
    for (let tip = 0; tip <= 900; tip += 25) {
      expect(strikeOrigin(tip, 380)).toBeLessThanOrEqual(tip - STRIKE_MIN_LENGTH);
    }
  });

  it("لا يصعد فوق أعلى الشاشة عندما تكون هناك مساحة", () => {
    for (let tip = 400; tip <= 1200; tip += 25) {
      const origin = strikeOrigin(tip, 380);
      expect(origin).toBe(Math.max(STRIKE_TOP_LIMIT, tip - 380));
    }
  });
});

describe("boltStroke", () => {
  it("ينتهي عند نقطة النقر بالضبط", () => {
    for (let run = 0; run < 30; run += 1) {
      const points = boltStroke(300, 100, 700, 16);
      const tip = points[points.length - 1];
      expect(tip).toEqual({ x: 300, y: 700 });
    }
  });

  it("ينزل بخطوات لا تزيد على 26px", () => {
    for (let run = 0; run < 30; run += 1) {
      const points = boltStroke(500, -20, 800, 16);
      for (let i = 1; i < points.length; i += 1) {
        const step = points[i].y - points[i - 1].y;
        expect(step).toBeGreaterThan(0);
        expect(step).toBeLessThanOrEqual(26);
        if (i < points.length - 1) expect(step).toBeGreaterThanOrEqual(10);
      }
    }
  });

  it("يبقى قريبًا من محور النقر مهما تعرّج", () => {
    for (let run = 0; run < 30; run += 1) {
      const points = boltStroke(400, 0, 600, 16);
      for (const point of points) {
        expect(Math.abs(point.x - 400)).toBeLessThan(150);
      }
    }
  });

  it("يعيد نقطة واحدة إن لم تكن هناك مسافة", () => {
    expect(boltStroke(200, 300, 300, 16)).toHaveLength(1);
  });
});

describe("branchStroke", () => {
  it("ينزل من نقطة البداية إلى النهاية المطلوبة", () => {
    const branch = branchStroke({ x: 250, y: 200 }, 320, 10, 1);
    expect(branch.length).toBeGreaterThan(1);
    expect(branch[0]).toEqual({ x: 250, y: 200 });
    expect(branch[branch.length - 1].y).toBe(320);
  });

  it("يميل إلى الجهة المطلوبة", () => {
    const right = branchStroke({ x: 0, y: 0 }, 120, 0, 1);
    const left = branchStroke({ x: 0, y: 0 }, 120, 0, -1);
    expect(right[right.length - 1].x).toBeGreaterThan(0);
    expect(left[left.length - 1].x).toBeLessThan(0);
  });

  it("يعيد نقطة واحدة إن لم تكن هناك مسافة", () => {
    expect(branchStroke({ x: 0, y: 100 }, 100, 10, 1)).toHaveLength(1);
  });
});
