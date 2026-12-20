export type Locale = "ar" | "en";

export interface SiteMeta {
  title: string;
  description: string;
}

export interface SiteNav {
  home: string;
  services: string;
  projects: string;
  process: string;
  team: string;
  demo: string;
  contact: string;
}

export interface SiteControls {
  menu: string;
  skip: string;
  language: string;
  light: string;
  dark: string;
}

export interface SiteChannels {
  whatsapp: string;
  telegram: string;
  email: string;
  github: string;
}

export interface SiteSettings {
  name: string;
  nav: SiteNav;
  controls: SiteControls;
  channels: SiteChannels;
  /** وجهات القنوات الفعلية؛ يُحذف المفتاح حتى يُعتمد الرابط. */
  channelLinks?: Partial<Record<keyof SiteChannels, string>>;
}

export interface HeroMetric {
  id: string;
  label: string;
  value: string;
  note: string;
}

export interface HomeHero {
  lead: string;
  accent: string;
  summary: string;
  primary: string;
  secondary: string;
  /** بادئة السطر الحيّ في الواجهة (مثل «نبني»). */
  typedLabel: string;
  /** الكلمات التي تُكتب وتُمسح بالتناوب في السطر الحيّ. */
  typed: string[];
  metrics: HeroMetric[];
}

export interface ValueItem {
  id: string;
  label: string;
}

export interface SectionCopy {
  title: string;
  summary: string;
}

export interface HomeValues extends SectionCopy {
  items: ValueItem[];
}

export interface HomeServices extends SectionCopy {
  technologies: string;
}

export interface ContactFormCopy {
  services: string;
  name: string;
  contact: string;
  idea: string;
  submit: string;
  sending: string;
  success: string;
  invalid: string;
  required: string;
  selectService: string;
  rateLimited: string;
  error: string;
}

export interface HomeContact extends SectionCopy {
  channels: string;
  promiseTitle: string;
  promise: string;
  form: ContactFormCopy;
}

export interface HomeFooter {
  intro: string;
  studio: string;
  channels: string;
  availability: string;
  availabilityText: string;
  rights: string;
}

export interface HomeContent {
  hero: HomeHero;
  values: HomeValues;
  services: HomeServices;
  process: SectionCopy;
  team: SectionCopy;
  contact: HomeContact;
  footer: HomeFooter;
}

export interface Service {
  id: string;
  title: string;
  summary: string;
  technologies: string[];
}

export interface SlaMetric {
  id: string;
  value: string;
  label: string;
  tone: "accent" | "ink";
}

export interface ServiceDetailMeta {
  title: string;
  description: string;
  image?: string;
}

export interface ServicePageCard {
  serviceId: string;
  module: string;
  tag: string;
  title: string;
  summary: string;
  /** نص تحريري أطول لصفحة التفاصيل؛ يعود إلى summary عند غيابه. */
  longDescription?: string;
  deliverables: string[];
  technologies: string[];
  /** بيانات SEO اختيارية؛ تُشتق من عنوان الخدمة عند غيابها. */
  meta?: ServiceDetailMeta;
}

/** خدمة مكتملة بعد دمج سجل services مع بطاقة serviceCards. */
export interface ServiceDetail {
  id: string;
  module: string;
  tag: string;
  title: string;
  summary: string;
  longDescription: string;
  deliverables: string[];
  technologies: string[];
  meta: ServiceDetailMeta;
}

export interface ServiceDetailCopy {
  back: string;
  scopeTitle: string;
  scopeNote: string;
  technologiesTitle: string;
  technologiesNote: string;
  ctaBadge: string;
  ctaTitle: string;
  ctaSummary: string;
  ctaPrimary: string;
  ctaSecondary: string;
  relatedTitle: string;
  relatedSummary: string;
  detailsLink: string;
  notFoundTitle: string;
  notFoundSummary: string;
  notFoundAction: string;
}

export interface TierSpec {
  label: string;
  value: string;
  accent?: boolean;
}

export interface EngagementTier {
  id: string;
  eyebrow: string;
  title: string;
  summary: string;
  specs: TierSpec[];
  includes: string[];
  cta: string;
  badge?: string;
  featured?: boolean;
}

export interface QualityItem {
  id: string;
  title: string;
  summary: string;
}

export interface SectionHeader {
  eyebrow: string;
  title: string;
  summary?: string;
}

export interface ServicesPageCopy {
  eyebrow: string;
  title: string;
  summary: string;
  sla: SlaMetric[];
  cards: {
    eyebrow: string;
    title: string;
    note: string;
    deliverables: string;
    technologies: string;
  };
  serviceCards: ServicePageCard[];
  detail: ServiceDetailCopy;
  engagements: SectionHeader;
  tiers: EngagementTier[];
  quality: SectionHeader;
  qualityItems: QualityItem[];
  cta: { badge: string; title: string; summary: string; primary: string; secondary: string };
}

export interface ProcessStep {
  id: string;
  order: number;
  title: string;
  summary: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  skills: string[];
  photo?: string;
}

export interface ProjectMetric {
  id: string;
  label: string;
  value: string;
  tone: "accent" | "ink" | "primary";
}

export interface ProjectTech {
  label: string;
  accent?: boolean;
}

export interface PreviewRow {
  label: string;
  value: string;
  accent?: boolean;
}

export interface ProjectImageSources {
  default?: string;
  light?: string;
  dark?: string;
}

export interface ProjectImage {
  id: string;
  alt: string;
  caption?: string;
  sources: ProjectImageSources;
}

export type ProjectLinkKind =
  | "website"
  | "google-play"
  | "app-store"
  | "download"
  | "repository"
  | "demo"
  | "other";

export interface ProjectLink {
  id: string;
  kind: ProjectLinkKind;
  label: string;
  href: string;
}

export interface ProjectApp {
  id: string;
  audience: string;
  name: string;
  summary?: string;
  links?: ProjectLink[];
  gallery?: ProjectImage[];
}

export interface ProjectPreview {
  kind: "image" | "radar" | "sqlite";
  image?: string;
  alt?: string;
  title: string;
  tag: string;
  chips?: string[];
  rows?: PreviewRow[];
  progress?: number;
  code?: string;
}

export interface ProjectTelemetry {
  label: string;
  title: string;
  tag: string;
  lines: string[];
}

export interface ProjectFeature {
  id: string;
  title: string;
  summary: string;
}

export interface Project {
  id: string;
  category: string;
  badge: string;
  meta: string;
  title: string;
  summary: string;
  /** فقرة تعريفية أطول تظهر في قسم «عن المشروع» بصفحة التفاصيل. */
  overview?: string;
  /** الفوائد العملية للمشروع التي تظهر ضمن قسم الشرح. */
  benefits?: string[];
  metrics: ProjectMetric[];
  techLabel: string;
  technologies: ProjectTech[];
  cta: string;
  aside?: string;
  preview: ProjectPreview;
  telemetry?: ProjectTelemetry;
  features: ProjectFeature[];
  scope?: "team" | "personal";
  memberIds?: string[];
  links?: ProjectLink[];
  cover?: ProjectImage;
  /** مسار فيديو عرض المشروع داخل `public` (مثال: `/projects/danac/demo.mp4`). */
  video?: string;
  gallery?: ProjectImage[];
  apps?: ProjectApp[];
}

export interface ProjectDetailCopy {
  back: string;
  featuresTitle: string;
  technicalTitle: string;
  metricsTitle: string;
  nextTitle: string;
  nextSummary: string;
  reviewLink: string;
  notFoundTitle: string;
  notFoundSummary: string;
  notFoundAction: string;
  overviewTitle: string;
  benefitsTitle: string;
  videoTitle: string;
  videoSummary: string;
  videoFallback: string;
  galleryTitle: string;
  linksTitle: string;
  appsTitle: string;
  viewImage: string;
  closeImage: string;
  prevImage: string;
  nextImage: string;
}

export interface ProjectFilter {
  id: string;
  label: string;
  latin: string;
  count?: boolean;
}

export interface ProjectsPageCopy {
  eyebrow: string;
  title: string;
  summary: string;
  stat: { label: string; value: string; note: string };
  filters: ProjectFilter[];
  projects: Project[];
  empty: string;
  reset: string;
  resultPrefix: string;
  detailsLabel: string;
  closing: {
    pill: string;
    eyebrow: string;
    title: string;
    summary: string;
    primary: string;
    secondary: string;
  };
}

export interface TeamStat {
  id: string;
  value: string;
  label: string;
}

export interface TeamProfile {
  memberId: string;
  icon: string;
  handle: string;
  role: string;
  status: string;
  philosophyLabel: string;
  philosophy: string;
  stackLabel: string;
  stacks: ProjectTech[];
  responsibilitiesLabel: string;
  responsibilities: string[];
  leadLabel: string;
  coreTag: string;
  /** مسار بورتفوليو العضو إن وُجد، بلا بادئة لغة. */
  portfolioHref?: string;
  portfolioLabel?: string;
  /** ملف السيرة القابل للتحميل إن وُجد. */
  cvHref?: string;
  cvLabel?: string;
}

export interface ProcessStageCard {
  id: string;
  number: string;
  stage: string;
  title: string;
  latin: string;
  summary: string;
  actionsLabel: string;
  actions: string[];
  deliverable: string;
}

export interface CharterValue {
  id: string;
  icon: string;
  label: string;
  summary: string;
}

export interface CharterChannel {
  id: string;
  title: string;
  summary: string;
}

export interface TeamPageCopy {
  eyebrow: string;
  status: string;
  cadence: string;
  titleLead: string;
  titleAccent: string;
  titleTail: string;
  summary: string;
  roster: {
    label: string;
    tag: string;
    headline: string;
    note: string;
    progress: number;
  };
  stats: TeamStat[];
  members: {
    eyebrow: string;
    title: string;
    accent: string;
    summary: string;
    profiles: TeamProfile[];
  };
  process: {
    eyebrow: string;
    title: string;
    accent: string;
    note: string;
    steps: ProcessStageCard[];
    sprint: { title: string; summary: string; pills: string[] };
  };
  charter: {
    eyebrow: string;
    title: string;
    accent: string;
    summary: string;
    values: CharterValue[];
    channels: CharterChannel[];
  };
  cta: {
    pill: string;
    titleLead: string;
    accent: string;
    titleTail: string;
    summary: string;
    primary: string;
    secondary: string;
    trust: string[];
  };
}

export interface ProcessMetric {
  id: string;
  icon: string;
  value: string;
  label: string;
}

export interface ProcessVisual {
  kind: "diagram" | "figma" | "terminal" | "ring";
  topLeft: string;
  topRight: string;
  lines?: string[];
  footerLeft?: string;
  footerRight?: string;
  center?: string;
}

export interface ProcessStage {
  id: string;
  step: string;
  duration: string;
  title: string;
  latin: string;
  badgeTitle: string;
  badgeNote: string;
  whatTitle: string;
  what: string;
  deliverablesLabel: string;
  deliverables: string[];
  visual: ProcessVisual;
}

export interface ProcessChannel {
  id: string;
  icon: string;
  title: string;
  summary: string;
  footer: string;
  footerIcon: string;
}

export interface ComparisonRow {
  id: string;
  criterion: string;
  usual: string;
  wameed: string;
}

export interface ProcessPageCopy {
  eyebrow: string;
  titleLead: string;
  titleAccent: string;
  titleTail: string;
  summary: string;
  metrics: ProcessMetric[];
  stages: {
    eyebrow: string;
    title: string;
    note: string;
    steps: ProcessStage[];
  };
  channels: {
    eyebrow: string;
    title: string;
    summary: string;
    items: ProcessChannel[];
  };
  comparison: {
    title: string;
    summary: string;
    tag: string;
    headerCriterion: string;
    headerUsual: string;
    headerWameed: string;
    rows: ComparisonRow[];
  };
  cta: {
    pill: string;
    titleLead: string;
    titleAccent: string;
    summary: string;
    primary: string;
    notes: string[];
  };
}

export interface ContactOption {
  id: string;
  label: string;
}

export interface SystemOption extends ContactOption {
  serviceId: string;
  icon: string;
  summary: string;
}

export interface ContactAssurance {
  id: string;
  icon: string;
  title: string;
  summary: string;
}

export interface ContactPageCopy {
  protocol: string;
  status: string;
  build: string;
  eyebrow: string;
  title: string;
  summary: string;
  identity: {
    number: string;
    title: string;
    latin: string;
    name: string;
    namePlaceholder: string;
    email: string;
    emailPlaceholder: string;
    phone: string;
    phonePlaceholder: string;
  };
  systems: {
    number: string;
    title: string;
    latin: string;
    summary: string;
    options: SystemOption[];
  };
  scale: {
    number: string;
    title: string;
    latin: string;
    budgetLabel: string;
    timelineLabel: string;
    budgets: ContactOption[];
    timelines: ContactOption[];
  };
  brief: {
    number: string;
    title: string;
    latin: string;
    ideaLabel: string;
    ideaPlaceholder: string;
    interestsLabel: string;
    interests: ContactOption[];
  };
  summaryPanel: {
    file: string;
    live: string;
    heading: string;
    name: string;
    contact: string;
    systems: string;
    budget: string;
    timeline: string;
    interests: string;
    idea: string;
    unset: string;
    noSystems: string;
    noInterests: string;
    waiting: string;
    copy: string;
    copied: string;
    copyFailed: string;
    whatsapp: string;
    telegram: string;
  };
  assurances: {
    title: string;
    items: ContactAssurance[];
    reviewLabel: string;
    reviewValue: string;
  };
  submit: string;
  sending: string;
  success: string;
  errors: {
    name: string;
    contact: string;
    email: string;
    idea: string;
    system: string;
    rateLimited: string;
    invalid: string;
    error: string;
  };
}

export type NoticeVariant = "success" | "warning" | "error" | "info";

export interface NoticeVariantCopy {
  id: NoticeVariant;
  label: string;
  title: string;
  body: string;
  time: string;
  progress: number;
}

export interface StatesMetric {
  id: string;
  value: string;
  label: string;
}

export interface PipelineStepCopy {
  id: string;
  label: string;
  time: string;
  state: "done" | "active" | "idle";
}

export interface StatesPageCopy {
  telemetryBar: string;
  build: string;
  systemFile: string;
  designTag: string;
  latency: string;
  load: string;
  eyebrow: string;
  title: string;
  summary: string;
  metrics: StatesMetric[];
  skeletonToggle: string;
  offlineToggle: string;
  demoTag: string;
  skeleton: {
    eyebrow: string;
    title: string;
    summary: string;
    skeletonTab: string;
    renderedTab: string;
    card: {
      title: string;
      tag: string;
      status: string;
      body: string;
      chips: string[];
      footer: string;
      cta: string;
    };
    stats: { id: string; label: string; value: string; icon: string }[];
    pipeline: {
      title: string;
      tag: string;
      progress: number;
      steps: PipelineStepCopy[];
    };
  };
  fallbacks: {
    eyebrow: string;
    title: string;
    summary: string;
    badge: string;
    notFoundEyebrow: string;
    notFoundTitle: string;
    notFoundBody: string;
    notFoundAction: string;
    report: string;
    serverTitle: string;
    serverCode: string;
    serverSeverity: string;
    terminal: string[];
    serverNote: string;
    serverAction: string;
    dataTitle: string;
    dataTag: string;
    dataEmptyTitle: string;
    dataEmptyBody: string;
    dataAction: string;
  };
  notices: {
    eyebrow: string;
    title: string;
    summary: string;
    items: NoticeVariantCopy[];
  };
  offline: {
    title: string;
    note: string;
    reconnecting: string;
    retry: string;
    restore: string;
  };
  variants: { id: NoticeVariant; label: string }[];
  notFound: {
    code: string;
    eyebrow: string;
    title: string;
    body: string;
    action: string;
    secondary: string;
  };
  internalError: {
    code: string;
    eyebrow: string;
    title: string;
    body: string;
    action: string;
    secondary: string;
  };
  loading: string;
  dismiss: string;
}

export interface DemoFeatureCopy {
  id: string;
  label: string;
}

export interface DemoConsoleCopy {
  title: string;
  live: string;
  qualityLabel: string;
  quality: DemoFeatureCopy[];
  features: DemoFeatureCopy[];
  reset: string;
  hint: string;
}

export interface DemoSectionCopy {
  id: string;
  index: string;
  title: string;
  summary: string;
  note: string;
}

export interface DemoCardCopy {
  id: string;
  index: string;
  title: string;
  summary: string;
}

export interface DemoPageCopy {
  protocol: string;
  build: string;
  stack: string;
  eyebrow: string;
  titleLead: string;
  titleAccent: string;
  summary: string;
  primary: string;
  secondary: string;
  chips: string[];
  scrollHint: string;
  console: DemoConsoleCopy;
  sections: DemoSectionCopy[];
  closing: {
    eyebrow: string;
    title: string;
    summary: string;
    cards: DemoCardCopy[];
    primary: string;
    secondary: string;
  };
}

export interface SiteContent {
  locale: Locale;
  meta: SiteMeta;
  site: SiteSettings;
  home: HomeContent;
  services: Service[];
  processSteps: ProcessStep[];
  team: TeamMember[];
  pages: {
    services: ServicesPageCopy;
    projects: ProjectsPageCopy;
    projectDetail: ProjectDetailCopy;
    team: TeamPageCopy;
    process: ProcessPageCopy;
    contact: ContactPageCopy;
    demo: DemoPageCopy;
    states: StatesPageCopy;
  };
}
