/**
 * الواجهة العامة الوحيدة لميزة الإضاءة. لا تستورد من الداخل مباشرة.
 *   import { LightingStage } from "../features/lighting";
 */
export { LightingStage } from "./LightingStage";
export { LIGHTING_PRESETS } from "./config/presets";
export { DEFAULT_FEATURES, DEFAULT_PALETTE } from "./config/lighting.config";
export { computeFrame } from "./lib/motion";

export type {
  LightingFeatures,
  LightingFrame,
  LightingPalette,
  LightingPreset,
  LightingQuality,
  LightingStageProps,
  ScrollTarget,
} from "./types";
