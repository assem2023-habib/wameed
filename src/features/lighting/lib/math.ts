export const clamp01 = (x: number): number => Math.min(1, Math.max(0, x));

/** smoothstep: انتقال ناعم من 0 إلى 1 بين a و b. */
export const smoothstep = (a: number, b: number, x: number): number => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;
