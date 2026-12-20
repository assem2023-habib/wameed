import { useState } from "react";

import "@fontsource/reem-kufi/arabic-700.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-400.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-500.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-600.css";
import "../styles/sama/sama-tokens.css";
import "../styles/sama/sama-stack.css";
import "../styles/sama/sama-sections.css";
import "../styles/sama/sama-slider.css";
import "../styles/sama/sama-project-media.css";
import "../styles/sama/sama-motion.css";
import "../styles/sama/sama-cursor.css";

import { loadSamaContent } from "../content/sama/loadSamaContent";
import type { SamaLocale } from "../content/sama/sama.types";
import { SamaAboutSection } from "../components/sama/SamaAboutSection";
import { SamaContactSection } from "../components/sama/SamaContactSection";
import { SamaDetailModal, type SamaDetail } from "../components/sama/SamaDetailModal";
import { SamaHeroSection } from "../components/sama/SamaHeroSection";
import { SamaNav } from "../components/sama/SamaNav";
import { SamaProjectsSection } from "../components/sama/SamaProjectsSection";
import { SamaServicesSection } from "../components/sama/SamaServicesSection";
import { SamaSkillsSection } from "../components/sama/SamaSkillsSection";
import { SamaCatCursor } from "../components/sama/cursor/SamaCatCursor";
import { useSamaStack } from "../components/sama/useSamaStack";

/**
 * شاشة ساما كاملة: ترويسة خاصة، ست لوحات شاشة كاملة، نافذة تفاصيل، ومؤشر القطة.
 * تعيش خارج هيكل وميض (لا ترويسة ولا تذييل للموقع) لأنها بورتفوليو مستقل.
 */
export function SamaPortfolioPage({ locale }: { locale: SamaLocale }) {
  const content = loadSamaContent(locale);
  const { rootRef, index, goTo } = useSamaStack();
  const [detail, setDetail] = useState<SamaDetail | null>(null);

  return (
    <div className="sama-scope">
      <SamaNav content={content} index={index} onGo={goTo} />

      <main className="s-stack" ref={rootRef} id="main">
        <SamaHeroSection content={content} onGo={goTo} />
        <SamaAboutSection content={content} />
        <SamaSkillsSection content={content} />
        <SamaServicesSection content={content} onOpen={(id) => setDetail({ kind: "service", id })} />
        <SamaProjectsSection content={content} onOpen={(id) => setDetail({ kind: "project", id })} />
        <SamaContactSection content={content} onGo={goTo} />
      </main>

      <SamaDetailModal
        content={content}
        detail={detail}
        onClose={() => setDetail(null)}
        onStartProject={() => goTo(5)}
      />

      <SamaCatCursor />
    </div>
  );
}
