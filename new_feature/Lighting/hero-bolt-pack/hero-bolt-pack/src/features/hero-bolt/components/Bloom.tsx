import { useEffect, useMemo, type MutableRefObject } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Vector2 } from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { BLOOM } from '../config/bolt.config';
import type { BoltFrame } from '../types';

interface Props {
  frame: MutableRefObject<BoltFrame>;
}

/**
 * التوهج (حاسوب فقط). نستخدم UnrealBloomPass الأصلي من three ليطابق النموذج الأولي تماماً.
 * بسبب الأولوية (1) يتولى هذا المكوّن الرسم بدل R3F. وعند إلغاء تركيبه يعود الرسم العادي تلقائياً.
 */
export function Bloom({ frame }: Props) {
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  const camera = useThree((s) => s.camera);
  const size = useThree((s) => s.size);
  const dpr = useThree((s) => s.viewport.dpr);

  const { composer, bloom } = useMemo(() => {
    const composer = new EffectComposer(gl);
    composer.addPass(new RenderPass(scene, camera));
    const bloom = new UnrealBloomPass(new Vector2(size.width, size.height), BLOOM.baseStrength, BLOOM.radius, BLOOM.threshold);
    composer.addPass(bloom);
    composer.addPass(new OutputPass());
    return { composer, bloom };
    // يُعاد البناء فقط عند تغيّر العناصر الأساسية، والحجم يُضبط في الـ effect أدناه
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gl, scene, camera]);

  useEffect(() => {
    composer.setPixelRatio(dpr);
    composer.setSize(size.width, size.height);
  }, [composer, size.width, size.height, dpr]);

  useEffect(() => () => composer.dispose(), [composer]);

  useFrame((_, delta) => {
    bloom.strength = frame.current.bloomStrength;
    composer.render(delta);
  }, 1);

  return null;
}
