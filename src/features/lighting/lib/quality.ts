import { MOBILE_BREAKPOINT } from "../config/lighting.config";
import type { LightingQuality } from "../types";

/** هل يعمل WebGL أصلًا؟ (للرجوع إلى بديل ثابت بدل شاشة فارغة) */
export function canUseWebGL(): boolean {
  if (typeof document === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return !!(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

/** يحدد وضع الهاتف: صريح من الـprop، أو تلقائي (لمس أو عرض ضيق). */
export function resolveMobile(
  mode: LightingQuality,
  width: number,
  coarsePointer: boolean,
): boolean {
  if (mode === "mobile") return true;
  if (mode === "desktop") return false;
  return coarsePointer || width < MOBILE_BREAKPOINT;
}
