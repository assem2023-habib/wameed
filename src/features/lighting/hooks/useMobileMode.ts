import { useEffect, useState } from "react";

import { resolveMobile } from "../lib/quality";
import type { LightingQuality } from "../types";

const read = (mode: LightingQuality) =>
  typeof window === "undefined"
    ? false
    : resolveMobile(mode, window.innerWidth, window.matchMedia("(pointer:coarse)").matches);

/** وضع الهاتف (يؤثر على الجودة والحجم والمسافات)، يتحدّث عند تغيّر الحجم. */
export function useMobileMode(mode: LightingQuality): boolean {
  const [mobile, setMobile] = useState(() => read(mode));

  useEffect(() => {
    const update = () => setMobile(read(mode));
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [mode]);

  return mobile;
}
