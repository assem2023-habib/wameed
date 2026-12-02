import type { FormEvent } from "react";

import type { ContactPageCopy, SystemOption } from "../../content/types";
import { Notice } from "../feedback/Notice";
import { Icon, type IconName } from "../ui/Icon";
import type { BriefValues } from "./useBriefForm";

const FIELD_CLASS =
  "w-full rounded-lg bg-panel-deep px-4 py-2.5 text-sm text-ink ring-1 ring-line/70 transition-all placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-accent";

export function CardHeader({
  number,
  title,
  latin,
}: {
  number: string;
  title: string;
  latin: string;
}) {
  return (
    <div className="mb-5 flex items-center justify-between gap-3 border-t-2 border-t-accent/70 pt-4">
      <div className="flex items-center gap-2.5">
        <span className="rounded bg-accent/15 px-2 py-0.5 font-mono text-[11px] font-bold text-accent">
          {number}
        </span>
        <h2 className="text-base font-bold text-ink">{title}</h2>
      </div>
      <span dir="ltr" className="hidden font-mono text-[10px] text-muted sm:inline">
        {latin}
      </span>
    </div>
  );
}

export function BriefForm({
  copy,
  systems,
  values,
  errors,
  status,
  failure,
  update,
  toggleSystem,
  toggleInterest,
  selectBudget,
  selectTimeline,
  onSubmit,
}: {
  copy: ContactPageCopy;
  systems: SystemOption[];
  values: BriefValues;
  errors: Partial<Record<string, string>>;
  status: "idle" | "sending" | "success" | "error";
  failure: string;
  update: (field: "name" | "email" | "phone" | "idea", value: string) => void;
  toggleSystem: (id: string) => void;
  toggleInterest: (id: string) => void;
  selectBudget: (id: string) => void;
  selectTimeline: (id: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}) {
  const card = "rounded-xl bg-panel p-5 shadow-xl ring-1 ring-line/70";

  return (
    <form noValidate onSubmit={onSubmit} className="flex flex-col gap-5" id="brief">
      <section className={card}>
        <CardHeader
          number={copy.identity.number}
          title={copy.identity.title}
          latin={copy.identity.latin}
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label htmlFor="brief-name" className="mb-1.5 block text-xs text-muted">
              {copy.identity.name}
            </label>
            <div className="relative">
              <input
                id="brief-name"
                type="text"
                autoComplete="name"
                value={values.name}
                onChange={(event) => update("name", event.target.value)}
                placeholder={copy.identity.namePlaceholder}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "brief-name-error" : undefined}
                className={`${FIELD_CLASS} pe-10`}
              />
              <Icon
                name="users"
                className="pointer-events-none absolute end-3 top-3 h-4 w-4 text-muted"
              />
            </div>
            {errors.name ? (
              <p id="brief-name-error" className="mt-1 text-[11px] text-danger">
                {errors.name}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor="brief-email" className="mb-1.5 block text-xs text-muted">
              {copy.identity.email}
            </label>
            <div className="relative">
              <input
                id="brief-email"
                type="email"
                dir="ltr"
                autoComplete="email"
                value={values.email}
                onChange={(event) => update("email", event.target.value)}
                placeholder={copy.identity.emailPlaceholder}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "brief-email-error" : undefined}
                className={`${FIELD_CLASS} text-start pe-10`}
              />
              <Icon
                name="mail"
                className="pointer-events-none absolute end-3 top-3 h-4 w-4 text-muted"
              />
            </div>
            {errors.email ? (
              <p id="brief-email-error" className="mt-1 text-[11px] text-danger">
                {errors.email}
              </p>
            ) : null}
          </div>

          <div className="md:col-span-2">
            <label htmlFor="brief-phone" className="mb-1.5 block text-xs text-muted">
              {copy.identity.phone}
            </label>
            <div className="relative">
              <input
                id="brief-phone"
                type="tel"
                dir="ltr"
                autoComplete="tel"
                value={values.phone}
                onChange={(event) => update("phone", event.target.value)}
                placeholder={copy.identity.phonePlaceholder}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? "brief-phone-error" : undefined}
                className={`${FIELD_CLASS} text-start pe-10`}
              />
              <Icon
                name="phone"
                className="pointer-events-none absolute end-3 top-3 h-4 w-4 text-muted"
              />
            </div>
            {errors.phone ? (
              <p id="brief-phone-error" className="mt-1 text-[11px] text-danger">
                {errors.phone}
              </p>
            ) : null}
          </div>
        </div>
      </section>

      <section className={card}>
        <CardHeader
          number={copy.systems.number}
          title={copy.systems.title}
          latin={copy.systems.latin}
        />
        <p className="mb-4 text-xs leading-6 text-muted">{copy.systems.summary}</p>

        <div
          id="brief-serviceIds"
          role="group"
          aria-label={copy.systems.title}
          className="grid grid-cols-1 gap-2.5 md:grid-cols-2"
        >
          {systems.map((system) => {
            const active = values.serviceIds.includes(system.id);
            return (
              <label key={system.id} className="cursor-pointer select-none">
                <input
                  type="checkbox"
                  className="peer sr-only"
                  checked={active}
                  onChange={() => toggleSystem(system.id)}
                />
                <span
                  className={`flex h-full items-start gap-3 rounded-xl p-4 ring-1 transition-all peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent ${
                    active
                      ? "bg-accent/10 ring-accent/70 shadow-[0_0_18px_var(--accent-soft)]"
                      : "bg-panel-deep ring-line/70 hover:ring-accent/50"
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                      active
                        ? "border-accent bg-accent text-accent-ink"
                        : "border-line text-transparent"
                    }`}
                  >
                    <Icon name="check" className="h-3 w-3" />
                  </span>
                  <span className="flex-1">
                    <span className="flex items-center justify-between gap-2">
                      <span
                        className={`text-sm font-bold ${active ? "text-accent" : "text-ink"}`}
                      >
                        {system.label}
                      </span>
                      <Icon
                        name={system.icon as IconName}
                        className="h-4 w-4 shrink-0 text-accent"
                      />
                    </span>
                    <span className="mt-1 block text-[11px] leading-5 text-muted">
                      {system.summary}
                    </span>
                  </span>
                </span>
              </label>
            );
          })}
        </div>
        {errors.serviceIds ? (
          <p className="mt-2 text-[11px] text-danger">{errors.serviceIds}</p>
        ) : null}
      </section>

      <section className={card}>
        <CardHeader
          number={copy.scale.number}
          title={copy.scale.title}
          latin={copy.scale.latin}
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label htmlFor="brief-budget" className="mb-1.5 block text-xs text-muted">
              {copy.scale.budgetLabel}
            </label>
            <div className="relative">
              <select
                id="brief-budget"
                value={values.budgetId}
                onChange={(event) => selectBudget(event.target.value)}
                className={`${FIELD_CLASS} cursor-pointer appearance-none pe-10`}
              >
                <option value="">—</option>
                {copy.scale.budgets.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>
              <Icon
                name="arrow"
                className="pointer-events-none absolute end-3 top-3 h-4 w-4 -rotate-90 text-muted"
              />
            </div>
          </div>

          <div>
            <label htmlFor="brief-timeline" className="mb-1.5 block text-xs text-muted">
              {copy.scale.timelineLabel}
            </label>
            <div className="relative">
              <select
                id="brief-timeline"
                value={values.timelineId}
                onChange={(event) => selectTimeline(event.target.value)}
                className={`${FIELD_CLASS} cursor-pointer appearance-none pe-10`}
              >
                <option value="">—</option>
                {copy.scale.timelines.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>
              <Icon
                name="clock"
                className="pointer-events-none absolute end-3 top-3 h-4 w-4 text-muted"
              />
            </div>
          </div>
        </div>
      </section>

      <section className={card}>
        <CardHeader
          number={copy.brief.number}
          title={copy.brief.title}
          latin={copy.brief.latin}
        />

        <label htmlFor="brief-idea" className="mb-1.5 block text-xs text-muted">
          {copy.brief.ideaLabel}
        </label>
        <textarea
          id="brief-idea"
          rows={4}
          value={values.idea}
          onChange={(event) => update("idea", event.target.value)}
          placeholder={copy.brief.ideaPlaceholder}
          aria-invalid={Boolean(errors.idea)}
          aria-describedby={errors.idea ? "brief-idea-error" : undefined}
          className={`${FIELD_CLASS} resize-y`}
        />
        {errors.idea ? (
          <p id="brief-idea-error" className="mt-1 text-[11px] text-danger">
            {errors.idea}
          </p>
        ) : null}

        <p className="mb-2 mt-4 text-xs text-muted">{copy.brief.interestsLabel}</p>
        <div className="flex flex-wrap gap-2">
          {copy.brief.interests.map((interest) => {
            const active = values.interestIds.includes(interest.id);
            return (
              <button
                key={interest.id}
                type="button"
                aria-pressed={active}
                onClick={() => toggleInterest(interest.id)}
                className={`rounded-full px-3 py-1.5 text-[11px] ring-1 transition-all ${
                  active
                    ? "bg-accent/10 font-bold text-accent ring-accent/60"
                    : "bg-panel-deep text-muted ring-line/70 hover:text-accent hover:ring-accent/40"
                }`}
              >
                {interest.label}
              </button>
            );
          })}
        </div>

        <div className="mt-6 border-t border-line/60 pt-5">
          <button
            type="submit"
            disabled={status === "sending"}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-black text-accent-ink shadow-[0_0_22px_var(--accent-glow)] transition-all hover:brightness-110 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70"
          >
            <Icon name="rocket" className="h-5 w-5" />
            {status === "sending" ? copy.sending : copy.submit}
          </button>

          {status === "success" ? (
            <div className="mt-3">
              <Notice variant="success" title={copy.success} />
            </div>
          ) : null}

          {status === "error" ? (
            <div className="mt-3">
              <Notice variant="error" title={failure || copy.errors.error} />
            </div>
          ) : null}
        </div>
      </section>
    </form>
  );
}
