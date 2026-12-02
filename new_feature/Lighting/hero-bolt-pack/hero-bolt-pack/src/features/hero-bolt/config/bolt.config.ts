/**
 * كل الأرقام القابلة للتعديل في مكان واحد.
 * القيم الحالية = آخر نسخة اعتمدتها في النموذج الأولي (lightning-3d.html):
 * توهج مخفّف + تنقل يمين/يسار + خفوت جزئي في المنتصف.
 */
import type { BoltFeatures } from '../types';

export const COLORS = {
  background: 0x070b22,
  cyan: 0x22e5ff,
  cyanEmissive: 0x08aacc,
  white: 0xffffff,
  whiteEmissive: 0xbfefff,
} as const;

/** نقاط مضلّع الصاعقة (y لأعلى) مأخوذة من صورة الشعار. */
export const BOLT_POINTS: ReadonlyArray<readonly [number, number]> = [
  [0, 1.42],
  [0.61, 1.38],
  [0, 0.38],
  [0.47, 0.35],
  [-0.47, -1.43],
  [-0.35, -0.17],
  [-0.67, -0.17],
];

export const EXTRUDE = {
  depth: 0.28,
  bevelThickness: 0.04,
  bevelSize: 0.035,
  bevelSegments: 3,
  curveSegments: 1,
} as const;

export const MATERIAL = {
  face: { roughness: 0.28, metalness: 0.15 },
  side: { roughness: 0.35, metalness: 0.05 },
} as const;

export const CAMERA = {
  fov: 40,
  near: 0.1,
  far: 100,
  /** المسافة على الشاشات العريضة */
  zWide: 6,
  /** المسافة على الشاشات الضيقة (portrait) حتى يظهر الشكل كاملاً */
  zNarrow: 8.2,
  /** نسبة العرض/الارتفاع التي دونها نعتبر الشاشة ضيقة */
  narrowAspect: 0.8,
} as const;

export const LIGHTS = {
  key: { color: 0xffffff, intensity: 2.2, position: [3, 4, 5] as const },
  rim: { color: COLORS.cyan, distance: 15, position: [-3, -1, 2] as const },
  environmentIntensity: 0.7,
  toneMappingExposure: 1.0,
} as const;

/** التوهج (Bloom). خُفِّف عن النسخة الأولى. لتعديله: عدّل strength فقط. */
export const BLOOM = {
  /** القيمة الأساسية في UnrealBloomPass (الكتلة الفعلية تُحسب لكل إطار من glow أدناه) */
  baseStrength: 0.2,
  radius: 0.3,
  threshold: 0.7,
} as const;

/** التوهج النابض: القيمة = base + pulse * amp  (pulse يتذبذب بين 0 و1) */
export const GLOW = {
  pulseSpeed: 2.4,
  faceEmissive: { base: 0.18, amp: 0.17 },
  sideEmissive: 0.1,
  rim: { base: 10, amp: 8 },
  bloom: { base: 0.12, amp: 0.1 },
} as const;

export const MOTION = {
  /** تنعيم السكرول (كلما قلّ كان أبطأ) */
  scrollSmoothing: 0.08,
  /** تنعيم المؤشر */
  pointerSmoothing: 0.06,

  rotation: {
    baseY: 0.5,
    scrollTurns: Math.PI * 3.2,
    spinSpeed: 0.7,
    pointerY: 0.45,
    pointerX: 0.25,
    tiltX: 0.45,
    baseZ: -0.12,
    wobbleZ: 0.12,
  },

  /**
   * التنقل الأفقي: x = -cos(progress * PI * swings) * spread
   * swings = 3 => يسار → يمين → يسار → يمين.
   * spread = نسبة من نصف العرض المرئي.
   */
  horizontal: { swings: 3, spreadDesktop: 0.62, spreadMobile: 0.45 },

  /** ميلان عمودي خفيف مع السكرول */
  verticalDrift: 0.8,

  float: { speed: 1.4, amp: 0.1 },

  scale: { desktop: 1.15, mobile: 0.95, fadeShrink: 0.2 },

  /** الخفوت الجزئي في المنتصف: opacity = 1 - depth * dip(progress) */
  fade: { depth: 0.8, outStart: 0.28, outEnd: 0.44, inStart: 0.56, inEnd: 0.72 },
} as const;

export const DUST = {
  count: 140,
  size: 0.03,
  opacity: 0.5,
  scrollLift: 1.5,
  spinSpeed: 0.02,
} as const;

/** الإعدادات الافتراضية للحركات (يمكن تجاوزها عبر props). */
export const DEFAULT_FEATURES: BoltFeatures = {
  scroll: true,
  fade: true,
  float: true,
  pointer: true,
  pulse: true,
  spin: false,
};

/** حد أقصى لـ devicePixelRatio. */
export const DPR_MAX = { desktop: 2, mobile: 1.5 } as const;

/** عرض أقل من هذا (أو لمس) = وضع الهاتف عند quality="auto". */
export const MOBILE_BREAKPOINT = 768;
