import type { SiteContent } from "../content/types";
import { PageStack } from "../components/motion/PageStack";
import { MemberCard } from "../components/team/MemberCard";
import { ProcessSummary } from "../components/team/ProcessSummary";
import { TeamCharter } from "../components/team/TeamCharter";
import { Icon, type IconName } from "../components/ui/Icon";
import { localizeUrl } from "../routes/locale";

const STAT_ICONS: Record<string, IconName> = {
  team: "users",
  cycle: "clock",
  weekly: "verified",
  support: "shield",
};

export function TeamPage({ content }: { content: SiteContent }) {
  const copy = content.pages.team;
  const count = content.team.length;
  const fill = (text: string) => text.replaceAll("{count}", String(count));

  return (
    <PageStack>
      <section className="mx-auto w-full max-w-7xl px-6 pt-28 lg:pt-36">
        <div className="flex flex-wrap items-center justify-between gap-3" data-reveal-group>
          <span
            data-reveal
            className="inline-flex items-center gap-2 rounded-full bg-panel px-3 py-1 shadow-[0_0_12px_var(--accent-soft)]"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
            <bdi className="font-mono text-[10px] font-bold uppercase tracking-wider text-accent">
              {copy.eyebrow}
            </bdi>
          </span>

          <span
            data-reveal
            className="flex items-center gap-2 rounded-full bg-panel-deep px-3 py-1"
          >
            <Icon name="terminal" className="h-3.5 w-3.5 text-accent" />
            <span dir="ltr" className="font-mono text-[10px] text-muted">
              {copy.status}
            </span>
            <span className="h-1 w-1 rounded-full bg-accent" />
            <span dir="ltr" className="font-mono text-[10px] font-bold text-ink">
              {copy.cadence}
            </span>
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8" data-reveal-group>
            <h1
              data-reveal
              className="text-3xl font-black leading-tight tracking-tight text-ink sm:text-4xl lg:text-5xl"
            >
              {copy.titleLead}{" "}
              <span className="text-accent drop-shadow-[0_0_18px_var(--accent-glow)]">
                {copy.titleAccent}
              </span>{" "}
              {copy.titleTail}
            </h1>
            <p data-reveal className="mt-4 max-w-3xl text-base leading-8 text-muted">
              {fill(copy.summary)}
            </p>
          </div>

          <aside
            data-reveal
            className="rounded-xl bg-panel p-4 shadow-[0_0_20px_var(--accent-soft)] lg:col-span-4"
          >
            <div className="flex items-center justify-between pb-2">
              <span className="text-[11px] text-muted">{copy.roster.label}</span>
              <span dir="ltr" className="font-mono text-[10px] font-bold tracking-widest text-accent">
                {copy.roster.tag}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-panel-deep text-accent">
                <Icon name="bolt" className="h-6 w-6" />
              </span>
              <div>
                <div className="text-sm font-bold text-ink">
                  {fill(copy.roster.headline)}
                </div>
                <div className="text-[11px] text-muted">{copy.roster.note}</div>
              </div>
            </div>

            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-panel-deep">
              <span
                className="block h-full rounded-full bg-accent shadow-[0_0_8px_var(--accent-glow)]"
                style={{ width: `${copy.roster.progress}%` }}
              />
            </div>
          </aside>
        </div>

        <div
          data-reveal-group="soft"
          className="mt-8 grid grid-cols-2 gap-2 md:grid-cols-4"
        >
          {copy.stats.map((stat) => (
            <div
              key={stat.id}
              data-reveal
              className="flex items-center gap-2.5 rounded-lg bg-panel-soft p-3 transition-colors hover:bg-panel"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-panel text-accent">
                <Icon name={STAT_ICONS[stat.id] ?? "verified"} className="h-4 w-4" />
              </span>
              <div>
                <div className="text-[11px] font-bold leading-5 text-ink">
                  {fill(stat.value)}
                </div>
                <div dir="ltr" className="font-mono text-[10px] leading-4 text-muted">
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 py-14 lg:py-16">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div data-reveal-group>
            <p
              data-reveal
              className="mb-1 flex items-center gap-2 font-mono text-[11px] font-bold text-accent"
            >
              <Icon name="terminal" className="h-3.5 w-3.5" />
              <bdi>{copy.members.eyebrow}</bdi>
            </p>
            <h2 data-reveal className="text-2xl font-black tracking-tight text-ink sm:text-3xl">
              {copy.members.title}{" "}
              <span className="text-accent">{fill(copy.members.accent)}</span>
            </h2>
          </div>
          <p data-reveal className="max-w-md text-sm leading-7 text-muted">
            {copy.members.summary}
          </p>
        </div>

        <div
          data-reveal-group="soft"
          className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-3"
        >
          {copy.members.profiles.map((profile) => {
            const member = content.team.find((item) => item.id === profile.memberId);
            // بطاقة ساما وحدها تحمل رابط بورتفوليوها وسيرتها؛ بقية البطاقات تبقى كما هي.
            const links = profile.portfolioHref
              ? {
                  portfolio: {
                    href: localizeUrl(profile.portfolioHref, content.locale),
                    label: profile.portfolioLabel ?? "",
                  },
                  cv: profile.cvHref
                    ? { href: profile.cvHref, label: profile.cvLabel ?? "" }
                    : undefined,
                }
              : undefined;

            return (
              <MemberCard
                key={profile.memberId}
                profile={profile}
                name={member?.name ?? profile.handle}
                photo={member?.photo}
                links={links}
              />
            );
          })}
        </div>
      </section>

      <ProcessSummary copy={copy.process} />

      <TeamCharter copy={copy.charter} />

      <section className="mx-auto w-full max-w-5xl px-6 py-14 pb-24">
        <div
          data-reveal
          className="relative overflow-hidden rounded-2xl bg-panel p-8 text-center shadow-[0_0_40px_var(--accent-soft)] lg:p-12"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 start-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-accent/15 blur-3xl"
          />

          <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center gap-4">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-canvas text-accent shadow-[0_0_20px_var(--accent-glow)]">
              <Icon name="rocket" className="h-7 w-7" />
            </span>

            <span className="rounded-full bg-panel-deep px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-accent">
              <bdi>{copy.cta.pill}</bdi>
            </span>

            <h2 className="text-2xl font-black leading-tight tracking-tight text-ink sm:text-3xl">
              {copy.cta.titleLead}{" "}
              <span className="text-accent drop-shadow-[0_0_12px_var(--accent-glow)]">
                {copy.cta.accent}
              </span>{" "}
              {copy.cta.titleTail}
            </h2>
            <p className="text-sm leading-7 text-muted">{copy.cta.summary}</p>

            <div className="flex w-full flex-col items-center gap-3 pt-2 sm:w-auto sm:flex-row">
              <a
                href={localizeUrl("/#contact", content.locale)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-black text-accent-ink shadow-[0_0_24px_var(--accent-glow)] transition-all hover:brightness-110 active:scale-[0.98] sm:w-auto"
              >
                <Icon name="bolt" className="h-5 w-5" />
                {copy.cta.primary}
              </a>
              <a
                href={localizeUrl("/projects/", content.locale)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-panel-deep px-7 py-3.5 text-sm font-bold text-ink transition-colors hover:bg-panel-soft hover:text-accent sm:w-auto"
              >
                <Icon name="grid" className="h-5 w-5" />
                {copy.cta.secondary}
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-1">
              {copy.cta.trust.map((item) => (
                <span key={item} className="flex items-center gap-1 text-[11px] text-muted">
                  <Icon name="check" className="h-3.5 w-3.5 text-accent" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageStack>
  );
}
