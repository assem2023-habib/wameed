import { useMemo } from "react";

import type { SiteContent } from "../content/types";
import { ContactSection } from "../components/contact/ContactSection";
import { HeroSection } from "../components/home/HeroSection";
import { ProcessSection } from "../components/home/ProcessSection";
import { SectionProgress } from "../components/home/SectionProgress";
import { ServicesSection } from "../components/home/ServicesSection";
import { TeamSection } from "../components/home/TeamSection";
import { ValueStrip } from "../components/home/ValueStrip";
import { usePointerGlow } from "../components/motion/usePointerGlow";
import { useReveal } from "../components/motion/useReveal";
import { useScrollSpy } from "../components/motion/useScrollSpy";
import { useStickyStack } from "../components/motion/useStickyStack";

const SECTION_IDS = ["top", "services", "process", "team", "contact"] as const;

export function HomePage({ content }: { content: SiteContent }) {
  usePointerGlow();
  useReveal();

  const stack = useStickyStack();
  const active = useScrollSpy(SECTION_IDS);

  const markers = useMemo(
    () => [
      { id: "top", label: content.site.nav.home },
      { id: "services", label: content.site.nav.services },
      { id: "process", label: content.site.nav.process },
      { id: "team", label: content.site.nav.team },
      { id: "contact", label: content.site.nav.contact },
    ],
    [content],
  );

  return (
    <>
      {/*
        تكدّس الأقسام: كل لوحة تُثبَّت أعلى الشاشة فيصعد التالي فوقها،
        واللوحة المغطّاة تصغر وتعتِم. اللوحة الأطول من الشاشة تبقى في التمرير الطبيعي.
      */}
      <div ref={stack} className="stack">
        <div id="top-panel" className="stack-panel">
          <div className="stack-inner">
            <div className="mx-auto w-full max-w-7xl px-6">
              <HeroSection brand={content.site.name} hero={content.home.hero} />
            </div>
          </div>
        </div>

        {/* شريط القيم: يمشي في التمرير الطبيعي بين اللوحات المثبّتة. */}
        <div className="stack-panel" data-no-pin>
          <ValueStrip values={content.home.values} />
        </div>

        <div id="services-panel" className="stack-panel">
          <div className="stack-inner">
            <div className="mx-auto w-full max-w-7xl px-6">
              <ServicesSection
                copy={content.home.services}
                services={content.services}
                locale={content.locale}
              />
            </div>
          </div>
        </div>

        <div id="process-panel" className="stack-panel">
          <div className="stack-inner">
            <ProcessSection copy={content.home.process} steps={content.processSteps} />
          </div>
        </div>

        <div id="team-panel" className="stack-panel">
          <div className="stack-inner">
            <div className="mx-auto w-full max-w-7xl px-6">
              <TeamSection copy={content.home.team} members={content.team} />
            </div>
          </div>
        </div>

        <div id="contact-panel" className="stack-panel">
          <div className="stack-inner">
            <ContactSection
              contact={content.home.contact}
              channels={content.site.channels}
              channelLinks={content.site.channelLinks}
              services={content.services}
              locale={content.locale}
            />
          </div>
        </div>
      </div>

      <SectionProgress items={markers} active={active} />
    </>
  );
}
