export type Theme = 'light' | 'dark';

const THEME_STORAGE_KEY = 'alexkremer.theme';

export function getInitialTheme(): Theme {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function applyTheme(theme: Theme, persist = false): void {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;

  const metaTheme = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.content = theme === 'dark' ? '#0b0f17' : '#f7f8fa';
  }

  if (persist) {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage access errors
    }
  }
}

export function watchSystemTheme(onChange: (theme: Theme) => void): void {
  const media = window.matchMedia('(prefers-color-scheme: dark)');
  media.addEventListener('change', (event) => {
    try {
      if (window.localStorage.getItem(THEME_STORAGE_KEY)) {
        return;
      }
    } catch {
      // Ignore
    }
    const next: Theme = event.matches ? 'dark' : 'light';
    applyTheme(next, false);
    onChange(next);
  });
}
