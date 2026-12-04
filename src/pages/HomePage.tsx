import type { SiteContent } from "../content/types";
import { ContactSection } from "../components/contact/ContactSection";
import { usePointerGlow } from "../components/motion/usePointerGlow";
import { useReveal } from "../components/motion/useReveal";
import { HeroSection } from "../components/home/HeroSection";
import { ProcessSection } from "../components/home/ProcessSection";
import { ServicesSection } from "../components/home/ServicesSection";
import { TeamSection } from "../components/home/TeamSection";
import { ValueStrip } from "../components/home/ValueStrip";

export function HomePage({ content }: { content: SiteContent }) {
  usePointerGlow();
  useReveal();

  return (
    <>
      <div className="mx-auto w-full max-w-7xl px-6">
        <HeroSection brand={content.site.name} hero={content.home.hero} />
      </div>

      <ValueStrip values={content.home.values} />

      <div className="mx-auto w-full max-w-7xl px-6">
        <ServicesSection
          copy={content.home.services}
          services={content.services}
          locale={content.locale}
        />
      </div>

      <ProcessSection copy={content.home.process} steps={content.processSteps} />

      <div className="mx-auto w-full max-w-7xl px-6">
        <TeamSection copy={content.home.team} members={content.team} />
      </div>

      <ContactSection
        contact={content.home.contact}
        channels={content.site.channels}
        channelLinks={content.site.channelLinks}
        services={content.services}
        locale={content.locale}
      />
    </>
  );
}
