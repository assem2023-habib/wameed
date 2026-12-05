import { Children, type ReactNode } from "react";

import { useStickyStack } from "./useStickyStack";

/**
 * تكدّس أقسام الشاشة كما في الرئيسية: كل ابن مباشر يصبح لوحة تُثبَّت إن ناسبت
 * الشاشة، ويغطّيها القسم التالي مع عمق (تصغير وتعتيم). الأبناء المباشرون فقط،
 * فلا يتغيّر أي تنسيق داخلي للأقسام.
 */
export function PageStack({ children }: { children: ReactNode }) {
  const stack = useStickyStack();

  return (
    <div ref={stack} className="stack">
      {Children.toArray(children).map((child, index) => (
        <div key={index} className="stack-panel">
          <div className="stack-inner">{child}</div>
        </div>
      ))}
    </div>
  );
}
