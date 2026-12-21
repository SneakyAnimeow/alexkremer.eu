import './fonts.css';
import './styles.css';

import {
  CONTENT_BY_LOCALE,
  detectInitialLocale,
  isLocale,
  persistLocale,
  syncUrlForLocale,
  type Locale,
} from './i18n';
import { renderApp, type ExperienceFilter } from './render';
import { applyTheme, getInitialTheme, watchSystemTheme, type Theme } from './theme';

const root = document.getElementById('app');

if (!root) {
  throw new Error('Missing #app mount container');
}

const appRoot: HTMLElement = root;

let currentLocale: Locale = detectInitialLocale();
let currentTheme: Theme = getInitialTheme();
let experienceFilter: ExperienceFilter = 'all';
let activeTab = 'ai-pipeline';
let mobileMenuOpen = false;
let scrollSpyCleanup: (() => void) | null = null;

function formatPolandTime(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Warsaw',
      hour: '2-digit',
      minute: '2-digit',
      timeZoneName: 'short',
      hour12: false,
    }).format(new Date());
  } catch {
    return 'CET';
  }
}

function syncDocumentHead(locale: Locale): void {
  const c = CONTENT_BY_LOCALE[locale];
  document.documentElement.lang = c.htmlLang;
  document.title = c.meta.title;

  const setMeta = (selector: string, value: string): void => {
    const el = document.querySelector<HTMLMetaElement>(selector);
    if (el) el.content = value;
  };

  setMeta('meta[name="description"]', c.meta.description);
  setMeta('meta[property="og:title"]', c.meta.ogTitle);
  setMeta('meta[property="og:description"]', c.meta.ogDescription);
  setMeta('meta[property="og:url"]', `https://alexkremer.eu${c.path}`);
  setMeta('meta[name="twitter:title"]', c.meta.ogTitle);
  setMeta('meta[name="twitter:description"]', c.meta.ogDescription);

  const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (canonical) {
    canonical.href = `https://alexkremer.eu${c.path}`;
  }
}

function setupScrollSpy(): void {
  scrollSpyCleanup?.();
  scrollSpyCleanup = null;

  const navLinks = Array.from(appRoot.querySelectorAll<HTMLAnchorElement>('[data-nav-section]'));
  const sections = navLinks
    .map((link) => document.getElementById(link.dataset.navSection ?? ''))
    .filter((section): section is HTMLElement => section !== null);

  if (sections.length === 0) return;

  const updateActiveNav = (): void => {
    const scrollY = window.scrollY;
    const threshold = 136;
    const atBottom = window.innerHeight + scrollY >= document.documentElement.scrollHeight - 24;

    let activeId: string | null = null;

    if (atBottom) {
      activeId = sections[sections.length - 1].id;
    } else {
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= threshold) {
          activeId = section.id;
        }
      }
    }

    for (const link of navLinks) {
      link.classList.toggle('is-active', activeId !== null && link.dataset.navSection === activeId);
    }
  };

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  window.addEventListener('resize', updateActiveNav, { passive: true });
  updateActiveNav();

  scrollSpyCleanup = () => {
    window.removeEventListener('scroll', updateActiveNav);
    window.removeEventListener('resize', updateActiveNav);
  };
}

function render(): void {
  appRoot.innerHTML = renderApp({
    content: CONTENT_BY_LOCALE[currentLocale],
    theme: currentTheme,
    experienceFilter,
    activeTab,
    mobileMenuOpen,
    localTime: formatPolandTime(),
  });

  syncDocumentHead(currentLocale);
  setupScrollSpy();
}

async function copyEmailToClipboard(button: HTMLButtonElement): Promise<void> {
  const email = button.dataset.copyEmail;
  if (!email) return;

  try {
    await navigator.clipboard.writeText(email);
  } catch {
    const temp = document.createElement('textarea');
    temp.value = email;
    temp.setAttribute('readonly', '');
    temp.style.position = 'fixed';
    temp.style.opacity = '0';
    document.body.appendChild(temp);
    temp.select();
    document.execCommand('copy');
    document.body.removeChild(temp);
  }

  const defaultLabel = button.dataset.labelDefault ?? '';
  const copiedLabel = button.dataset.labelCopied ?? '';

  button.classList.add('is-copied');
  button.textContent = copiedLabel;

  const existingTimer = Number(button.dataset.copyTimer ?? '0');
  if (existingTimer) window.clearTimeout(existingTimer);

  const timer = window.setTimeout(() => {
    button.classList.remove('is-copied');
    button.textContent = defaultLabel;
    delete button.dataset.copyTimer;
  }, 2000);

  button.dataset.copyTimer = String(timer);
}

appRoot.addEventListener('click', (event) => {
  const target = event.target as HTMLElement | null;
  if (!target) return;

  const langBtn = target.closest<HTMLButtonElement>('[data-set-locale]');
  if (langBtn) {
    const next = langBtn.dataset.setLocale;
    if (isLocale(next) && next !== currentLocale) {
      currentLocale = next;
      mobileMenuOpen = false;
      persistLocale(next);
      syncUrlForLocale(next);
      render();
    }
    return;
  }

  const themeBtn = target.closest<HTMLButtonElement>('[data-toggle-theme]');
  if (themeBtn) {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    applyTheme(currentTheme, true);
    render();
    return;
  }

  const menuBtn = target.closest<HTMLButtonElement>('[data-toggle-menu]');
  if (menuBtn) {
    mobileMenuOpen = !mobileMenuOpen;
    render();
    return;
  }

  const closeMenuLink = target.closest<HTMLElement>('[data-close-menu]');
  if (closeMenuLink && mobileMenuOpen) {
    mobileMenuOpen = false;
    render();
    return;
  }

  const expBtn = target.closest<HTMLButtonElement>('[data-exp-filter]');
  if (expBtn) {
    const nextFilter = expBtn.dataset.expFilter as ExperienceFilter | undefined;
    if (nextFilter && nextFilter !== experienceFilter) {
      experienceFilter = nextFilter;
      render();
    }
    return;
  }

  const tabBtn = target.closest<HTMLButtonElement>('[data-case-tab]');
  if (tabBtn) {
    const nextTab = tabBtn.dataset.caseTab;
    if (nextTab && nextTab !== activeTab) {
      activeTab = nextTab;
      render();
      appRoot.querySelector<HTMLButtonElement>(`[data-case-tab="${nextTab}"]`)?.focus();
    }
    return;
  }

  const copyBtn = target.closest<HTMLButtonElement>('[data-copy-email]');
  if (copyBtn) {
    void copyEmailToClipboard(copyBtn);
  }
});

appRoot.addEventListener('keydown', (event) => {
  const target = event.target as HTMLElement | null;
  if (!target) return;

  const tabBtn = target.closest<HTMLButtonElement>('[data-case-tab]');
  if (tabBtn && (event.key === 'ArrowRight' || event.key === 'ArrowLeft')) {
    event.preventDefault();
    const tabs = CONTENT_BY_LOCALE[currentLocale].work.caseStudy.tabs;
    const currentIndex = tabs.findIndex((t) => t.id === activeTab);
    if (currentIndex === -1) return;
    const delta = event.key === 'ArrowRight' ? 1 : -1;
    const nextTab = tabs[(currentIndex + delta + tabs.length) % tabs.length];
    activeTab = nextTab.id;
    render();
    appRoot.querySelector<HTMLButtonElement>(`[data-case-tab="${nextTab.id}"]`)?.focus();
  }
});

window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && mobileMenuOpen) {
    mobileMenuOpen = false;
    render();
  }
});

window.setInterval(() => {
  const clockEl = appRoot.querySelector<HTMLElement>('[data-local-time]');
  if (clockEl) {
    clockEl.textContent = formatPolandTime();
  }
}, 30_000);

applyTheme(currentTheme, false);
watchSystemTheme((next) => {
  currentTheme = next;
  render();
});

render();
