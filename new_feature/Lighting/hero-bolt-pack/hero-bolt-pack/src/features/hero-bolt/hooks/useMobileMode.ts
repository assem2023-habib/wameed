import { useEffect, useState } from 'react';
import type { QualityMode } from '../types';
import { resolveMobile } from '../lib/quality';

const read = (mode: QualityMode) =>
  resolveMobile(mode, window.innerWidth, window.matchMedia('(pointer:coarse)').matches);

/** وضع الهاتف (يؤثر على الجودة والحجم والمسافات)، يتحدّث عند تغيّر حجم النافذة. */
export function useMobileMode(mode: QualityMode): boolean {
  const [mobile, setMobile] = useState(() => read(mode));

  useEffect(() => {
    const update = () => setMobile(read(mode));
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [mode]);

  return mobile;
}
