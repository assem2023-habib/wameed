import { useEffect, useRef, type MutableRefObject } from 'react';

export interface PointerTarget {
  x: number;
  y: number;
}

/** موضع المؤشر/اللمس بالنسبة للنافذة، كل محور في -1..1. */
export function usePointer(): MutableRefObject<PointerTarget> {
  const target = useRef<PointerTarget>({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      target.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      target.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  return target;
}
