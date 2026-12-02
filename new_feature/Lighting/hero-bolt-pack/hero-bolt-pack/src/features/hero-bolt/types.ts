/** الحركات التي يمكن تشغيلها/إيقافها (نفس خيارات لوحة التجربة في النموذج الأولي). */
export interface BoltFeatures {
  /** دوران + تنقل يمين/يسار مع السكرول */
  scroll: boolean;
  /** خفوت جزئي في منتصف الصفحة */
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

export type QualityMode = 'auto' | 'desktop' | 'mobile';

/** مخرجات الحساب لكل إطار: كل ما يلزم لرسم المشهد، بدون أي اعتماد على three. */
export interface BoltFrame {
  rotation: { x: number; y: number; z: number };
  position: { x: number; y: number };
  scale: number;
  /** الشفافية 0..1 (تُطبّق على المادتين) */
  opacity: number;
  faceEmissive: number;
  sideEmissive: number;
  rimIntensity: number;
  bloomStrength: number;
  dust: { y: number; rotY: number };
}

/** مدخلات حساب الإطار. */
export interface MotionInput {
  /** تقدّم السكرول المُنعَّم 0..1 */
  progress: number;
  /** الزمن بالثواني */
  time: number;
  /** موضع المؤشر المُنعَّم، كل محور في -1..1 */
  pointer: { x: number; y: number };
  /** نصف عرض العالم المرئي عند z=0 */
  halfWidth: number;
  mobile: boolean;
  features: BoltFeatures;
}
