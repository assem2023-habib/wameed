import { useEffect } from "react";
import { useThree } from "@react-three/fiber";

/**
 * يعاير مقاس اللوحة على صندوقها الفعلي بعد التخطيط.
 * أول قياس من R3F قد يلتقط ارتفاعًا قديمًا قبل استقرار sticky،
 * فتُرسم الكاميرا بنسبة خاطئة. نعيد المعايرة فقط عند اختلاف فعلي،
 * ونراقب اللوحة أيضًا حتى لا يعيد R3F المقاس القديم بعد تصحيحه.
 */
export function SyncCanvasSize() {
  const gl = useThree((state) => state.gl);
  const setSize = useThree((state) => state.setSize);

  useEffect(() => {
    const parent = gl.domElement.parentElement;
    if (!parent) return;

    const sync = () => {
      const width = parent.clientWidth;
      const height = parent.clientHeight;
      const canvas = gl.domElement;
      if (width <= 0 || height <= 0) return;
      if (canvas.clientWidth === width && canvas.clientHeight === height) return;
      setSize(width, height);
    };

    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(parent);
    observer.observe(gl.domElement);
    return () => observer.disconnect();
  }, [gl, setSize]);

  return null;
}
