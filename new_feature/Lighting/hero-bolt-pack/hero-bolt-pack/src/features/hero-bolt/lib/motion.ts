/**
 * قلب الحركة: دالة نقية بلا three ولا React ولا DOM.
 * أي تغيير في سلوك الصاعقة (تنقل، دوران، خفوت، توهج) يتم هنا + في config فقط،
 * وهي قابلة للاختبار مباشرة (motion.test.ts).
 */
import { DUST, GLOW, MOTION } from '../config/bolt.config';
import type { BoltFrame, MotionInput } from '../types';
import { smoothstep } from './math';

export function computeFrame({ progress: p, time: t, pointer, halfWidth, mobile, features }: MotionInput): BoltFrame {
  const { rotation: R, horizontal: H, fade: F } = MOTION;

  // الظهور: خفوت جزئي في المنتصف فقط حتى يبقى التنقل مرئياً
  let opacity = 1;
  if (features.fade) {
    const dip = smoothstep(F.outStart, F.outEnd, p) * (1 - smoothstep(F.inStart, F.inEnd, p));
    opacity = 1 - F.depth * dip;
  }

  // الدوران
  const rotation = {
    y:
      R.baseY +
      (features.scroll ? p * R.scrollTurns : 0) +
      (features.spin ? t * R.spinSpeed : 0) +
      (features.pointer ? pointer.x * R.pointerY : 0),
    x:
      (features.scroll ? Math.sin(p * Math.PI * 2) * R.tiltX : 0) +
      (features.pointer ? pointer.y * R.pointerX : 0),
    z: R.baseZ + (features.scroll ? Math.sin(p * Math.PI * 3) * R.wobbleZ : 0),
  };

  // الموضع: ذهاب وإياب أفقي (يسار → يمين → يسار → يمين)
  const spread = halfWidth * (mobile ? H.spreadMobile : H.spreadDesktop);
  const x = features.scroll ? -Math.cos(p * Math.PI * H.swings) * spread : -spread;
  const y =
    (features.scroll ? -p * MOTION.verticalDrift : 0) +
    (features.float ? Math.sin(t * MOTION.float.speed) * MOTION.float.amp : 0);

  const base = mobile ? MOTION.scale.mobile : MOTION.scale.desktop;
  const scale = base * (1 - MOTION.scale.fadeShrink + MOTION.scale.fadeShrink * opacity);

  // التوهج
  const pulse = features.pulse ? 0.5 + 0.5 * Math.sin(t * GLOW.pulseSpeed) : 0.5;

  return {
    rotation,
    position: { x, y },
    scale,
    opacity,
    faceEmissive: GLOW.faceEmissive.base + pulse * GLOW.faceEmissive.amp,
    sideEmissive: GLOW.sideEmissive,
    rimIntensity: GLOW.rim.base + pulse * GLOW.rim.amp,
    bloomStrength: (GLOW.bloom.base + pulse * GLOW.bloom.amp) * opacity,
    dust: { y: p * DUST.scrollLift, rotY: t * DUST.spinSpeed },
  };
}
