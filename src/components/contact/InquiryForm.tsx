import type { ContactFormCopy, Locale, Service } from "../../content/types";
import { Notice } from "../feedback/Notice";
import { Icon } from "../ui/Icon";
import { useInquiryForm } from "./useInquiryForm";

const FIELD_CLASS =
  "mt-1.5 w-full rounded-lg bg-panel-deep px-3.5 py-3 text-sm text-ink ring-1 ring-line/70 placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent";

export function InquiryForm({
  copy,
  services,
  locale,
}: {
  copy: ContactFormCopy;
  services: Service[];
  locale: Locale;
}) {
  const { values, errors, status, failure, update, toggleService, onSubmit } =
    useInquiryForm({ copy, services, locale });

  return (
    <form noValidate onSubmit={onSubmit} className="flex flex-col gap-5">
      <fieldset>
        <legend className="text-sm font-bold text-accent">
          {copy.services}
        </legend>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {services.map((service) => {
            const active = values.serviceIds.includes(service.id);
            return (
              <label key={service.id} className="cursor-pointer">
                <input
                  id={`inquiry-service-${service.id}`}
                  type="checkbox"
                  className="peer sr-only"
                  checked={active}
                  onChange={() => toggleService(service.id)}
                />
                <span
                  className={`block rounded-full px-3 py-2 text-center text-xs leading-6 ring-1 transition-all peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent ${
                    active
                      ? "bg-accent font-bold text-accent-ink ring-accent shadow-[0_0_14px_var(--accent-glow)]"
                      : "bg-panel-deep text-muted ring-line/70 hover:text-ink"
                  }`}
                >
                  {service.title}
                </span>
              </label>
            );
          })}
        </div>
        {errors.serviceIds ? (
          <p className="mt-2 text-xs text-danger">{errors.serviceIds}</p>
        ) : null}
      </fieldset>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="inquiry-name" className="block text-sm text-ink">
            {copy.name}
          </label>
          <input
            id="inquiry-name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "inquiry-name-error" : undefined}
            className={FIELD_CLASS}
          />
          {errors.name ? (
            <p id="inquiry-name-error" className="mt-1 text-xs text-danger">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="inquiry-contact" className="block text-sm text-ink">
            {copy.contact}
          </label>
          <input
            id="inquiry-contact"
            type="text"
            dir="ltr"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+964 7XX XXX XXXX"
            value={values.contact}
            onChange={(event) => update("contact", event.target.value)}
            aria-invalid={Boolean(errors.contact)}
            aria-describedby={
              errors.contact ? "inquiry-contact-error" : undefined
            }
            className={`text-start ${FIELD_CLASS}`}
          />
          {errors.contact ? (
            <p id="inquiry-contact-error" className="mt-1 text-xs text-danger">
              {errors.contact}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <label htmlFor="inquiry-idea" className="block text-sm text-ink">
          {copy.idea}
        </label>
        <textarea
          id="inquiry-idea"
          rows={4}
          value={values.idea}
          onChange={(event) => update("idea", event.target.value)}
          aria-invalid={Boolean(errors.idea)}
          aria-describedby={errors.idea ? "inquiry-idea-error" : undefined}
          className={`resize-y ${FIELD_CLASS}`}
        />
        {errors.idea ? (
          <p id="inquiry-idea-error" className="mt-1 text-xs text-danger">
            {errors.idea}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-base font-black text-accent-ink shadow-[0_0_22px_var(--accent-glow)] transition-all hover:brightness-110 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70"
      >
        <Icon name="send" className="h-5 w-5" />
        {status === "sending" ? copy.sending : copy.submit}
      </button>

      {status === "success" ? (
        <Notice variant="success" title={copy.success} className="mt-4" />
      ) : null}

      {status === "error" ? (
        <Notice variant="error" title={failure || copy.error} className="mt-4" />
      ) : null}
    </form>
  );
}
