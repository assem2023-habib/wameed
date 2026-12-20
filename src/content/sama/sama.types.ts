/** عقود محتوى بورتفوليو ساما: لغة واحدة كاملة، بمعرّفات متطابقة بين النسختين. */
import type { ProjectApp, ProjectImage, ProjectLink } from "../types";

export type SamaLocale = "ar" | "en";

/** معرّفات مظاهر ساما الثمانية، مطابقة لكتل `data-s-theme` في sama-tokens.css. */
export type SamaThemeId =
  | "neon"
  | "light"
  | "sunset"
  | "forest"
  | "royal"
  | "gold"
  | "rose"
  | "mint";

export interface SamaMeta {
  title: string;
  description: string;
}

export interface SamaNavItem {
  id: string;
  label: string;
}

export interface SamaNav {
  brand: string;
  brandSub: string;
  items: SamaNavItem[];
  cta: string;
  menu: string;
  themePicker: {
    label: string;
    title: string;
    options: Record<SamaThemeId, string>;
  };
  slider: { group: string; prev: string; next: string; page: string; of: string };
  language: { label: string; short: string };
}

export interface SamaStat {
  id: string;
  count: number;
  decimals?: number;
  suffix?: string;
  label: string;
}

export interface SamaHero {
  eyebrow: string;
  titleBefore: string;
  titleAfter: string;
  typewriterWords: string[];
  role: string;
  lead: string;
  actions: { primary: string; secondary: string; cv: string };
  stats: SamaStat[];
  phone: {
    title: string;
    status: string;
    /** محادثات قصيرة تتبدل داخل الهاتف: تقنية، مشكلة زبون، وسؤال لغير التقنيين. */
    thread: { id: string; question: string; answer: string }[];
    composer: string;
    chips: string[];
  };
  scrollHint: string;
}

export interface SamaTimelineItem {
  id: string;
  role: string;
  org: string;
  period: string;
  note: string;
}

export interface SamaProfile {
  name: string;
  role: string;
  location: string;
  email: string;
  university: string;
  badges: string[];
}

export interface SamaAbout {
  eyebrow: string;
  titleLead: string;
  titleAccent: string;
  summary: string;
  timeline: SamaTimelineItem[];
  profile: SamaProfile;
}

export interface SamaSkillGroup {
  id: string;
  title: string;
  titleAlt: string;
  items: string[];
}

export interface SamaSkills {
  eyebrow: string;
  titleLead: string;
  titleAccent: string;
  note: string;
  stats: SamaStat[];
  groups: SamaSkillGroup[];
}

export interface SamaStep {
  id: string;
  title: string;
  note: string;
}

export interface SamaService {
  id: string;
  title: string;
  summary: string;
  points: string[];
  chips: string[];
  example: string;
}

export interface SamaServices {
  eyebrow: string;
  titleLead: string;
  titleAccent: string;
  note: string;
  steps: SamaStep[];
  items: SamaService[];
}

export interface SamaProject {
  id: string;
  indexLabel: string;
  type: string;
  platform: string;
  where?: string;
  title: string;
  summary: string;
  description: string;
  hue: number;
  storeLink?: string;
  cover?: ProjectImage;
  gallery?: ProjectImage[];
  apps?: ProjectApp[];
  links?: ProjectLink[];
}

export interface SamaProjects {
  eyebrow: string;
  titleLead: string;
  titleAccent: string;
  items: SamaProject[];
}

export interface SamaEducation {
  id: string;
  degree: string;
  institution: string;
  period: string;
}

export interface SamaContact {
  eyebrow: string;
  titleLead: string;
  titleAccent: string;
  summary: string;
  form: {
    nameLabel: string;
    namePlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submit: string;
    hint: string;
    errorRequired: string;
    copyLabel: string;
    copiedLabel: string;
  };
  channels: { email: string; linkedin: string; cv: string };
  education: SamaEducation[];
  backToTop: string;
}

export interface SamaModal {
  close: string;
  platform: string;
  where: string;
  openStore: string;
  startProject: string;
  serviceTag: string;
  examples: string;
  defaultArt: string;
  apps: string;
  gallery: string;
  viewImage: string;
  prevImage: string;
  nextImage: string;
}

export interface SamaContent {
  locale: SamaLocale;
  meta: SamaMeta;
  nav: SamaNav;
  hero: SamaHero;
  about: SamaAbout;
  skills: SamaSkills;
  services: SamaServices;
  projects: SamaProjects;
  contact: SamaContact;
  modal: SamaModal;
  /** مسار السيرة الذاتية داخل public، نفسه في اللغتين. */
  cvHref: string;
  /** بريد ساما كما يُستعمل في mailto. */
  email: string;
}
