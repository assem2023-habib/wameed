import type { LightingFeatures, LightingPreset } from "../types";
import { DEFAULT_FEATURES, STILL_FEATURES } from "./lighting.config";

/** شخصيات جاهزة لكل سياق؛ يمكن تجاوز أي مفتاح عبر features. */
export const LIGHTING_PRESETS: Record<LightingPreset, LightingFeatures> = {
  /** الافتراضي المعتمد للصفحة الرئيسية. */
  hero: DEFAULT_FEATURES,
  /** صفحة العرض: كل الحركات، بلا دوران تلقائي. */
  demo: { ...DEFAULT_FEATURES, spin: false },
  /** خلفية هادئة: دوران مستمر بلا تمرير أو مؤشر. */
  ambient: {
    scroll: false,
    fade: false,
    float: true,
    pointer: true,
    pulse: true,
    spin: true,
  },
  /** إطار ثابت بلا أي حركة. */
  still: STILL_FEATURES,
};
