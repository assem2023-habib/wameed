import type { SamaThemeId } from "./sama.types";

/** مفتاح الحفظ في المتصفح، كما في توثيق المظاهر. */
export const SAMA_THEME_KEY = "sama-theme";

/** السمة التي تحمل المظهر المختار؛ خاصة بساما فلا تلمس ثيم موقع وميض. */
export const SAMA_THEME_ATTR = "sTheme";

export const SAMA_THEME_IDS = [
  "neon",
  "light",
  "sunset",
  "forest",
  "royal",
  "gold",
  "rose",
  "mint",
] as const;

export interface SamaTheme {
  id: SamaThemeId;
  /** ألوان المعاينة في القائمة: الخلفية، المميّز، والمميّز الثاني. */
  preview: { ink: string; accent: string; accent2: string };
}

/** ترتيب القائمة وألوان معايناتها، مطابقة لكتل المظاهر في sama-tokens.css. */
export const SAMA_THEMES: SamaTheme[] = [
  { id: "neon", preview: { ink: "#0A1128", accent: "#22E4FF", accent2: "#8B7BFF" } },
  { id: "light", preview: { ink: "#F4F7FF", accent: "#0A84C9", accent2: "#6A4DFF" } },
  { id: "sunset", preview: { ink: "#1B1020", accent: "#FF7A59", accent2: "#FFC857" } },
  { id: "forest", preview: { ink: "#06140E", accent: "#2EE59D", accent2: "#B6F23B" } },
  { id: "royal", preview: { ink: "#120A2B", accent: "#C084FC", accent2: "#F472B6" } },
  { id: "gold", preview: { ink: "#050505", accent: "#FFC53D", accent2: "#FF8A3D" } },
  { id: "rose", preview: { ink: "#FFF5F2", accent: "#C2255C", accent2: "#F08C00" } },
  { id: "mint", preview: { ink: "#F0FBF6", accent: "#0A7F55", accent2: "#2563EB" } },
];

/** يحمي من أي قيمة محفوظة قديمة أو مكتوبة يدويًا. */
export function isSamaThemeId(value: string | null | undefined): value is SamaThemeId {
  return typeof value === "string" && (SAMA_THEME_IDS as readonly string[]).includes(value);
}
