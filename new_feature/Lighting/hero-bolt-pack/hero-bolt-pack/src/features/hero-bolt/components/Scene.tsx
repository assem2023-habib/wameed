import { useEffect, useRef, type MutableRefObject } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import type { PerspectiveCamera } from 'three';
import { CAMERA, COLORS, MOTION } from '../config/bolt.config';
import { lerp } from '../lib/math';
import { computeFrame } from '../lib/motion';
import type { PointerTarget } from '../hooks/usePointer';
import type { BoltFeatures, BoltFrame } from '../types';
import { Bloom } from './Bloom';
import { Bolt } from './Bolt';
import { Dust } from './Dust';
import { Lights } from './Lights';
import { Studio } from './Studio';

interface Props {
  features: BoltFeatures;
  mobile: boolean;
  scrollProgress: MutableRefObject<number>;
  pointer: MutableRefObject<PointerTarget>;
}

/** تنعيم مستقل عن معدل الإطارات (يطابق عامل التنعيم لكل إطار عند 60fps). */
const damp = (current: number, target: number, k: number, delta: number) =>
  lerp(current, target, 1 - Math.pow(1 - k, delta * 60));

export function Scene({ features, mobile, scrollProgress, pointer }: Props) {
  const size = useThree((s) => s.size);
  const camera = useThree((s) => s.camera) as PerspectiveCamera;

  // على الشاشات الضيقة نبعد الكاميرا ليظهر الشكل كاملاً
  useEffect(() => {
    camera.position.z = size.width / size.height < CAMERA.narrowAspect ? CAMERA.zNarrow : CAMERA.zWide;
  }, [camera, size.width, size.height]);

  const smoothed = useRef({ progress: scrollProgress.current, px: 0, py: 0 });
  const frame = useRef<BoltFrame>(
    computeFrame({ progress: scrollProgress.current, time: 0, pointer: { x: 0, y: 0 }, halfWidth: 1, mobile, features }),
  );

  // الحساب الوحيد للإطار (أولوية -2 ليسبق بقية المكوّنات)
  useFrame((state, delta) => {
    const s = smoothed.current;
    s.progress = damp(s.progress, scrollProgress.current, MOTION.scrollSmoothing, delta);
    s.px = damp(s.px, pointer.current.x, MOTION.pointerSmoothing, delta);
    s.py = damp(s.py, pointer.current.y, MOTION.pointerSmoothing, delta);

    const halfWidth = Math.tan((camera.fov * Math.PI) / 360) * camera.position.z * camera.aspect;

    frame.current = computeFrame({
      progress: s.progress,
      time: state.clock.elapsedTime,
      pointer: { x: s.px, y: s.py },
      halfWidth,
      mobile,
      features,
    });
  }, -2);

  return (
    <>
      <color attach="background" args={[COLORS.background]} />
      <Studio />
      <Lights frame={frame} />
      <Dust frame={frame} />
      <Bolt frame={frame} />
      {!mobile && <Bloom frame={frame} />}
    </>
  );
}
