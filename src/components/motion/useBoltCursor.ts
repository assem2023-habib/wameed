import { useEffect, type RefObject } from "react";

import {
  BOLT_TIP,
  FIELD_SELECTOR,
  STRIKE_JITTER,
  STRIKE_LENGTH,
  boltStroke,
  branchStroke,
  strikeOrigin,
  type BoltPoint,
} from "./bolt";

/** زمن كشف الضربة من أعلى إلى أسفل، ثم تلاشيها. */
const REVEAL_MS = 130;
const FADE_MS = 470;
/** سقف الضربات المتزامنة كي لا تتراكم عند النقر السريع. */
const MAX_STRIKES = 6;
/** العناصر التي يكبر فوقها المؤشر. */
const HOT_SELECTOR = "a, button, [role='button'], summary, label";
/** أقصى حركة إصبع تُعدّ نقرًا لا تمريرًا. */
const TAP_TOLERANCE = 10;

interface Strike {
  start: number;
  accent: string;
  main: BoltPoint[];
  branches: BoltPoint[][];
  x: number;
  y: number;
  hit: boolean;
}

interface Ring {
  x: number;
  y: number;
  life: number;
  accent: string;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
}

export interface CursorTargets {
  cursor: RefObject<HTMLDivElement | null>;
  canvas: RefObject<HTMLCanvasElement | null>;
  flash: RefObject<HTMLDivElement | null>;
}

/**
 * يربط مؤشر البرق: يتبع الماوس بطرفه السفلي، ويكبر فوق الأزرار والروابط،
 * وعند الضغط يرسم ضربة برق تنتهي عند نقطة النقر. الرسم على canvas ولا يعمل
 * إلا أثناء وجود أثر، ويتوقف مع تبويب مخفي، ويحترم تقليل الحركة.
 */
export function useBoltCursor({ cursor, canvas, flash }: CursorTargets) {
  useEffect(() => {
    const cursorEl = cursor.current;
    const canvasEl = canvas.current;
    const flashEl = flash.current;
    if (!cursorEl || !canvasEl || !flashEl) return;

    const context = canvasEl.getContext("2d");
    if (!context) return;

    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const strikes: Strike[] = [];
    const rings: Ring[] = [];
    const sparks: Spark[] = [];
    let frame = 0;
    let tap: { x: number; y: number; id: number } | null = null;

    const sizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      canvasEl.style.width = `${window.innerWidth}px`;
      canvasEl.style.height = `${window.innerHeight}px`;
      canvasEl.width = Math.round(window.innerWidth * dpr);
      canvasEl.height = Math.round(window.innerHeight * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    // canvas لا يقبل متغيّرات CSS، فنقرأ لون التمييز الحالي وقت الضربة.
    const accent = () =>
      getComputedStyle(root).getPropertyValue("--accent").trim() || "#00d4ff";

    const stroke = (points: BoltPoint[], width: number, color: string, alpha: number) => {
      context.strokeStyle = color;
      context.globalAlpha = alpha;
      context.lineWidth = width;
      context.beginPath();
      context.moveTo(points[0].x, points[0].y);
      for (let i = 1; i < points.length; i += 1) {
        context.lineTo(points[i].x, points[i].y);
      }
      context.stroke();
    };

    const draw = () => {
      frame = 0;
      const calm = reduced.matches;
      const now = performance.now();

      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
      context.lineCap = "round";
      context.lineJoin = "round";

      for (let i = strikes.length - 1; i >= 0; i -= 1) {
        const item = strikes[i];
        const age = now - item.start;

        if (age > REVEAL_MS + FADE_MS) {
          strikes.splice(i, 1);
          continue;
        }

        const revealed = calm ? 1 : Math.min(1, age / REVEAL_MS);
        let alpha = age < REVEAL_MS ? 1 : 1 - (age - REVEAL_MS) / FADE_MS;
        if (!calm && age > 150 && age < 300 && Math.floor(age / 45) % 2) alpha *= 0.55;

        [item.main, ...item.branches].forEach((points, index) => {
          const visible = Math.min(
            points.length,
            Math.max(2, Math.ceil(revealed * (points.length - 1)) + 1),
          );
          const weight = index === 0 ? 1 : 0.6;
          const slice = points.slice(0, visible);
          context.shadowColor = item.accent;
          context.shadowBlur = 22;
          stroke(slice, 8 * weight, item.accent, alpha * 0.5);
          context.shadowBlur = 6;
          stroke(slice, 2.6 * weight, "#ffffff", alpha);
        });

        if (revealed >= 1 && !item.hit) {
          item.hit = true;
          rings.push({ x: item.x, y: item.y, life: 1, accent: item.accent });
          if (!calm) {
            for (let s = 0; s < 10; s += 1) {
              const angle = -Math.PI * Math.random();
              const speed = 2 + Math.random() * 4;
              sparks.push({
                x: item.x,
                y: item.y,
                vx: Math.cos(angle) * speed * 1.4,
                vy: Math.sin(angle) * speed,
                life: 1,
              });
            }
          }
        }
      }

      context.shadowBlur = 12;

      for (let i = rings.length - 1; i >= 0; i -= 1) {
        const ring = rings[i];
        ring.life -= 0.05;
        if (ring.life <= 0) {
          rings.splice(i, 1);
          continue;
        }
        context.strokeStyle = ring.accent;
        context.globalAlpha = ring.life;
        context.lineWidth = 2.5;
        context.beginPath();
        context.ellipse(
          ring.x,
          ring.y,
          (1 - ring.life) * 60 + 6,
          (1 - ring.life) * 18 + 2,
          0,
          0,
          Math.PI * 2,
        );
        context.stroke();
      }

      context.globalAlpha = 1;

      for (let i = sparks.length - 1; i >= 0; i -= 1) {
        const spark = sparks[i];
        spark.x += spark.vx;
        spark.y += spark.vy;
        spark.vx *= 0.94;
        spark.vy *= 0.94;
        spark.life -= 0.04;
        if (spark.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        context.strokeStyle = `rgba(255, 255, 255, ${spark.life})`;
        context.lineWidth = 2;
        context.beginPath();
        context.moveTo(spark.x, spark.y);
        context.lineTo(spark.x - spark.vx * 2, spark.y - spark.vy * 2);
        context.stroke();
      }

      context.globalAlpha = 1;
      context.shadowBlur = 0;
    };

    const tick = () => {
      frame = 0;
      draw();
      if (strikes.length || rings.length || sparks.length) kick();
    };

    function kick() {
      if (!frame) frame = requestAnimationFrame(tick);
    }

    // التكبير أو تغير كثافة الشاشة لا يرافقه حدث resize دائماً، فنعيد الضبط قبل كل ضربة.
    const syncCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      if (
        canvasEl.width !== Math.round(window.innerWidth * dpr) ||
        canvasEl.height !== Math.round(window.innerHeight * dpr)
      ) {
        sizeCanvas();
      }
    };

    const strike = (x: number, y: number, touch: boolean) => {
      syncCanvas();
      const length = touch ? STRIKE_LENGTH.touch : STRIKE_LENGTH.mouse;
      const main = boltStroke(x, strikeOrigin(y, length), y, STRIKE_JITTER);
      const reach = Math.max(3, Math.floor(main.length * 0.7));
      const branches: BoltPoint[][] = [];
      const wanted = touch ? 2 : 3;

      for (let i = 0; i < wanted; i += 1) {
        const origin = main[2 + Math.floor(Math.random() * Math.max(1, reach - 2))];
        if (!origin) continue;
        const end = Math.min(y - 8, origin.y + 45 + Math.random() * 60);
        const branch = branchStroke(origin, end, 10, Math.random() < 0.5 ? -1 : 1);
        if (branch.length > 1) branches.push(branch);
      }

      if (strikes.length >= MAX_STRIKES) strikes.shift();
      strikes.push({
        start: performance.now(),
        accent: accent(),
        main,
        branches,
        x,
        y,
        hit: false,
      });

      if (!touch) {
        cursorEl.classList.remove("is-zap");
        void cursorEl.offsetWidth;
        cursorEl.classList.add("is-zap");
      }

      if (!reduced.matches) {
        flashEl.style.setProperty("--fx", `${x}px`);
        flashEl.style.setProperty("--fy", `${y}px`);
        flashEl.classList.remove("is-go");
        void flashEl.offsetWidth;
        flashEl.classList.add("is-go");
      }

      if (touch && "vibrate" in navigator) navigator.vibrate(15);

      kick();
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;

      root.classList.add("wc-on");
      root.classList.remove("wc-idle");

      const target = event.target instanceof Element ? event.target : null;
      root.classList.toggle("wc-hide", Boolean(target?.closest(FIELD_SELECTOR)));
      cursorEl.classList.toggle("is-hot", Boolean(target?.closest(HOT_SELECTOR)));
      cursorEl.style.transform = `translate(${event.clientX}px, ${event.clientY}px) translate(-${BOLT_TIP.x}%, -${BOLT_TIP.y}%)`;
    };

    const onDown = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      const blocked = target?.closest(FIELD_SELECTOR) ?? target?.closest("[data-cursor='native']");

      if (event.pointerType === "mouse") {
        root.classList.add("wc-down");
        if (!blocked) strike(event.clientX, event.clientY, false);
        return;
      }

      // اللمس: ننتظر رفع الإصبع، فالضربة بعد تمرير الصفحة تكون مزعجة.
      tap = blocked ? null : { x: event.clientX, y: event.clientY, id: event.pointerId };
    };

    const onUp = (event: PointerEvent) => {
      root.classList.remove("wc-down");

      if (event.pointerType === "mouse" || !tap || tap.id !== event.pointerId) return;

      const distance = Math.hypot(event.clientX - tap.x, event.clientY - tap.y);
      const point = tap;
      tap = null;

      if (distance <= TAP_TOLERANCE) strike(point.x, point.y, true);
    };

    const onCancel = () => {
      root.classList.remove("wc-down");
      tap = null;
    };

    const onLeave = () => root.classList.add("wc-idle");
    const onBlur = () => root.classList.add("wc-idle");

    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(frame);
        frame = 0;
        return;
      }
      if (strikes.length || rings.length || sparks.length) kick();
    };

    sizeCanvas();

    window.addEventListener("resize", sizeCanvas);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("pointercancel", onCancel, { passive: true });
    window.addEventListener("blur", onBlur);
    root.addEventListener("mouseleave", onLeave);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.removeEventListener("resize", sizeCanvas);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onCancel);
      window.removeEventListener("blur", onBlur);
      root.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);

      cancelAnimationFrame(frame);
      strikes.length = 0;
      rings.length = 0;
      sparks.length = 0;
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);

      ["wc-on", "wc-idle", "wc-down", "wc-hide"].forEach((name) =>
        root.classList.remove(name),
      );
      cursorEl.removeAttribute("style");
      cursorEl.classList.remove("is-hot", "is-zap");
      flashEl.classList.remove("is-go");
    };
  }, [cursor, canvas, flash]);
}
