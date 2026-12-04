import { useEffect, useRef, useState } from "react";

const NUMBER = /^(\d+(?:\.\d+)?)([\s\S]*)$/;

/**
 * يعدّ الرقم من الصفر عند ظهوره، مع الحفاظ على اللاحقة النصية.
 * القيمة النهائية تبقى في HTML المولّد مسبقاً؛ والعدّ يبدأ بعد التركيب فقط.
 * النصوص غير الرقمية (مثل النطاقات) تُترك كما هي.
 */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [text, setText] = useState(value);

  useEffect(() => {
    setText(value);

    const node = ref.current;
    const match = NUMBER.exec(value);
    if (!node || !match) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const target = Number(match[1]);
    const suffix = match[2];
    const decimals = (match[1].split(".")[1] ?? "").length;
    const format = (number: number) => `${number.toFixed(decimals)}${suffix}`;
    let frame = 0;

    const step = (startedAt: number) => (now: number) => {
      const progress = Math.min(1, (now - startedAt) / 1400);
      const eased = 1 - Math.pow(1 - progress, 3);
      setText(format(target * eased));
      if (progress < 1) frame = requestAnimationFrame(step(startedAt));
      else setText(value);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setText(format(0));
        frame = requestAnimationFrame(step(performance.now()));
      },
      { threshold: 0.4 },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <span ref={ref} className={className}>
      {text}
    </span>
  );
}
