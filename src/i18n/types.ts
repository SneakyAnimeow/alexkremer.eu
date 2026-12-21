export type Locale = 'en' | 'de' | 'pl';

export interface NavLabels {
  skipToContent: string;
  work: string;
  experience: string;
  stack: string;
  education: string;
  contact: string;
  languageLabel: string;
  themeToLight: string;
  themeToDark: string;
  menuOpen: string;
  menuClose: string;
}

export interface MetaFact {
  label: string;
  value: string;
}

export interface CaseStudyTab {
  id: string;
  label: string;
  headline: string;
  points: readonly string[];
  stack: string;
}

export interface ProjectItem {
  id: string;
  meta: string;
  title: string;
  summary: string;
  outcome: string;
  links: readonly { label: string; href: string }[];
}

export interface ExperienceHighlight {
  label?: string;
  text: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  duration: string;
  location: string;
  type: 'commercial' | 'internship';
  role: string;
  company: string;
  summary: string;
  highlights: readonly ExperienceHighlight[];
  stack: string;
}

export interface StackRow {
  category: string;
  items: string;
}

export interface SpokenLanguage {
  name: string;
  level: string;
  note: string;
}

export interface MaturaRow {
  subject: string;
  part: string;
  score: string;
}

export interface SiteContent {
  locale: Locale;
  htmlLang: string;
  path: string;
  name: string;
  email: string;
  meta: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
  };
  nav: NavLabels;
  hero: {
    kicker: string;
    lead: string;
    emailCta: string;
    copyEmail: string;
    copiedEmail: string;
    facts: readonly MetaFact[];
  };
  work: {
    index: string;
    title: string;
    note: string;
    caseStudy: {
      meta: string;
      title: string;
      subtitle: string;
      summary: string;
      facts: readonly { value: string; label: string }[];
      tabsLabel: string;
      tabs: readonly CaseStudyTab[];
      primaryLinks: readonly { label: string; href: string }[];
      reposLabel: string;
      repoLinks: readonly { label: string; href: string }[];
    };
    projects: readonly ProjectItem[];
    archiveNote: string;
    archiveLinkLabel: string;
  };
  experience: {
    index: string;
    title: string;
    note: string;
    filterAll: string;
    filterCommercial: string;
    filterInternships: string;
    entries: readonly ExperienceItem[];
  };
  stack: {
    index: string;
    title: string;
    note: string;
    rows: readonly StackRow[];
  };
  education: {
    index: string;
    title: string;
    note: string;
    vocational: {
      meta: string;
      title: string;
      school: string;
      summary: string;
    };
    matura: {
      meta: string;
      title: string;
      school: string;
      note: string;
      results: readonly MaturaRow[];
    };
    languagesTitle: string;
    languages: readonly SpokenLanguage[];
  };
  contact: {
    index: string;
    title: string;
    note: string;
    body: string;
    copyEmail: string;
    copiedEmail: string;
    availability: string;
    elsewhere: readonly { label: string; handle: string; href: string }[];
  };
  footer: {
    copyright: string;
    location: string;
    updated: string;
    colophon: string;
    backToTop: string;
  };
}
