import { useEffect, type RefObject } from "react";

/** العناصر التي تفرح القطة فوقها. */
const CLICKABLE =
  ".s-sv, .s-pj, .s-dot, .s-theme, .s-theme-opt, .s-lang, .s-btn, .s-chipbtn, .s-top, .s-m-close, a, button, [role='button'], summary, label, select, input[type='checkbox'], input[type='radio']";
/** حقول الكتابة: تختفي القطة ويظهر مؤشر النص. */
const TEXTUAL =
  "input:not([type='checkbox']):not([type='radio']):not([type='button']):not([type='submit']), textarea, [contenteditable='true']";
/** موضع الأنف داخل مربع 40×40. */
const HOT_X = 20;
const HOT_Y = 25;
const IDLE_MS = 9000;

const PAW =
  '<svg viewBox="0 0 24 24"><ellipse cx="12" cy="16" rx="5.5" ry="4.6"/><circle cx="5" cy="10.5" r="2.3"/><circle cx="9.6" cy="6.6" r="2.3"/><circle cx="14.4" cy="6.6" r="2.3"/><circle cx="19" cy="10.5" r="2.3"/></svg>';

/** يبني حلقة النقر وأربع بصمات، ثم يزيلها بعد انتهاء حركتها. */
function burst(host: HTMLElement, x: number, y: number) {
  const ring = document.createElement("i");
  ring.className = "sc-fx sc-ring";
  ring.style.cssText = `left:${x}px;top:${y}px;width:46px;height:46px`;
  host.appendChild(ring);
  ring
    .animate(
      [
        { transform: "translate(-50%,-50%) scale(.2)", opacity: 0.9 },
        { transform: "translate(-50%,-50%) scale(1.7)", opacity: 0 },
      ],
      { duration: 540, easing: "cubic-bezier(.2,.8,.2,1)" },
    )
    .addEventListener("finish", () => ring.remove());

  for (let i = 0; i < 4; i += 1) {
    const angle = -Math.PI / 2 + (i - 1.5) * 0.8 + (Math.random() - 0.5) * 0.35;
    const distance = 36 + Math.random() * 20;
    const dx = Math.cos(angle) * distance;
    const dy = Math.sin(angle) * distance;
    const size = 24;
    const half = size / 2;

    const paw = document.createElement("i");
    paw.className = "sc-fx sc-paw";
    paw.style.cssText = `left:${x}px;top:${y}px;width:${size}px;height:${size}px;fill:${
      i % 2 ? "var(--accent-2)" : "var(--accent)"
    }`;
    paw.innerHTML = PAW;
    host.appendChild(paw);

    const rotate = angle * 57.3 + 90;
    paw
      .animate(
        [
          { transform: `translate(${-half}px,${-half}px) scale(.3) rotate(0deg)`, opacity: 1, offset: 0 },
          {
            transform: `translate(${dx * 0.7 - half}px,${dy * 0.7 - half}px) scale(1) rotate(${rotate}deg)`,
            opacity: 1,
            offset: 0.55,
          },
          {
            transform: `translate(${dx - half}px,${dy - half}px) scale(.9) rotate(${rotate}deg)`,
            opacity: 0,
            offset: 1,
          },
        ],
        {
          duration: 680 + i * 60,
          easing: "cubic-bezier(.2,.8,.2,1)",
          delay: i * 25,
          fill: "backwards",
        },
      )
      .addEventListener("finish", () => paw.remove());
  }
}

/**
 * فيزياء مؤشر القطة: لحاق ناعم يبدأ بطيئًا، ميلان وانضغاط مع السرعة، نظرة
 * بأعينها، طرفة وارتعاش أذن، نوم بعد خمول، وحلقة وبصمات عند النقر.
 * يعمل على أجهزة المؤشر الدقيق فقط، ويبقى ظاهرًا مع تقليل الحركة بلا تشويه.
 */
export function useCatCursor(ref: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const body = el.firstElementChild as HTMLElement | null;
    const host = el.parentElement ?? document.body;

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let cx = x;
    let cy = y;
    let px = cx;
    let py = cy;
    let rotation = 0;
    let squash = 0;
    let lookX = 0;
    let lookY = 0;
    let ease = 0.1;
    let awake = false;
    let frame = 0;
    let idleTimer = 0;
    let blinkTimer = 0;
    let twitchTimer = 0;
    let stopped = false;

    const restart = (name: string) => {
      el.classList.remove(name);
      void el.offsetWidth;
      el.classList.add(name);
    };

    const wake = () => {
      awake = true;
      el.classList.remove("is-sleep", "is-pop");
      if (!reduced.matches) restart("is-wake");
    };

    const sleep = () => {
      awake = false;
      el.classList.add("is-sleep");
    };

    const bumpIdle = () => {
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(sleep, IDLE_MS);
    };

    const tick = () => {
      if (stopped) return;
      frame = requestAnimationFrame(tick);
      if (document.hidden) return;

      const factor = reduced.matches ? 1 : ease;
      if (ease < 0.34) ease += 0.004;

      cx += (x - cx) * factor;
      cy += (y - cy) * factor;

      const vx = cx - px;
      const vy = cy - py;
      px = cx;
      py = cy;
      const speed = Math.hypot(vx, vy);

      el.style.transform = `translate3d(${(cx - HOT_X).toFixed(1)}px,${(cy - HOT_Y).toFixed(1)}px,0)`;

      if (reduced.matches || !body) return;

      rotation += (Math.max(-20, Math.min(20, vx * 1.1)) - rotation) * 0.18;
      squash += (Math.min(speed * 0.012, 0.22) - squash) * 0.2;
      body.style.transform = `rotate(${rotation.toFixed(2)}deg) scale(${(1 + squash * 0.6).toFixed(3)},${(
        1 -
        squash * 0.6
      ).toFixed(3)})`;

      if (speed > 0.6) {
        lookX = vx / speed;
        lookY = vy / speed;
      } else {
        lookX *= 0.9;
        lookY *= 0.9;
      }

      el.style.setProperty("--lx", lookX.toFixed(2));
      el.style.setProperty("--ly", lookY.toFixed(2));
    };

    const onAnimationEnd = (event: AnimationEvent) => {
      if (event.animationName === "sc-pop") el.classList.remove("is-pop");
      if (event.animationName === "sc-wake") el.classList.remove("is-wake");
      if (event.animationName === "sc-bounce") el.classList.remove("is-bounce");
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      x = event.clientX;
      y = event.clientY;
      el.classList.add("is-on");
      if (!awake) wake();
      bumpIdle();
    };

    const onOver = (event: Event) => {
      const target = event.target instanceof Element ? event.target : null;
      if (!target) return;
      const textual = Boolean(target.closest(TEXTUAL));
      root.classList.toggle("sc-native", textual);
      el.classList.toggle("is-hidden", textual);
      el.classList.toggle("is-hover", !textual && Boolean(target.closest(CLICKABLE)));
    };

    const onDown = (event: PointerEvent) => {
      if (event.button !== 0 || event.pointerType === "touch") return;
      el.classList.remove("is-bounce");
      el.classList.add("is-down");
    };

    const onUp = (event: PointerEvent) => {
      if (!el.classList.contains("is-down")) return;
      el.classList.remove("is-down");
      if (reduced.matches) return;
      restart("is-bounce");
      burst(host, event.clientX, event.clientY);
    };

    const onCancel = () => el.classList.remove("is-down");
    const onEnter = () => el.classList.add("is-on");
    const onLeave = () => el.classList.remove("is-on");

    const blink = () => {
      if (stopped) return;
      if (!el.classList.contains("is-sleep")) {
        el.classList.add("is-blink");
        window.setTimeout(() => el.classList.remove("is-blink"), 130);
        if (Math.random() < 0.25) {
          window.setTimeout(() => {
            el.classList.add("is-blink");
            window.setTimeout(() => el.classList.remove("is-blink"), 110);
          }, 240);
        }
      }
      blinkTimer = window.setTimeout(blink, 2500 + Math.random() * 3000);
    };

    const twitch = () => {
      if (stopped) return;
      if (!reduced.matches && !el.classList.contains("is-sleep")) {
        el.classList.add("is-twitch");
        window.setTimeout(() => el.classList.remove("is-twitch"), 340);
      }
      twitchTimer = window.setTimeout(twitch, 5000 + Math.random() * 4000);
    };

    root.classList.add("sc-on");
    el.classList.add("is-sleep", "is-pop");
    requestAnimationFrame(() => el.classList.add("is-on"));
    el.addEventListener("animationend", onAnimationEnd);

    tick();
    blink();
    twitch();
    bumpIdle();

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, true);
    document.addEventListener("pointerdown", onDown, true);
    document.addEventListener("pointerup", onUp, true);
    document.addEventListener("pointercancel", onCancel, true);
    root.addEventListener("mouseleave", onLeave);
    root.addEventListener("mouseenter", onEnter);

    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      window.clearTimeout(idleTimer);
      window.clearTimeout(blinkTimer);
      window.clearTimeout(twitchTimer);

      el.removeEventListener("animationend", onAnimationEnd);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver, true);
      document.removeEventListener("pointerdown", onDown, true);
      document.removeEventListener("pointerup", onUp, true);
      document.removeEventListener("pointercancel", onCancel, true);
      root.removeEventListener("mouseleave", onLeave);
      root.removeEventListener("mouseenter", onEnter);
      root.classList.remove("sc-on", "sc-native");

      el.className = "sc";
      el.removeAttribute("style");
      if (body) body.removeAttribute("style");
      host.querySelectorAll(".sc-fx").forEach((node) => node.remove());
    };
  }, [ref]);
}
