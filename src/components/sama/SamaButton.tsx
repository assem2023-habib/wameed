import { useRef, type FocusEvent, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";

interface SamaButtonProps {
  label: string;
  icon?: ReactNode;
  href?: string;
  onClick?: () => void;
  ghost?: boolean;
  type?: "button" | "submit";
  className?: string;
  download?: string;
  ariaLabel?: string;
  external?: boolean;
}

/**
 * زر ساما: دائرة تمتلئ من نقطة دخول الماوس وتنحسر إلى نقطة الخروج،
 * وتمتلئ من المركز عند التركيز بلوحة المفاتيح.
 */
export function SamaButton({
  label,
  icon,
  href,
  onClick,
  ghost = false,
  type = "button",
  className = "",
  download,
  ariaLabel,
  external = false,
}: SamaButtonProps) {
  const fill = useRef<HTMLSpanElement>(null);

  const reduced = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const radius = (x: number, y: number, w: number, h: number) =>
    Math.hypot(Math.max(x, w - x), Math.max(y, h - y)) + 1;

  const current = () => {
    const value = fill.current ? getComputedStyle(fill.current).clipPath : "none";
    return value && value !== "none" ? value : "circle(0px at 50% 50%)";
  };

  const run = (from: string, to: string, duration: number, easing: string) => {
    if (!fill.current || reduced()) return;
    fill.current.animate([{ clipPath: from }, { clipPath: to }], {
      duration,
      easing,
      fill: "forwards",
    });
  };

  const enter = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType === "touch") return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - box.left;
    const y = event.clientY - box.top;
    const from = current();
    run(
      from.startsWith("circle(0px") ? `circle(0px at ${x}px ${y}px)` : from,
      `circle(${radius(x, y, box.width, box.height)}px at ${x}px ${y}px)`,
      1000,
      "cubic-bezier(.25,.7,.2,1)",
    );
  };

  const leave = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType === "touch") return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - box.left;
    const y = event.clientY - box.top;
    run(current(), `circle(0px at ${x}px ${y}px)`, 700, "cubic-bezier(.4,0,.2,1)");
  };

  const focus = (event: FocusEvent<HTMLElement>) => {
    if (event.currentTarget.matches(":hover")) return;
    run("circle(0px at 50% 50%)", "circle(150% at 50% 50%)", 600, "ease-out");
  };

  const blur = () => run(current(), "circle(0px at 50% 50%)", 500, "ease-in");

  const body = (
    <>
      <span className="s-btn-label">
        {label}
        {icon}
      </span>
      <span className="s-btn-fill" aria-hidden="true" ref={fill}>
        <span className="s-btn-label">
          {label}
          {icon}
        </span>
      </span>
    </>
  );

  const classes = `s-btn${ghost ? " s-ghost" : ""}${className ? ` ${className}` : ""}`;
  const handlers = {
    onPointerEnter: enter,
    onPointerLeave: leave,
    onFocus: focus,
    onBlur: blur,
  };

  if (href) {
    return (
      <a
        className={classes}
        href={href}
        download={download}
        aria-label={ariaLabel}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener" : undefined}
        {...handlers}
      >
        {body}
      </a>
    );
  }

  return (
    <button className={classes} type={type} onClick={onClick} aria-label={ariaLabel} {...handlers}>
      {body}
    </button>
  );
}
