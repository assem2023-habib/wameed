import { useRef, type MutableRefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import type { PointLight } from 'three';
import { LIGHTS } from '../config/bolt.config';
import type { BoltFrame } from '../types';

interface Props {
  frame: MutableRefObject<BoltFrame>;
}

export function Lights({ frame }: Props) {
  const rim = useRef<PointLight>(null);

  useFrame(() => {
    if (rim.current) rim.current.intensity = frame.current.rimIntensity;
  });

  return (
    <>
      <directionalLight
        color={LIGHTS.key.color}
        intensity={LIGHTS.key.intensity}
        position={[...LIGHTS.key.position]}
      />
      <pointLight
        ref={rim}
        color={LIGHTS.rim.color}
        distance={LIGHTS.rim.distance}
        position={[...LIGHTS.rim.position]}
      />
    </>
  );
}
