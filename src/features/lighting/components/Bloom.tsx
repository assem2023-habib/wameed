import { useEffect, useMemo, type RefObject } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Vector2 } from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";

import { BLOOM } from "../config/lighting.config";
import type { LightingFrame } from "../types";

interface Props {
  frame: RefObject<LightingFrame>;
}

/**
 * التوهج (حاسوب فقط). UnrealBloomPass الأصلي ليطابق النموذج تمامًا.
 * أولوية الرسم 1 تجعل هذا المكوّن يتولى الرسم بدل R3F.
 */
export function Bloom({ frame }: Props) {
  const gl = useThree((state) => state.gl);
  const scene = useThree((state) => state.scene);
  const camera = useThree((state) => state.camera);
  const size = useThree((state) => state.size);
  const dpr = useThree((state) => state.viewport.dpr);

  const { composer, bloom } = useMemo(() => {
    const instance = new EffectComposer(gl);
    instance.addPass(new RenderPass(scene, camera));
    const pass = new UnrealBloomPass(
      new Vector2(size.width, size.height),
      BLOOM.baseStrength,
      BLOOM.radius,
      BLOOM.threshold,
    );
    instance.addPass(pass);
    instance.addPass(new OutputPass());
    return { composer: instance, bloom: pass };
    // الحجم يُضبط في التأثير أدناه، فلا داعي لإعادة البناء عند كل تغيير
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
