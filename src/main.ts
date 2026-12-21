import '@fontsource-variable/inter';
import '@fontsource-variable/jetbrains-mono';
import '@fontsource-variable/space-grotesk';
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
let activeFlagshipTab = 'ai-pipeline';
let mobileMenuOpen = false;
let revealObserver: IntersectionObserver | null = null;
let scrollSpyCleanup: (() => void) | null = null;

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

  const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (canonical) {
    canonical.href = `https://alexkremer.eu${c.path}`;
  }
}

function setupObservers(): void {
  revealObserver?.disconnect();
  scrollSpyCleanup?.();
  scrollSpyCleanup = null;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveals = Array.from(appRoot.querySelectorAll<HTMLElement>('.reveal'));

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('is-visible'));
  } else {
    document.documentElement.classList.add('js-reveal-ready');
    revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver?.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.06 },
    );

    for (const el of reveals) {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 1.05) {
        el.classList.add('is-visible');
      } else {
        revealObserver.observe(el);
      }
    }
  }

  const navLinks = Array.from(appRoot.querySelectorAll<HTMLAnchorElement>('[data-nav-section]'));
  const sections = navLinks
    .map((link) => document.getElementById(link.dataset.navSection ?? ''))
    .filter((section): section is HTMLElement => section !== null);

  if (sections.length > 0) {
    let ticking = false;

    const updateActiveNav = (): void => {
      ticking = false;
      const scrollY = window.scrollY;
      const threshold = 140;
      const atBottom =
        window.innerHeight + scrollY >= document.documentElement.scrollHeight - 24;

      let activeId: string | null = null;

      if (atBottom) {
        activeId = sections[sections.length - 1].id;
      } else {
        for (const section of sections) {
          const top = section.getBoundingClientRect().top;
          if (top <= threshold) {
            activeId = section.id;
          }
        }
      }

      for (const link of navLinks) {
        link.classList.toggle('is-active', activeId !== null && link.dataset.navSection === activeId);
      }
    };

    const onScroll = (): void => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateActiveNav);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    updateActiveNav();

    scrollSpyCleanup = () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }
}

function render(preserveRevealState = false): void {
  const previouslyVisible = preserveRevealState
    ? new Set(
        Array.from(appRoot.querySelectorAll<HTMLElement>('.reveal.is-visible'))
          .map((el) => el.id || el.dataset.expType)
          .filter(Boolean),
      )
    : null;

  appRoot.innerHTML = renderApp({
    content: CONTENT_BY_LOCALE[currentLocale],
    theme: currentTheme,
    experienceFilter,
    activeFlagshipTab,
    mobileMenuOpen,
  });

  if (previouslyVisible) {
    appRoot.querySelectorAll<HTMLElement>('.reveal').forEach((el) => {
      el.classList.add('is-visible');
    });
  }

  syncDocumentHead(currentLocale);
  setupObservers();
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

  const textEl = button.querySelector<HTMLElement>('.btn__text');
  const defaultIcon = button.querySelector<HTMLElement>('.btn__icon-default');
  const copiedIcon = button.querySelector<HTMLElement>('.btn__icon-copied');
  const defaultLabel = button.dataset.labelDefault ?? '';
  const copiedLabel = button.dataset.labelCopied ?? '';

  button.classList.add('is-copied');
  if (textEl) textEl.textContent = copiedLabel;
  if (defaultIcon) defaultIcon.hidden = true;
  if (copiedIcon) copiedIcon.hidden = false;

  const existingTimer = Number(button.dataset.copyTimer ?? '0');
  if (existingTimer) window.clearTimeout(existingTimer);

  const timer = window.setTimeout(() => {
    button.classList.remove('is-copied');
    if (textEl) textEl.textContent = defaultLabel;
    if (defaultIcon) defaultIcon.hidden = false;
    if (copiedIcon) copiedIcon.hidden = true;
    delete button.dataset.copyTimer;
  }, 2200);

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
      render(true);
    }
    return;
  }

  const themeBtn = target.closest<HTMLButtonElement>('[data-toggle-theme]');
  if (themeBtn) {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    applyTheme(currentTheme, true);
    render(true);
    return;
  }

  const menuBtn = target.closest<HTMLButtonElement>('[data-toggle-menu]');
  if (menuBtn) {
    mobileMenuOpen = !mobileMenuOpen;
    render(true);
    return;
  }

  const closeMenuLink = target.closest<HTMLElement>('[data-close-menu]');
  if (closeMenuLink && mobileMenuOpen) {
    mobileMenuOpen = false;
    render(true);
    return;
  }

  const expBtn = target.closest<HTMLButtonElement>('[data-exp-filter]');
  if (expBtn) {
    const nextFilter = expBtn.dataset.expFilter as ExperienceFilter | undefined;
    if (nextFilter && nextFilter !== experienceFilter) {
      experienceFilter = nextFilter;
      render(true);
    }
    return;
  }

  const tabBtn = target.closest<HTMLButtonElement>('[data-flagship-tab]');
  if (tabBtn) {
    const nextTab = tabBtn.dataset.flagshipTab;
    if (nextTab && nextTab !== activeFlagshipTab) {
      activeFlagshipTab = nextTab;
      render(true);
      const focused = appRoot.querySelector<HTMLButtonElement>(`[data-flagship-tab="${nextTab}"]`);
      focused?.focus();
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

  const tabBtn = target.closest<HTMLButtonElement>('[data-flagship-tab]');
  if (tabBtn && (event.key === 'ArrowRight' || event.key === 'ArrowLeft')) {
    event.preventDefault();
    const tabs = CONTENT_BY_LOCALE[currentLocale].projects.flagship.tabs;
    const currentIndex = tabs.findIndex((t) => t.id === activeFlagshipTab);
    if (currentIndex === -1) return;
    const delta = event.key === 'ArrowRight' ? 1 : -1;
    const nextTab = tabs[(currentIndex + delta + tabs.length) % tabs.length];
    activeFlagshipTab = nextTab.id;
    render(true);
    appRoot.querySelector<HTMLButtonElement>(`[data-flagship-tab="${nextTab.id}"]`)?.focus();
  }
});

window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && mobileMenuOpen) {
    mobileMenuOpen = false;
    render(true);
  }
});

applyTheme(currentTheme, false);
watchSystemTheme((next) => {
  currentTheme = next;
  render(true);
});

render(false);
