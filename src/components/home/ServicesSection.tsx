import type { HomeServices, Locale, Service } from "../../content/types";
import { servicePath } from "../../routes/services";
import { ServiceCard } from "./ServiceCard";

export function ServicesSection({
  copy,
  services,
  locale,
}: {
  copy: HomeServices;
  services: Service[];
  locale: Locale;
}) {
  return (
    <section id="services" data-glow className="scroll-mt-24 py-16 lg:py-24">
      <div className="max-w-2xl" data-reveal>
        <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-accent">
          <bdi>Technical capabilities</bdi>
        </p>
        <h2 className="mt-3 text-3xl font-black tracking-tight text-ink sm:text-4xl">
          {copy.title}
        </h2>
        <p className="mt-3 text-base leading-8 text-muted">{copy.summary}</p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-6">
        {services.map((service, index) => (
          <ServiceCard
            key={service.id}
            service={service}
            href={servicePath(service.id, locale)}
            technologiesLabel={copy.technologies}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}
