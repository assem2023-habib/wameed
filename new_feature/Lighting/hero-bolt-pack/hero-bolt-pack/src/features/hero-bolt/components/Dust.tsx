import { useMemo, useRef, type MutableRefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Points } from 'three';
import { COLORS, DUST } from '../config/bolt.config';
import { seededRandom } from '../lib/random';
import type { BoltFrame } from '../types';

interface Props {
  frame: MutableRefObject<BoltFrame>;
}

/** جسيمات خلفية خفيفة تعطي عمقاً. */
export function Dust({ frame }: Props) {
  const points = useRef<Points>(null);

  const positions = useMemo(() => {
    const rand = seededRandom(7);
    const a = new Float32Array(DUST.count * 3);
    for (let i = 0; i < DUST.count; i++) {
      a[i * 3] = (rand() - 0.5) * 14;
      a[i * 3 + 1] = (rand() - 0.5) * 10;
      a[i * 3 + 2] = -rand() * 6 - 1;
    }
    return a;
  }, []);

  useFrame(() => {
    const p = points.current;
    if (!p) return;
    p.position.y = frame.current.dust.y;
    p.rotation.y = frame.current.dust.rotY;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color={COLORS.cyan}
        size={DUST.size}
        transparent
        opacity={DUST.opacity}
        depthWrite={false}
      />
    </points>
  );
}
