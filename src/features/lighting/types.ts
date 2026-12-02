import type { CSSProperties, ReactNode } from "react";

/** الحركات التي يمكن تشغيلها/إيقافها. */
export interface LightingFeatures {
  /** دوران + تنقل يمين/يسار مع تقدّم المسرح */
  scroll: boolean;
  /** خفوت جزئي في المنتصف */
  fade: boolean;
  /** طفو خفيف */
  float: boolean;
  /** تتبّع الماوس / اللمس */
  pointer: boolean;
  /** توهج نابض */
  pulse: boolean;
  /** دوران تلقائي مستمر */
  spin: boolean;
}

export type LightingQuality = "auto" | "desktop" | "mobile";

export type LightingPreset = "hero" | "demo" | "ambient" | "still";

/** مصدر تقدّم التمرير: حاوية المسرح نفسها أو الصفحة كاملة. */
export type ScrollTarget = "stage" | "page";

/** ألوان المشهد القابلة للاستبدال كاملة أو جزئيًا. */
export interface LightingPalette {
  background: string;
  accent: string;
  accentEmissive: string;
  white: string;
  whiteEmissive: string;
}

/** مخرجات الحساب لكل إطار: كل ما يلزم للرسم، بلا اعتماد على three. */
export interface LightingFrame {
  rotation: { x: number; y: number; z: number };
  position: { x: number; y: number };
  scale: number;
  /** الشفافية 0..1 */
  opacity: number;
  faceEmissive: number;
  sideEmissive: number;
  rimIntensity: number;
  bloomStrength: number;
  dust: { y: number; rotY: number };
}

/** مدخلات حساب الإطار. */
export interface MotionInput {
  /** تقدّم التمرير المُنعَّم 0..1 */
  progress: number;
  /** الزمن بالثواني */
  time: number;
  /** موضع المؤشر المُنعَّم، كل محور في -1..1 */
  pointer: { x: number; y: number };
  /** نصف عرض العالم المرئي عند z=0 */
  halfWidth: number;
  mobile: boolean;
  features: LightingFeatures;
}

/** قراءة حيّة تُستعمل في شريط HUD داخل المسرح فقط. */
export interface StageTelemetry {
  progress: number;
  opacity: number;
}

export interface LightingStageProps {
  preset?: LightingPreset;
  quality?: LightingQuality;
  /** تجاوز جزئي لحركات الـpreset. */
  features?: Partial<LightingFeatures>;
  scrollTarget?: ScrollTarget;
  palette?: Partial<LightingPalette>;
  /** خلفية المشهد الداكنة افتراضيًا؛ الشفافة تطفئ Bloom تلقائيًا. */
  background?: "scene" | "transparent";
  /** إيقاف الحركة عند تفعيل تقليل الحركة في النظام (افتراضي: true). */
  respectReducedMotion?: boolean;
  /** قراءة تقنية (scroll · vis · mode · bloom) أسفل المسرح. */
  showHud?: boolean;
  className?: string;
  style?: CSSProperties;
  /** يُعرض إذا لم يدعم المتصفح WebGL أو أثناء التحميل الكسول. */
  fallback?: ReactNode;
}
