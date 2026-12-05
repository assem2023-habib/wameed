/**
 * حسابات مؤشر البرق وضربة البرق. كل الدوال نقية (عدا العشوائية) لتُختبر وحدها.
 * المسارات نُقاط بالبكسل داخل نافذة العرض.
 */

export interface BoltPoint {
  x: number;
  y: number;
}

/** طرف برق شعار وميض كنسبة من مربع 100×100؛ هو نقطة المؤشر الحقيقية. */
export const BOLT_TIP = { x: 40, y: 82 } as const;

/** حجم المؤشر بالبكسل. */
export const BOLT_SIZE = 34;

/** طول الضربة فوق نقطة النقر. */
export const STRIKE_LENGTH = { mouse: 380, touch: 260 } as const;

/** أقصر ضربة ممكنة، وأقصى ارتفاع للبداية فوق الشاشة. */
export const STRIKE_MIN_LENGTH = 90;
export const STRIKE_TOP_LIMIT = -20;

/** مقدار تعرّج البرق بالبكسل. */
export const STRIKE_JITTER = 16;

/** الحقول التي يبقى فيها المؤشر الأصلي ولا تُطلق ضربة. */
export const FIELD_SELECTOR = "input, textarea, select, [contenteditable]";

/** أول نقطة للضربة: أعلى من النقر بطول محدود، ولا تخرج من الشاشة إلا قليلًا. */
export function strikeOrigin(tipY: number, length: number): number {
  return Math.min(tipY - STRIKE_MIN_LENGTH, Math.max(STRIKE_TOP_LIMIT, tipY - length));
}

/**
 * مسار البرق الرئيسي من (x, fromY) نزولًا إلى (x, toY).
 * ينزل بخطوات 10–26px، وينحرف أفقيًا حتى ±jit مع سحب ربع المسافة نحو المحور،
 * وينتهي بنقطة تساوي نقطة النقر بالضبط.
 */
export function boltStroke(x: number, fromY: number, toY: number, jitter: number): BoltPoint[] {
  const points: BoltPoint[] = [{ x, y: fromY }];
  if (toY <= fromY) return points;

  let drift = x;

  while (points[points.length - 1].y < toY) {
    const last = points[points.length - 1];
    const damping = Math.min(1, (toY - last.y) / 50);
    drift += (Math.random() - 0.5) * jitter * 2 * damping - (drift - x) * 0.25;
    points.push({ x: drift, y: Math.min(toY, last.y + 10 + Math.random() * 16) });
  }

  const tip = points[points.length - 1];
  tip.x = x;
  tip.y = toY;

  return points;
}

/**
 * فرع جانبي من نقطة على المسار نزولًا إلى toY، بانحراف ثابت إلى جهة dir.
 * يعيد نقطة واحدة إن لم تكن هناك مسافة كافية، فيتجاهله المستدعي.
 */
export function branchStroke(
  from: BoltPoint,
  toY: number,
  jitter: number,
  dir: 1 | -1,
): BoltPoint[] {
  const points: BoltPoint[] = [{ x: from.x, y: from.y }];
  if (toY <= from.y) return points;

  let drift = from.x;

  while (points[points.length - 1].y < toY) {
    const last = points[points.length - 1];
    drift += (Math.random() - 0.5) * jitter * 2;
    points.push({
      x: drift + dir * (last.y - from.y) * 0.35,
      y: Math.min(toY, last.y + 8 + Math.random() * 12),
    });
  }

  return points;
}
