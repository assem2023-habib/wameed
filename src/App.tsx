import { useEffect } from "react";

import { loadContent } from "./content/loadContent";
import { resolveService } from "./content/resolveService";
import type { Locale, SiteContent } from "./content/types";
import { PageBackdrop } from "./components/layout/PageBackdrop";
import { CursorLayer } from "./components/motion/CursorLayer";
import { SiteFooter } from "./components/layout/SiteFooter";
import { SiteHeader, type NavItem } from "./components/layout/SiteHeader";
import { ConnectionBanner } from "./components/feedback/ConnectionBanner";
import { useConnectionStatus } from "./components/feedback/useConnectionStatus";
import { usePointerGlow } from "./components/motion/usePointerGlow";
import { useReveal } from "./components/motion/useReveal";
import { ErrorBoundary } from "./components/feedback/ErrorBoundary";
import { HomePage } from "./pages/HomePage";
import { ErrorPage } from "./pages/ErrorPage";
import { ProjectDetailPage, ProjectNotFound } from "./pages/ProjectDetailPage";
import { ServiceDetailPage, ServiceNotFound } from "./pages/ServiceDetailPage";
import { ContactPage } from "./pages/ContactPage";
import { DemoPage } from "./pages/DemoPage";
import { ProcessPage } from "./pages/ProcessPage";
import { ProjectsPage } from "./pages/ProjectsPage";
import { ServicesPage } from "./pages/ServicesPage";
import { StatesPage } from "./pages/StatesPage";
import { TeamPage } from "./pages/TeamPage";
import { SamaPortfolioPage } from "./pages/SamaPortfolioPage";
import { localizeUrl } from "./routes/locale";
import { parseServicePath } from "./routes/services";

export interface AppProps {
  /** لغة الوثيقة، مشتقة من بادئة المسار. */
  locale: Locale;
  /** المسار المنطقي بلا بادئة اللغة وبلا شرطة أخيرة. */
  path: string;
}

type ProjectLookup = SiteContent["pages"]["projects"]["projects"][number] | "missing" | null;

/** يختار مشروع التفاصيل من المسار، أو "missing" لمعرّف مجهول. */
function projectFromPath(content: SiteContent, path: string): ProjectLookup {
  const match = path.match(/^\/projects\/([^/]+)$/);
  if (!match) return null;

  const id = decodeURIComponent(match[1]);
  return content.pages.projects.projects.find((item) => item.id === id) ?? "missing";
}

export default function App({ locale, path }: AppProps) {
  const content = loadContent(locale);
  const project = projectFromPath(content, path);
  // المسار المنطقي بلا بادئة لغة؛ اللغة تأتي من prop، فنتجاهل لغة المحلل.
  const serviceRoute = parseServicePath(path);
  const service = serviceRoute ? resolveService(content, serviceRoute.id) : null;
  const { online, retry } = useConnectionStatus();

  // الحركة مشتركة بين كل المسارات: الظهور عند التمرير والتوهج الذي يتبع المؤشر.
  // المفتاح هو المسار، فتُعاد المعالجة بعد كل انتقال بين الشاشات.
  useReveal("[data-reveal]", path);
  usePointerGlow("[data-glow]", path);

  const nav: NavItem[] = [
    { id: "home", label: content.site.nav.home, href: localizeUrl("/#top", locale) },
    { id: "services", label: content.site.nav.services, href: localizeUrl("/services/", locale) },
    { id: "projects", label: content.site.nav.projects, href: localizeUrl("/projects/", locale) },
    { id: "process", label: content.site.nav.process, href: localizeUrl("/process/", locale) },
    { id: "team", label: content.site.nav.team, href: localizeUrl("/team/", locale) },
    { id: "demo", label: content.site.nav.demo, href: localizeUrl("/demo/", locale) },
    { id: "contact", label: content.site.nav.contact, href: localizeUrl("/contact/", locale) },
  ];

  // الرابط النشط في الهيدر، ليتحرّك القرص المنزلق تحته.
  const activeNav = path === "/"
    ? "home"
    : path === "/services" || serviceRoute
      ? "services"
      : path === "/projects" || project !== null
        ? "projects"
        : path === "/process"
          ? "process"
          : path === "/team"
            ? "team"
            : path === "/contact"
              ? "contact"
              : path === "/demo"
                ? "demo"
                : undefined;

  const otherLocale: Locale = locale === "ar" ? "en" : "ar";
  const search = typeof window === "undefined" ? "" : window.location.search;
  const languageHref = `${localizeUrl(path, otherLocale)}${search}`;

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
  }, [locale]);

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

  // شاشة ساما بورتفوليو مستقل: بلا ترويسة وميض أو تذييل أو خلفية أو مؤشر برق.
  if (path === "/sama") {
    return <SamaPortfolioPage locale={locale} />;
  }

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-5 focus:py-2 focus:font-bold focus:text-accent-ink"
      >
        {content.site.controls.skip}
      </a>

      <PageBackdrop />
      <CursorLayer />

      <SiteHeader
        brand={content.site.name}
        nav={nav}
        cta={{ label: content.home.hero.primary, href: localizeUrl("/#contact", locale) }}
        language={{
          label: content.site.controls.language,
          href: languageHref,
          lang: otherLocale,
        }}
        controls={{
          menu: content.site.controls.menu,
          light: content.site.controls.light,
          dark: content.site.controls.dark,
        }}
        activeId={activeNav}
      />

      <main id="main" className="relative overflow-x-clip">
        <ErrorBoundary fallback={<ErrorPage kind="internalError" content={content} />}>
          {path === "/" ? (
            <HomePage content={content} />
          ) : path === "/services" ? (
            <ServicesPage content={content} />
          ) : serviceRoute ? (
            service ? (
              <ServiceDetailPage content={content} service={service} />
            ) : (
              <ServiceNotFound content={content} />
            )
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
          onRetry={() => void retry()}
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
