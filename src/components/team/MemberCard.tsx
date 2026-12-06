import type { TeamProfile } from "../../content/types";
import { Icon, type IconName } from "../ui/Icon";
import { useTilt } from "../motion/useTilt";

const AVATAR_ICONS: Record<string, IconName> = {
  server: "server",
  phone: "phone",
  code: "code",
};

const PHOTO_CLIP =
  "polygon(33% 7%, 67% 7%, 93% 33%, 93% 67%, 67% 93%, 33% 93%, 7% 67%, 7% 33%)";

export interface MemberLinks {
  portfolio?: { href: string; label: string };
  cv?: { href: string; label: string };
}

export function MemberCard({
  profile,
  name,
  photo,
  links,
}: {
  profile: TeamProfile;
  name: string;
  photo?: string;
  links?: MemberLinks;
}) {
  const tilt = useTilt<HTMLElement>();
  const linkClass =
    "inline-flex items-center gap-1.5 rounded-full border border-accent/40 px-2.5 py-1 font-mono text-[10px] font-bold text-accent transition-colors hover:bg-accent/10";

  return (
    <article
      ref={tilt}
      data-tilt
      data-reveal
      className="group relative flex flex-col justify-between rounded-xl bg-panel p-5 shadow-[0_4px_24px_rgba(0,0,0,0.25)] transition-shadow duration-300 hover:shadow-[0_0_24px_var(--accent-soft)]"
    >
      <div className="flex flex-col gap-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="relative flex h-16 w-16 shrink-0 items-center justify-center">
              <svg
                viewBox="0 0 100 100"
                aria-hidden="true"
                className="absolute inset-0 h-full w-full text-accent drop-shadow-[0_0_8px_var(--accent-glow)]"
              >
                <polygon
                  points="30,4 70,4 96,30 96,70 70,96 30,96 4,70 4,30"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                />
              </svg>
              {photo ? (
                <img
                  src={photo}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="relative z-10 h-full w-full object-cover"
                  style={{ clipPath: PHOTO_CLIP }}
                />
              ) : (
                <Icon
                  name={AVATAR_ICONS[profile.icon] ?? "code"}
                  className="relative z-10 h-6 w-6 text-accent"
                />
              )}
            </span>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-xl font-bold text-ink">{name}</h3>
                <span
                  dir="ltr"
                  className="rounded-full bg-accent/10 px-2 py-0.5 font-mono text-[10px] font-bold text-accent"
                >
                  {profile.handle}
                </span>
              </div>
              <span dir="ltr" className="text-[11px] text-muted">
                {profile.role}
              </span>
            </div>
          </div>

          <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-panel-deep px-2 py-1">
            <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
            <span dir="ltr" className="font-mono text-[10px] font-bold text-ink">
              {profile.status}
            </span>
          </span>
        </div>

        <div className="rounded-lg bg-panel-deep p-3">
          <div className="font-mono text-[10px] font-bold text-accent">
            {profile.philosophyLabel}
          </div>
          <p className="mt-1 text-sm leading-6 text-ink">
            «{profile.philosophy}»
          </p>
        </div>

        <div>
          <span className="block text-[11px] text-muted">{profile.stackLabel}</span>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {profile.stacks.map((stack) => (
              <span
                key={stack.label}
                dir="ltr"
                className={`rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold ${
                  stack.accent
                    ? "bg-accent/15 text-accent"
                    : "bg-panel-soft text-ink"
                }`}
              >
                {stack.label}
              </span>
            ))}
          </div>
        </div>

        <div>
          <span className="block text-[11px] text-muted">
            {profile.responsibilitiesLabel}
          </span>
          <ul className="mt-1.5 flex flex-col gap-1.5">
            {profile.responsibilities.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <Icon name="check" className="mt-1 h-3.5 w-3.5 shrink-0 text-accent" />
                <span className="text-xs leading-6 text-ink">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {links?.portfolio || links?.cv ? (
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          {links.portfolio ? (
            <a className={linkClass} href={links.portfolio.href}>
              <Icon name="grid" className="h-3 w-3" />
              {links.portfolio.label}
            </a>
          ) : null}
          {links.cv ? (
            <a className={linkClass} href={links.cv.href} download="Sama_Alshoumary_CV.pdf">
              <Icon name="arrow" className="h-3 w-3" />
              {links.cv.label}
            </a>
          ) : null}
        </div>
      ) : null}

      <div className="mt-4 flex items-center justify-between border-t border-line/60 pt-3">
        <span className="flex items-center gap-1.5 text-[10px] text-muted">
          <Icon name="hub" className="h-3.5 w-3.5 text-accent" />
          {profile.leadLabel}
        </span>
        <span dir="ltr" className="font-mono text-[10px] font-bold text-accent">
          {profile.coreTag}
        </span>
      </div>
    </article>
  );
}
