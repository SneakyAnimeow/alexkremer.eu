import { de } from './de';
import { en } from './en';
import { pl } from './pl';
import type { Locale, SiteContent } from './types';

export type { Locale, SiteContent };

export const SUPPORTED_LOCALES: readonly {
  code: Locale;
  short: string;
  native: string;
  path: string;
  flag: string;
}[] = [
  { code: 'en', short: 'EN', native: 'English', path: '/', flag: '/flags/gb.svg' },
  { code: 'de', short: 'DE', native: 'Deutsch', path: '/de/', flag: '/flags/de.svg' },
  { code: 'pl', short: 'PL', native: 'Polski', path: '/pl/', flag: '/flags/pl.svg' },
] as const;

export const CONTENT_BY_LOCALE: Record<Locale, SiteContent> = {
  en,
  de,
  pl,
};

const STORAGE_KEY = 'alexkremer.lang';

export function isLocale(value: string | null | undefined): value is Locale {
  return value === 'en' || value === 'de' || value === 'pl';
}

export function detectInitialLocale(): Locale {
  // 1. Explicit query parameter (?lang=de)
  const params = new URLSearchParams(window.location.search);
  const queryLang = params.get('lang')?.toLowerCase();
  if (isLocale(queryLang)) {
    return queryLang;
  }

  // 2. Explicit localized route (/de or /pl) ALWAYS wins so shared links stay faithful
  const pathname = window.location.pathname.toLowerCase();
  if (pathname === '/de' || pathname.startsWith('/de/')) {
    return 'de';
  }
  if (pathname === '/pl' || pathname.startsWith('/pl/')) {
    return 'pl';
  }

  // 3. On root (/), check saved user preference
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (isLocale(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage access failures in private browsing modes
  }

  // 4. Browser language detection on first visit to root
  const preferred = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const tag of preferred) {
    const base = tag?.toLowerCase().split('-')[0];
    if (base === 'pl') return 'pl';
    if (base === 'de') return 'de';
    if (base === 'en') return 'en';
  }

  return 'en';
}

export function persistLocale(locale: Locale): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, locale);
  } catch {
    // Ignore storage access failures
  }
}

export function syncUrlForLocale(locale: Locale): void {
  const target = SUPPORTED_LOCALES.find((item) => item.code === locale)?.path ?? '/';
  const currentPath = window.location.pathname;
  const hash = window.location.hash;

  // Keep query clean and normalize root / localized subpath without losing anchor
  if (currentPath !== target || window.location.search.includes('lang=')) {
    window.history.replaceState(null, '', `${target}${hash}`);
  }
}
