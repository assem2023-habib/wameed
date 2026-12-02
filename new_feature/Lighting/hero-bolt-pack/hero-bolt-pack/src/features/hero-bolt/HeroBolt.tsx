'use client';

import { useMemo, useState, type CSSProperties, type ReactNode } from 'react';
import { Canvas } from '@react-three/fiber';
import { ACESFilmicToneMapping } from 'three';
import { CAMERA, DEFAULT_FEATURES, DPR_MAX } from './config/bolt.config';
import { Scene } from './components/Scene';
import { useMobileMode } from './hooks/useMobileMode';
import { usePointer } from './hooks/usePointer';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useScrollProgress } from './hooks/useScrollProgress';
import { canUseWebGL } from './lib/quality';
import type { BoltFeatures, QualityMode } from './types';

export interface HeroBoltProps {
  /** auto = يكتشف الهاتف تلقائياً (لمس أو عرض < 768). desktop/mobile لفرض وضع معيّن. */
  quality?: QualityMode;
  /** تجاوز جزئي للحركات الافتراضية. */
  features?: Partial<BoltFeatures>;
  /** إيقاف الحركات عند تفعيل "تقليل الحركة" في نظام المستخدم (افتراضي: true). */
  respectReducedMotion?: boolean;
  /** z-index للطبقة الثابتة (خلف المحتوى: 0). */
  zIndex?: number;
  className?: string;
  /** يُعرض إذا لم يدعم المتصفح WebGL. */
  fallback?: ReactNode;
}

const STILL: Partial<BoltFeatures> = { scroll: false, float: false, pointer: false, pulse: false, spin: false };

/**
 * خلفية الصاعقة ثلاثية الأبعاد: طبقة ثابتة بملء الشاشة خلف الصفحة.
 * لا تستقبل نقرات (pointer-events: none) فلا تعيق المحتوى.
 */
export default function HeroBolt({
  quality = 'auto',
  features,
  respectReducedMotion = true,
  zIndex = 0,
  className,
  fallback = null,
}: HeroBoltProps) {
  const [webgl] = useState(canUseWebGL);
  const mobile = useMobileMode(quality);
  const reduced = useReducedMotion();
  const scrollProgress = useScrollProgress();
  const pointer = usePointer();

  const resolved = useMemo<BoltFeatures>(
    () => ({ ...DEFAULT_FEATURES, ...features, ...(respectReducedMotion && reduced ? STILL : null) }),
    [features, reduced, respectReducedMotion],
  );

  if (!webgl) return <>{fallback}</>;

  const style: CSSProperties = { position: 'fixed', inset: 0, zIndex, pointerEvents: 'none' };

  return (
    <div className={className} style={style} aria-hidden="true">
      <Canvas
        dpr={[1, mobile ? DPR_MAX.mobile : DPR_MAX.desktop]}
        camera={{ fov: CAMERA.fov, near: CAMERA.near, far: CAMERA.far, position: [0, 0, CAMERA.zWide] }}
        gl={{ antialias: true, powerPreference: 'high-performance', toneMapping: ACESFilmicToneMapping }}
      >
        <Scene features={resolved} mobile={mobile} scrollProgress={scrollProgress} pointer={pointer} />
      </Canvas>
    </div>
  );
}
