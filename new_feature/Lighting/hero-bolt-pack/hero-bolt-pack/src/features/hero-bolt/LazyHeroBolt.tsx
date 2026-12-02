'use client';

import { lazy, Suspense } from 'react';
import type { HeroBoltProps } from './HeroBolt';

/**
 * تحميل كسول: three.js (~مئات الـ KB) لا يدخل الحزمة الرئيسية،
 * بل يُحمّل بعد رسم الصفحة، فلا يتأثر أول عرض (LCP).
 */
const Impl = lazy(() => import('./HeroBolt'));

export function LazyHeroBolt(props: HeroBoltProps) {
  return (
    <Suspense fallback={null}>
      <Impl {...props} />
    </Suspense>
  );
}
