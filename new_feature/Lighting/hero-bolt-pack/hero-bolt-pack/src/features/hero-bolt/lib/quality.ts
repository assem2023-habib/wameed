import { MOBILE_BREAKPOINT } from '../config/bolt.config';
import type { QualityMode } from '../types';

/** هل يعمل WebGL أصلاً؟ (للرجوع إلى بديل ثابت بدل شاشة فارغة/خطأ) */
export function canUseWebGL(): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

/** يحدد وضع الهاتف: صريح من الـ prop، أو تلقائي (لمس أو عرض ضيق). */
export function resolveMobile(mode: QualityMode, width: number, coarsePointer: boolean): boolean {
  if (mode === 'mobile') return true;
  if (mode === 'desktop') return false;
  return coarsePointer || width < MOBILE_BREAKPOINT;
}
