import type {
  HomeContact,
  Locale,
  Service,
  SiteChannels,
} from "../../content/types";
import { Icon } from "../ui/Icon";
import { ChannelList } from "./ChannelList";
import { InquiryForm } from "./InquiryForm";

export function ContactSection({
  contact,
  channels,
  channelLinks,
  services,
  locale,
}: {
  contact: HomeContact;
  channels: SiteChannels;
  channelLinks?: Partial<Record<keyof SiteChannels, string>>;
  services: Service[];
  locale: Locale;
}) {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="scroll-mt-24 border-t border-line/60 bg-panel-deep/70 py-16 lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-accent">
              <bdi>Project launchpad</bdi>
            </p>
            <h2
              id="contact-title"
              className="mt-3 text-3xl font-black tracking-tight text-ink sm:text-4xl"
            >
              {contact.title}
            </h2>
            <p className="mt-3 text-base leading-8 text-muted">
              {contact.summary}
            </p>

            <h3 className="mt-8 text-sm text-muted">{contact.channels}</h3>
            <div className="mt-3">
              <ChannelList labels={channels} links={channelLinks} />
            </div>

            <div className="mt-4 flex items-start gap-3 rounded-xl bg-panel/60 p-4 ring-1 ring-line/60">
              <Icon
                name="verified"
                className="mt-0.5 h-5 w-5 shrink-0 text-accent"
              />
              <div>
                <p className="text-sm font-bold text-ink">
                  {contact.promiseTitle}
                </p>
                <p className="mt-1 text-sm leading-7 text-muted">
                  {contact.promise}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-panel p-6 shadow-[0_8px_32px_rgb(0_0_0_/_0.35)] ring-1 ring-line/70 sm:p-8 lg:col-span-7">
            <InquiryForm copy={contact.form} services={services} locale={locale} />
          </div>
        </div>
      </div>
    </section>
  );
}
