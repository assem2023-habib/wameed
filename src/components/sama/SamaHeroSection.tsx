import { useEffect, useRef, useState } from "react";

import type { SamaContent } from "../../content/sama/sama.types";
import { SamaButton } from "./SamaButton";
import { useCountUp } from "./useCountUp";

/** p1: العنوان مع الكلمة المتبدلة، ثلاثة أزرار، العدادات، وهاتف بمحادثة ذكية. */
export function SamaHeroSection({
  content,
  onGo,
}: {
  content: SamaContent;
  onGo: (target: number) => void;
}) {
  const { hero } = content;
  const stats = useCountUp("p1");
  const typer = useRef<HTMLSpanElement>(null);
  const phone = useRef<HTMLDivElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const thread = hero.phone.thread;
  const [exchange, setExchange] = useState(0);
  // 0: السؤال وحده، 1: ثلاث نقاط كتابة، 2: الرد كاملًا.
  const [stage, setStage] = useState<0 | 1 | 2>(2);

  useEffect(() => {
    const el = typer.current;
    const words = hero.typewriterWords;
    if (!el || words.length < 2) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = words[0];
      return;
    }

    let word = 0;
    let length = words[0].length;
    let deleting = true;
    let timer = 0;

    const tick = () => {
      const target = words[word];
      let delay = deleting ? 55 : 95;
      length += deleting ? -1 : 1;
      el.textContent = target.slice(0, length);

      if (!deleting && length >= target.length) {
        deleting = true;
        delay = 1700;
      } else if (deleting && length <= 0) {
        deleting = false;
        word = (word + 1) % words.length;
        delay = 250;
      }

      timer = window.setTimeout(tick, delay);
    };

    timer = window.setTimeout(tick, 2600);
    return () => window.clearTimeout(timer);
  }, [hero.typewriterWords]);

  useEffect(() => {
    if (!thread.length) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setExchange(0);
      setStage(2);
      return;
    }

    const timers: number[] = [];
    const run = (index: number) => {
      setExchange(index);
      setStage(0);
      timers.push(window.setTimeout(() => setStage(1), 1500));
      timers.push(window.setTimeout(() => setStage(2), 2700));
      timers.push(window.setTimeout(() => run((index + 1) % thread.length), 8400));
    };

    run(0);
    return () => timers.forEach(window.clearTimeout);
  }, [thread]);

  useEffect(() => {
    const host = wrap.current;
    const card = phone.current;
    if (!host || !card) return;
    if (!window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) {
      return;
    }

    const move = (event: PointerEvent) => {
      const box = host.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width;
      const y = (event.clientY - box.top) / box.height;
      card.style.transition = "transform .12s ease-out";
      card.style.transform = `perspective(800px) rotateX(${((0.5 - y) * 20).toFixed(1)}deg) rotateY(${((x - 0.5) * 20).toFixed(1)}deg) scale(1.03)`;
      card.style.setProperty("--gx", `${x * 100}%`);
      card.style.setProperty("--gy", `${y * 100}%`);
    };

    const leave = () => {
      card.style.transition = "transform .7s cubic-bezier(.2,.8,.2,1)";
      card.style.transform = "";
    };

    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    return () => {
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <section className="s-page s-shown" id="p1">
      <div className="s-orb a" />
      <div className="s-orb b" />
      <div className="s-inner">
        <div className="s-copy">
          <span className="s-eyebrow">{hero.eyebrow}</span>
          <h1>
            {hero.titleBefore}{" "}
            <span className="s-typer s-accent" ref={typer}>
              {hero.typewriterWords[0]}
            </span>{" "}
            {hero.titleAfter}
          </h1>
          <p className="s-role">{hero.role}</p>
          <p className="s-lead">{hero.lead}</p>

          <div className="s-actions">
            <SamaButton
              label={hero.actions.primary}
              href={`mailto:${content.email}`}
              icon={
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M13 2 4 14h6l-1 8 9-12h-6z" />
                </svg>
              }
            />
            <SamaButton
              label={hero.actions.secondary}
              ghost
              onClick={() => onGo(4)}
            />
            <SamaButton
              label={hero.actions.cv}
              ghost
              href={content.cvHref}
              download="Sama_Alshoumary_CV.pdf"
              icon={
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 4v11M7 11l5 5 5-5M5 20h14" />
                </svg>
              }
            />
          </div>

          <div className="s-facts" ref={stats}>
            {hero.stats.map((stat) => (
              <div className="s-fact" key={stat.id}>
                <strong>
                  <span data-count={stat.count} data-decimals={stat.decimals ?? 0}>
                    {stat.count}
                  </span>
                  {stat.suffix ? <sup>{stat.suffix}</sup> : null}
                </strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="s-visual">
          <div className="s-phone-wrap" ref={wrap}>
            <div className="s-phone" ref={phone} aria-hidden="true">
              <div className="s-screen">
                <span className="s-notch" />
                <div className="s-appbar">
                  <span className="s-avatar">AI</span>
                  <div>
                    <b>{hero.phone.title}</b>
                    <small>{hero.phone.status}</small>
                  </div>
                </div>
                <div className="s-chat">
                  <div className="s-msg me show" key={`q-${exchange}`}>
                    {thread[exchange]?.question}
                  </div>
                  {stage === 1 ? (
                    <div className="s-msg ai show" key={`t-${exchange}`}>
                      <span className="s-dots3">
                        <i />
                        <i />
                        <i />
                      </span>
                    </div>
                  ) : null}
                  {stage === 2 ? (
                    <div className="s-msg ai show" key={`a-${exchange}`}>
                      {thread[exchange]?.answer}
                    </div>
                  ) : null}
                </div>
                <div className="s-composer">{hero.phone.composer}</div>
              </div>
            </div>

            {hero.phone.chips.map((chip, i) => (
              <span className={`s-chipf c${i + 1}`} key={chip}>
                <i />
                {chip}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="s-scrollhint">
        <i />
        {hero.scrollHint}
      </div>
    </section>
  );
}
