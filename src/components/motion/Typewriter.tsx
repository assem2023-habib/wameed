import { useEffect, useState } from "react";

const HOLD = 1700;
const TYPE = 75;
const ERASE = 38;
const GAP = 280;

/**
 * كلمة تُكتب وتُمسح ثم تليها التالية، كما في توثيق الحركات.
 * الكلمة الأولى مكتوبة في HTML المولّد مسبقاً، فتظهر كاملة بلا جافاسكربت
 * أو مع تقليل الحركة. والتوقف مؤقتاً عند إخفاء التبويبة.
 */
export function Typewriter({ words, className }: { words: string[]; className?: string }) {
  const [text, setText] = useState(words[0] ?? "");
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    if (words.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let index = words[0].length;
    let word = 0;
    let deleting = true;
    let timer = 0;

    setTyping(true);

    const tick = () => {
      if (document.hidden) {
        timer = window.setTimeout(tick, 400);
        return;
      }

      const current = words[word];

      if (!deleting) {
        index += 1;
        setText(current.slice(0, index));
        if (index >= current.length) {
          deleting = true;
          timer = window.setTimeout(tick, HOLD);
          return;
        }
        timer = window.setTimeout(tick, TYPE);
        return;
      }

      index -= 1;
      setText(current.slice(0, Math.max(index, 0)));
      if (index <= 0) {
        deleting = false;
        word = (word + 1) % words.length;
        timer = window.setTimeout(tick, GAP);
        return;
      }
      timer = window.setTimeout(tick, ERASE);
    };

    timer = window.setTimeout(tick, HOLD);

    return () => {
      window.clearTimeout(timer);
      setTyping(false);
    };
  }, [words]);

  return (
    <span className={`hero-typer ${typing ? "is-typing" : ""} ${className ?? ""}`}>
      <span aria-hidden="true">{text}</span>
      <span className="sr-only">{words.join("، ")}</span>
    </span>
  );
}
