import type { HTMLAttributes, ReactNode } from "react";

import { useCardGlow } from "../motion/useCardGlow";
import { Icon, type IconName } from "../ui/Icon";

/** غلاف البطاقة الموحّد: مساحة بصرية علوية، ملصقات، ثم جسم البطاقة. */
export function StageFrame({
  tag,
  number,
  icon,
  art,
  stageClassName = "",
  children,
}: {
  tag?: string;
  number?: string;
  icon?: IconName;
  art: ReactNode;
  stageClassName?: string;
  children: ReactNode;
}) {
  return (
    <div className="w-card__inner">
      <div className={`w-stage ${stageClassName}`} aria-hidden="true">
        <span className="w-stage__grid" />
        {tag ? (
          <span className="w-tag" dir="ltr">
            {tag}
          </span>
        ) : null}
        {number ? (
          <span className="w-num" dir="ltr">
            {number}
          </span>
        ) : null}
        {icon ? (
          <span className="w-stage__icon">
            <Icon name={icon} />
          </span>
        ) : null}
        <div className="w-stage__art">{art}</div>
      </div>
      <div className="w-card__body">{children}</div>
    </div>
  );
}

/** بطاقة تتبع المؤشر بالتوهّج دون إمالة، للبطاقات الطويلة. */
export function GlowCard({
  className = "",
  children,
  ...rest
}: HTMLAttributes<HTMLElement>) {
  const ref = useCardGlow<HTMLElement>();
  return (
    <article ref={ref} className={`w-card ${className}`.trim()} {...rest}>
      {children}
    </article>
  );
}
