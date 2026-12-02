import { useEffect, useState } from "react";

import { loadContent } from "./content/loadContent";
import type { SiteContent } from "./content/types";
import { PageBackdrop } from "./components/layout/PageBackdrop";
import { SiteFooter } from "./components/layout/SiteFooter";
import { SiteHeader, type NavItem } from "./components/layout/SiteHeader";
import { ConnectionBanner } from "./components/feedback/ConnectionBanner";
import { ErrorBoundary } from "./components/feedback/ErrorBoundary";
import { HomePage } from "./pages/HomePage";
import { ErrorPage } from "./pages/ErrorPage";
import { ProjectDetailPage, ProjectNotFound } from "./pages/ProjectDetailPage";
import { ContactPage } from "./pages/ContactPage";
import { DemoPage } from "./pages/DemoPage";
import { ProcessPage } from "./pages/ProcessPage";
import { ProjectsPage } from "./pages/ProjectsPage";
import { ServicesPage } from "./pages/ServicesPage";
import { StatesPage } from "./pages/StatesPage";
import { TeamPage } from "./pages/TeamPage";

const content = loadContent("ar");

const NAV: NavItem[] = [
  { id: "home", label: content.site.nav.home, href: "/#top" },
  { id: "services", label: content.site.nav.services, href: "/services/" },
  { id: "projects", label: content.site.nav.projects, href: "/projects/" },
  { id: "process", label: content.site.nav.process, href: "/process/" },
  { id: "team", label: content.site.nav.team, href: "/team/" },
  { id: "demo", label: content.site.nav.demo, href: "/demo/" },
  { id: "contact", label: content.site.nav.contact, href: "/contact/" },
];

/** المسار الحالي بلا شرطة أخيرة، لاختيار الصفحة. */
function currentPath(): string {
  const path = window.location.pathname.replace(/\/+$/, "");
  return path === "" ? "/" : path;
}

type ProjectLookup = SiteContent["pages"]["projects"]["projects"][number] | "missing" | null;

/** يختار مشروع التفاصيل من المسار، أو "missing" لمعرّف مجهول. */
function projectFromPath(content: SiteContent): ProjectLookup {
  const match = currentPath().match(/^\/projects\/([^/]+)$/);
  if (!match) return null;

  const id = decodeURIComponent(match[1]);
  return content.pages.projects.projects.find((item) => item.id === id) ?? "missing";
}

export default function App() {
  const path = currentPath();
  const project = projectFromPath(content);
  const [online, setOnline] = useState(() =>
    typeof navigator === "undefined" ? true : navigator.onLine,
  );

  useEffect(() => {
    const sync = () => setOnline(navigator.onLine);
    window.addEventListener("online", sync);
    window.addEventListener("offline", sync);

    return () => {
      window.removeEventListener("online", sync);
      window.removeEventListener("offline", sync);
    };
  }, []);

  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;

    // العنصر يُرسم بعد تحميل الصفحة، فنعيد تمرير المرساة بعد أول رسم.
    const scrollToAnchor = () => {
      document.getElementById(id)?.scrollIntoView({ block: "start", behavior: "instant" });
    };

    scrollToAnchor();
    const timer = window.setTimeout(scrollToAnchor, 60);

    return () => window.clearTimeout(timer);
  }, [path]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-5 focus:py-2 focus:font-bold focus:text-accent-ink"
      >
        {content.site.controls.skip}
      </a>

      <PageBackdrop />

      <SiteHeader
        brand={content.site.name}
        nav={NAV}
        cta={{ label: content.home.hero.primary, href: "/#contact" }}
        controls={{
          menu: content.site.controls.menu,
          light: content.site.controls.light,
          dark: content.site.controls.dark,
        }}
      />

      <main id="main" className="relative">
        <ErrorBoundary fallback={<ErrorPage kind="internalError" content={content} />}>
          {path === "/" ? (
            <HomePage content={content} />
          ) : path === "/services" ? (
            <ServicesPage content={content} />
          ) : path === "/projects" ? (
            <ProjectsPage content={content} />
          ) : path === "/team" ? (
            <TeamPage content={content} />
          ) : path === "/process" ? (
            <ProcessPage content={content} />
          ) : path === "/contact" ? (
            <ContactPage content={content} />
          ) : path === "/demo" ? (
            <DemoPage content={content} />
          ) : path === "/states" ? (
            <StatesPage content={content} />
          ) : project === "missing" ? (
            <ProjectNotFound content={content} />
          ) : project ? (
            <ProjectDetailPage content={content} project={project} />
          ) : (
            <ErrorPage kind="notFound" content={content} />
          )}
        </ErrorBoundary>
      </main>

      {path !== "/states" ? (
        <ConnectionBanner
          copy={{
            title: content.pages.states.offline.title,
            note: content.pages.states.offline.note,
            reconnecting: content.pages.states.offline.reconnecting,
            retry: content.pages.states.offline.retry,
            dismiss: content.pages.states.dismiss,
          }}
          online={online}
        />
      ) : null}

      <SiteFooter
        site={content.site}
        footer={content.home.footer}
        services={content.services}
      />
    </>
  );
}
