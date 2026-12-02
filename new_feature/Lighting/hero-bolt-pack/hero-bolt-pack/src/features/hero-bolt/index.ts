/**
 * الواجهة العامة للميزة. استخدم هذا الملف فقط من خارج المجلد.
 *   import { HeroBolt } from '@/features/hero-bolt';
 * (النسخة المُصدَّرة محمّلة كسولاً، ومنفصلة عن الحزمة الرئيسية)
 */
export { LazyHeroBolt as HeroBolt } from './LazyHeroBolt';
export type { HeroBoltProps } from './HeroBolt';
export type { BoltFeatures, QualityMode } from './types';
export { DEFAULT_FEATURES } from './config/bolt.config';
