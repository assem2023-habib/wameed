import { describe, expect, it } from 'vitest';
import { DEFAULT_FEATURES, MOTION } from '../config/bolt.config';
import type { MotionInput } from '../types';
import { computeFrame } from './motion';

const base: MotionInput = {
  progress: 0,
  time: 0,
  pointer: { x: 0, y: 0 },
  halfWidth: 4,
  mobile: false,
  features: DEFAULT_FEATURES,
};
const at = (progress: number, extra: Partial<MotionInput> = {}) => computeFrame({ ...base, progress, ...extra });

describe('computeFrame: التنقل الأفقي', () => {
  const spread = base.halfWidth * MOTION.horizontal.spreadDesktop;

  it('يبدأ من اليسار', () => expect(at(0).position.x).toBeCloseTo(-spread));
  it('يذهب لليمين عند ثلث الصفحة', () => expect(at(1 / 3).position.x).toBeCloseTo(spread));
  it('يرجع لليسار عند ثلثي الصفحة', () => expect(at(2 / 3).position.x).toBeCloseTo(-spread));
  it('ينتهي في اليمين', () => expect(at(1).position.x).toBeCloseTo(spread));

  it('لا يخرج عن الإطار المرئي أبداً', () => {
    for (let p = 0; p <= 1; p += 0.01) expect(Math.abs(at(p).position.x)).toBeLessThanOrEqual(spread + 1e-9);
  });

  it('مسافة الهاتف أقصر من الحاسوب', () => {
    expect(Math.abs(at(1, { mobile: true }).position.x)).toBeLessThan(Math.abs(at(1).position.x));
  });

  it('يثبت في اليسار عند إيقاف scroll', () => {
    const f = at(0.5, { features: { ...DEFAULT_FEATURES, scroll: false } });
    expect(f.position.x).toBeCloseTo(-spread);
  });
});

describe('computeFrame: الخفوت', () => {
  it('ظاهر بالكامل في البداية والنهاية', () => {
    expect(at(0).opacity).toBe(1);
    expect(at(1).opacity).toBe(1);
  });
  it('يصل لأدنى شفافية في المنتصف دون أن يختفي تماماً', () => {
    const o = at(0.5).opacity;
    expect(o).toBeCloseTo(1 - MOTION.fade.depth);
    expect(o).toBeGreaterThan(0);
  });
  it('يبقى 1 عند إيقاف fade', () => {
    expect(at(0.5, { features: { ...DEFAULT_FEATURES, fade: false } }).opacity).toBe(1);
  });
});

describe('computeFrame: التوهج والإيقاف', () => {
  it('التوهج النابض ضمن الحدود', () => {
    for (let t = 0; t < 10; t += 0.1) {
      const f = at(0, { time: t });
      expect(f.bloomStrength).toBeGreaterThanOrEqual(0.12 - 1e-9);
      expect(f.bloomStrength).toBeLessThanOrEqual(0.22 + 1e-9);
    }
  });
  it('بدون pulse يثبت التوهج', () => {
    const f = { ...DEFAULT_FEATURES, pulse: false };
    expect(at(0, { time: 0, features: f }).bloomStrength).toBe(at(0, { time: 1.3, features: f }).bloomStrength);
  });
  it('بدون float لا يتغير الارتفاع مع الزمن', () => {
    const f = { ...DEFAULT_FEATURES, float: false, scroll: false };
    expect(at(0, { time: 0, features: f }).position.y).toBe(at(0, { time: 2, features: f }).position.y);
  });
  it('لا يعتمد على التدوير التلقائي ما لم يُفعَّل spin', () => {
    expect(at(0, { time: 0 }).rotation.y).toBe(at(0, { time: 5 }).rotation.y);
  });
});
