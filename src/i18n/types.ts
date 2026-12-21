export type Locale = 'en' | 'de' | 'pl';

export interface NavLabels {
  skipToContent: string;
  about: string;
  experience: string;
  projects: string;
  skills: string;
  education: string;
  contact: string;
  languageLabel: string;
  themeToLight: string;
  themeToDark: string;
  menuOpen: string;
  menuClose: string;
}

export interface SnapshotItem {
  label: string;
  value: string;
  href?: string;
}

export interface PillarItem {
  index: string;
  title: string;
  description: string;
  tags: readonly string[];
}

export interface ExperienceGroup {
  label?: string;
  text: string;
}

export interface ExperienceEntry {
  id: string;
  role: string;
  company: string;
  period: string;
  duration?: string;
  location: string;
  type: 'commercial' | 'internship';
  typeLabel: string;
  summary: string;
  highlights: readonly ExperienceGroup[];
  stack: readonly string[];
}

export interface FlagshipTab {
  id: string;
  label: string;
  headline: string;
  points: readonly string[];
  stack: readonly string[];
}

export interface FlagshipLink {
  label: string;
  href: string;
  primary?: boolean;
}

export interface FlagshipProject {
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  metrics: readonly { value: string; label: string }[];
  tabs: readonly FlagshipTab[];
  links: readonly FlagshipLink[];
  repoLinks: readonly { name: string; role: string; href: string }[];
}

export interface ProjectCard {
  id: string;
  name: string;
  eyebrow: string;
  year: string;
  summary: string;
  highlights: readonly string[];
  stack: readonly string[];
  links: readonly { label: string; href: string }[];
}

export interface CompactRepo {
  name: string;
  summary: string;
  stack: readonly string[];
  links: readonly { label: string; href: string }[];
}

export interface SkillCategory {
  title: string;
  subtitle: string;
  items: readonly string[];
}

export interface SpokenLanguage {
  name: string;
  level: string;
  note: string;
  fillPercent: number;
}

export interface EducationEntry {
  title: string;
  institution: string;
  period: string;
  eqf: string;
  location: string;
  details: readonly { title: string; text: string }[];
}

export interface MaturaResult {
  subject: string;
  part: string;
  score: string;
}

export interface SiteContent {
  locale: Locale;
  htmlLang: string;
  path: string;
  name: string;
  monogram: string;
  email: string;
  meta: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
  };
  nav: NavLabels;
  hero: {
    status: string;
    eyebrow: string;
    headlinePrefix: string;
    headlineAccent: string;
    lead: string;
    primaryCta: string;
    copyEmail: string;
    copiedEmail: string;
    secondaryCta: string;
    snapshotTitle: string;
    snapshotItems: readonly SnapshotItem[];
  };
  about: {
    eyebrow: string;
    title: string;
    intro: string;
    pillars: readonly PillarItem[];
  };
  experience: {
    eyebrow: string;
    title: string;
    intro: string;
    filterAll: string;
    filterCommercial: string;
    filterInternships: string;
    entries: readonly ExperienceEntry[];
  };
  projects: {
    eyebrow: string;
    title: string;
    intro: string;
    flagship: FlagshipProject;
    selectedTitle: string;
    cards: readonly ProjectCard[];
    moreTitle: string;
    moreRepos: readonly CompactRepo[];
    viewAllGitHub: string;
  };
  skills: {
    eyebrow: string;
    title: string;
    intro: string;
    categories: readonly SkillCategory[];
  };
  education: {
    eyebrow: string;
    title: string;
    vocational: EducationEntry;
    matura: {
      title: string;
      institution: string;
      period: string;
      eqf: string;
      note: string;
      results: readonly MaturaResult[];
    };
    languagesTitle: string;
    languagesSubtitle: string;
    spokenLanguages: readonly SpokenLanguage[];
  };
  contact: {
    eyebrow: string;
    title: string;
    body: string;
    emailLabel: string;
    sendEmail: string;
    copyEmail: string;
    copiedEmail: string;
    profilesLabel: string;
    availabilityNote: string;
  };
  footer: {
    copyright: string;
    privacyNote: string;
    backToTop: string;
  };
}
