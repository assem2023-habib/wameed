import type { CSSProperties } from "react";

import type { SectionCopy, TeamMember } from "../../content/types";
import { BrandEmblem } from "../layout/BrandMark";
import { useTilt } from "../motion/useTilt";

function MemberCard({ member, index }: { member: TeamMember; index: number }) {
  const initial = member.name.trim().charAt(0);
  const tilt = useTilt<HTMLElement>();

  return (
    <article
      ref={tilt}
      data-tilt
      data-reveal
      style={
        {
          "--i": index,
          "--reveal-x": index % 2 ? "min(-55vw, -420px)" : "min(55vw, 420px)",
        } as CSSProperties
      }
      className="group flex flex-col items-center rounded-2xl bg-panel p-7 text-center ring-1 ring-line/70 transition-all duration-300 hover:ring-accent/45 hover:shadow-[0_0_30px_var(--accent-soft)] motion-safe:hover:-translate-y-0.5"
    >
      <div className="relative">
        <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full bg-panel-deep p-1.5 ring-2 ring-accent/60 shadow-[0_0_18px_var(--accent-glow)] transition-transform duration-300 motion-safe:group-hover:scale-105">
          {member.photo ? (
            <img
              src={member.photo}
              alt=""
              loading="lazy"
              decoding="async"
              className="h-full w-full rounded-full object-cover"
            />
          ) : (
            <BrandEmblem className="h-14 w-14" />
          )}
        </div>
        <span
          aria-hidden="true"
          className="absolute -bottom-1 -end-1 flex h-8 w-8 items-center justify-center rounded-full bg-accent text-sm font-black text-accent-ink shadow-[0_0_12px_var(--accent-glow)]"
        >
          {initial}
        </span>
      </div>

      <h3 className="mt-5 text-xl font-bold text-ink">{member.name}</h3>
      <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
        <bdi>{member.role}</bdi>
      </p>
      <p className="mt-3 text-sm leading-7 text-muted">{member.bio}</p>

      <ul className="mt-auto flex flex-wrap justify-center gap-1.5 pt-4">
        {member.skills.map((skill) => (
          <li
            key={skill}
            dir="ltr"
            className="rounded-brand bg-panel-deep px-2 py-0.5 font-mono text-[11px] leading-5 text-tech ring-1 ring-line/50"
          >
            {skill}
          </li>
        ))}
      </ul>
    </article>
  );
}

export function TeamSection({
  copy,
  members,
}: {
  copy: SectionCopy;
  members: TeamMember[];
}) {
  return (
    <section
      id="team"
      aria-labelledby="team-title"
      className="scroll-mt-24 py-16 lg:py-24"
    >
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-accent">
          <bdi>The engineering team</bdi>
        </p>
        <h2
          id="team-title"
          className="mt-3 text-3xl font-black tracking-tight text-ink sm:text-4xl"
        >
          {copy.title}
        </h2>
        <p className="mt-3 text-base leading-8 text-muted">{copy.summary}</p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-6">
        {members.map((member, index) => (
          <MemberCard key={member.id} member={member} index={index} />
        ))}
      </div>
    </section>
  );
}
