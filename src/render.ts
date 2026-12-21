import { iconForHref, icons } from './icons';
import { SUPPORTED_LOCALES, type Locale, type SiteContent } from './i18n';
import type { Theme } from './theme';

export interface RenderState {
  content: SiteContent;
  theme: Theme;
  activeTab: string;
  mobileMenuOpen: boolean;
  localTime: string;
}

const LINKS = {
  github: 'https://github.com/SneakyAnimeow',
  hireMeOrg: 'https://github.com/HireMeOrganisation',
  linkedin: 'https://www.linkedin.com/in/alex-kremer-dev/',
} as const;

const SECTION_ICONS = {
  work: icons.layers,
  experience: icons.briefcase,
  stack: icons.cpu,
  education: icons.graduationCap,
  contact: icons.mail,
} as const;

const FACT_ICONS = [icons.code, icons.mapPin, icons.briefcase, icons.languages];

const STACK_ICONS = [
  icons.code,
  icons.server,
  icons.layout,
  icons.database,
  icons.sparkles,
  icons.cpu,
  icons.shield,
  icons.monitor,
];

export function esc(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function extLink(label: string, href: string, className = ''): string {
  const classes = ['link-chip', className].filter(Boolean).join(' ');
  return `
    <a class="${classes}" href="${esc(href)}" target="_blank" rel="noopener noreferrer">
      <span class="link-chip__icon" aria-hidden="true">${iconForHref(href)}</span>
      <span class="link-chip__label">${esc(label)}</span>
      <span class="link-chip__arrow" aria-hidden="true">${icons.arrowUpRight}</span>
    </a>
  `;
}

/** Splits a "a · b · c" metadata string into stacked lines; the first line is emphasized. */
function metaLines(meta: string): string {
  return meta
    .split(' · ')
    .map((part, i) => `<span class="${i === 0 ? 'ledger-row__strong' : ''}">${esc(part)}</span>`)
    .join('');
}

/** Renders "a · b · c" as non-breaking items so wrapped lines never start with a separator. */
function stackItems(value: string, className = 'meta-stack'): string {
  const items = value
    .split(' · ')
    .map((item) => `<span class="meta-stack__item">${esc(item)}</span>`)
    .join(' ');
  return `<p class="${className}">${items}</p>`;
}

/** Renders a list of language names with the matching flag before each one. */
function flaggedValue(value: string, flags?: readonly string[]): string {
  if (!flags?.length) return esc(value);

  const separator = value.includes(' · ') ? ' · ' : ', ';
  const parts = value.split(separator);
  const terminator = separator === ' · ' ? ' ·' : ',';

  return parts
    .map((part, i) => {
      const flag = flags[i];
      const text = `${esc(part)}${i < parts.length - 1 ? terminator : ''}`;
      if (!flag) return text;
      return `<span class="flag-inline"><img class="flag flag--inline" src="${esc(flag)}" alt="" width="16" height="11" decoding="async" /><span>${text}</span></span>`;
    })
    .join(' ');
}

function renderLangButtons(current: Locale, label: string): string {
  const buttons = SUPPORTED_LOCALES.map(
    (item) => `
      <button
        type="button"
        class="lang-switch__btn${item.code === current ? ' is-active' : ''}"
        data-set-locale="${item.code}"
        aria-pressed="${item.code === current}"
        aria-label="${esc(item.native)} — ${esc(item.short)}"
        title="${esc(item.native)}"
        lang="${item.code}"
      >
        <img class="flag" src="${esc(item.flag)}" alt="" width="18" height="12" decoding="async" />
        <span class="lang-switch__code">${esc(item.short)}</span>
      </button>
    `,
  ).join('');
  return `<div class="lang-switch" role="group" aria-label="${esc(label)}">${buttons}</div>`;
}

function renderSectionRail(index: string, id: string, title: string, note: string, icon: string): string {
  return `
    <div class="section__rail">
      <div class="section__marker">
        <span class="section__icon" aria-hidden="true">${icon}</span>
        <span class="section__index">${esc(index)}</span>
      </div>
      <h2 class="section__title" id="${id}-heading">${esc(title)}</h2>
      <p class="section__note">${esc(note)}</p>
    </div>
  `;
}

export function renderApp(state: RenderState): string {
  const { content: c, theme, activeTab, mobileMenuOpen, localTime } = state;

  const selectedTab =
    c.work.caseStudy.tabs.find((t) => t.id === activeTab) ?? c.work.caseStudy.tabs[0];

  const themeToggleLabel = theme === 'dark' ? c.nav.themeToLight : c.nav.themeToDark;
  const themeIcon = theme === 'dark' ? icons.sun : icons.moon;
  const study = c.work.caseStudy;

  return `
    <a class="skip-link" href="#main-content">${esc(c.nav.skipToContent)}</a>

    <header class="site-header" id="top">
      <div class="container site-header__inner">
        <a class="brand" href="#top">
          <span class="brand__mark" aria-hidden="true">AK</span>
          <span class="brand__name">${esc(c.name)}</span>
        </a>

        <nav class="site-nav" aria-label="Primary">
          <a class="site-nav__link" href="#work" data-nav-section="work">${esc(c.nav.work)}</a>
          <a class="site-nav__link" href="#experience" data-nav-section="experience">${esc(c.nav.experience)}</a>
          <a class="site-nav__link" href="#stack" data-nav-section="stack">${esc(c.nav.stack)}</a>
          <a class="site-nav__link" href="#education" data-nav-section="education">${esc(c.nav.education)}</a>
          <a class="site-nav__link" href="#contact" data-nav-section="contact">${esc(c.nav.contact)}</a>
        </nav>

        <div class="header-controls">
          ${renderLangButtons(c.locale, c.nav.languageLabel)}
          <button type="button" class="icon-btn" data-toggle-theme aria-label="${esc(themeToggleLabel)}" title="${esc(themeToggleLabel)}">${themeIcon}</button>
          <button
            type="button"
            class="icon-btn mobile-menu-btn"
            data-toggle-menu
            aria-expanded="${mobileMenuOpen}"
            aria-controls="mobile-drawer"
            aria-label="${esc(mobileMenuOpen ? c.nav.menuClose : c.nav.menuOpen)}"
          >${mobileMenuOpen ? icons.close : icons.menu}</button>
        </div>
      </div>

      <div class="mobile-drawer" id="mobile-drawer" ${mobileMenuOpen ? '' : 'hidden'}>
        <nav class="container mobile-drawer__nav" aria-label="Mobile">
          <a class="mobile-drawer__link" href="#work" data-close-menu>${esc(c.nav.work)}</a>
          <a class="mobile-drawer__link" href="#experience" data-close-menu>${esc(c.nav.experience)}</a>
          <a class="mobile-drawer__link" href="#stack" data-close-menu>${esc(c.nav.stack)}</a>
          <a class="mobile-drawer__link" href="#education" data-close-menu>${esc(c.nav.education)}</a>
          <a class="mobile-drawer__link" href="#contact" data-close-menu>${esc(c.nav.contact)}</a>
        </nav>
      </div>
    </header>

    <main id="main-content">
      <section class="hero" aria-labelledby="hero-heading">
        <div class="container">
          <p class="hero__kicker">
            <span class="hero__kicker-dot" aria-hidden="true"></span>
            <span>${esc(c.hero.kicker)}</span>
          </p>
          <h1 class="hero__title" id="hero-heading">
            ${esc(c.name)}<span class="hero__title-dot" aria-hidden="true">.</span>
          </h1>

          <div class="grid-12 hero__body">
            <div class="hero__main">
              <p class="hero__lead">${esc(c.hero.lead)}</p>
              <div class="hero__actions">
                <a class="btn-primary" href="mailto:${esc(c.email)}">
                  <span class="btn-primary__icon" aria-hidden="true">${icons.mail}</span>
                  <span>${esc(c.email)}</span>
                </a>
                <button
                  type="button"
                  class="btn-text copy-btn"
                  data-copy-email="${esc(c.email)}"
                  data-label-default="${esc(c.hero.copyEmail)}"
                  data-label-copied="${esc(c.hero.copiedEmail)}"
                >
                  <span class="copy-btn__icon copy-btn__icon--copy" aria-hidden="true">${icons.copy}</span>
                  <span class="copy-btn__icon copy-btn__icon--check" aria-hidden="true">${icons.check}</span>
                  <span data-copy-label aria-live="polite">${esc(c.hero.copyEmail)}</span>
                </button>
              </div>
              <p class="hero__links">
                ${extLink('GitHub', LINKS.github)}
                ${extLink('HireMeOrganisation', LINKS.hireMeOrg)}
                ${extLink('LinkedIn', LINKS.linkedin)}
              </p>
            </div>

            <div class="hero__facts">
              ${c.hero.facts
                .map(
                  (fact, i) => `
                    <div class="facts__row">
                      <span class="facts__icon" aria-hidden="true">${FACT_ICONS[i] ?? icons.sparkles}</span>
                      <div class="facts__content">
                        <p class="facts__term">${esc(fact.label)}</p>
                        <p class="facts__val">${flaggedValue(fact.value, fact.flags)}</p>
                      </div>
                    </div>
                  `,
                )
                .join('')}
            </div>
          </div>
        </div>
      </section>

      <section class="section" id="work" aria-labelledby="work-heading">
        <div class="container grid-12">
          ${renderSectionRail(c.work.index, 'work', c.work.title, c.work.note, SECTION_ICONS.work)}

          <div class="section__content">
            <article class="ledger-row ledger-row--feature" id="project-hireme" aria-labelledby="hireme-heading">
              <div class="ledger-row__meta">${metaLines(study.meta)}</div>
              <div class="ledger-row__body">
                <div class="ledger-row__head">
                  <h3 class="ledger-row__title" id="hireme-heading">${esc(study.title)}</h3>
                  <span class="ledger-row__links">
                    ${study.primaryLinks.map((l) => extLink(l.label, l.href)).join('')}
                  </span>
                </div>
                <p class="ledger-row__lede">${esc(study.subtitle)}</p>
                <p class="ledger-row__text">${esc(study.summary)}</p>

                <dl class="fact-grid">
                  ${study.facts
                    .map(
                      (f) => `
                        <div class="fact-grid__item">
                          <dt class="fact-grid__value">${flaggedValue(f.value, f.flags)}</dt>
                          <dd class="fact-grid__label">${esc(f.label)}</dd>
                        </div>
                      `,
                    )
                    .join('')}
                </dl>

                <div class="tab-bar" role="tablist" aria-label="${esc(study.tabsLabel)}">
                  ${study.tabs
                    .map((tab) => {
                      const isSelected = tab.id === selectedTab.id;
                      return `
                        <button
                          type="button"
                          role="tab"
                          id="tab-${esc(tab.id)}"
                          class="tab-bar__btn${isSelected ? ' is-active' : ''}"
                          aria-selected="${isSelected}"
                          aria-controls="panel-${esc(tab.id)}"
                          tabindex="${isSelected ? '0' : '-1'}"
                          data-case-tab="${esc(tab.id)}"
                        >${esc(tab.label)}</button>
                      `;
                    })
                    .join('')}
                </div>

                <div class="tab-panel" role="tabpanel" id="panel-${esc(selectedTab.id)}" aria-labelledby="tab-${esc(selectedTab.id)}">
                  <h4 class="tab-panel__headline">${esc(selectedTab.headline)}</h4>
                  <ul class="detail-list">
                    ${selectedTab.points.map((pt) => `<li class="detail-list__item">${esc(pt)}</li>`).join('')}
                  </ul>
                  ${stackItems(selectedTab.stack)}
                </div>

                <p class="repo-links">
                  ${study.repoLinks.map((r) => extLink(r.label, r.href, 'link-chip--mono')).join('')}
                </p>
              </div>
            </article>

            ${c.work.projects
              .map(
                (project) => `
                  <article class="ledger-row" id="project-${esc(project.id)}">
                    <div class="ledger-row__meta">${metaLines(project.meta.split(' · ').slice(0, 2).join(' · '))}</div>
                    <div class="ledger-row__body">
                      <div class="ledger-row__head">
                        <h3 class="ledger-row__title">${esc(project.title)}</h3>
                        <span class="ledger-row__links">
                          ${project.links.map((l) => extLink(l.label, l.href)).join('')}
                        </span>
                      </div>
                      <p class="ledger-row__text">${esc(project.summary)}</p>
                      <p class="ledger-row__text ledger-row__text--muted">${esc(project.outcome)}</p>
                      ${stackItems(project.meta.split(' · ').slice(2).join(' · ').replaceAll(', ', ' · '))}
                    </div>
                  </article>
                `,
              )
              .join('')}

            <p class="ledger-foot">${extLink(c.work.archiveLinkLabel, `${LINKS.github}?tab=repositories`, 'link-chip--mono')}</p>
          </div>
        </div>
      </section>

      <section class="section" id="experience" aria-labelledby="experience-heading">
        <div class="container grid-12">
          ${renderSectionRail(c.experience.index, 'experience', c.experience.title, c.experience.note, SECTION_ICONS.experience)}

          <div class="section__content">
            ${c.experience.entries
              .map((entry, idx) => {
                const hasDetails = entry.highlights.length > 0;
                const stackLine = stackItems(entry.stack);
                return `
                  <article class="ledger-row">
                    <div class="ledger-row__meta">
                      <span class="ledger-row__strong">${esc(entry.period)}</span>
                      <span>${esc(entry.duration)}</span>
                      <span>${esc(entry.location)}</span>
                    </div>
                    <div class="ledger-row__body">
                      <h3 class="ledger-row__title">${esc(entry.company)}</h3>
                      <p class="ledger-row__role">${esc(entry.role)}</p>
                      <p class="ledger-row__text">${esc(entry.summary)}</p>
                      ${
                        hasDetails
                          ? `
                            <details class="disclosure"${idx === 0 ? ' open' : ''}>
                              <summary class="disclosure__summary">${esc(c.experience.detailsLabel)}</summary>
                              <ul class="detail-list detail-list--blocks">
                                ${entry.highlights
                                  .map(
                                    (h) => `
                                      <li class="detail-list__item">
                                        ${h.label ? `<span class="detail-list__label">${esc(h.label)}</span>` : ''}
                                        <span>${esc(h.text)}</span>
                                      </li>
                                    `,
                                  )
                                  .join('')}
                              </ul>
                              ${stackLine}
                            </details>
                          `
                          : stackLine
                      }
                    </div>
                  </article>
                `;
              })
              .join('')}
          </div>
        </div>
      </section>

      <section class="section" id="stack" aria-labelledby="stack-heading">
        <div class="container grid-12">
          ${renderSectionRail(c.stack.index, 'stack', c.stack.title, c.stack.note, SECTION_ICONS.stack)}

          <div class="section__content">
            <dl class="spec-table">
              ${c.stack.rows
                .map(
                  (row, i) => `
                    <div class="spec-table__row">
                      <dt class="spec-table__key">
                        <span class="spec-table__icon" aria-hidden="true">${STACK_ICONS[i] ?? icons.code}</span>
                        <span>${esc(row.category)}</span>
                      </dt>
                      <dd class="spec-table__val">${esc(row.items)}</dd>
                    </div>
                  `,
                )
                .join('')}
            </dl>
          </div>
        </div>
      </section>

      <section class="section" id="education" aria-labelledby="education-heading">
        <div class="container grid-12">
          ${renderSectionRail(c.education.index, 'education', c.education.title, c.education.note, SECTION_ICONS.education)}

          <div class="section__content">
            <article class="ledger-row">
              <div class="ledger-row__meta">${metaLines(c.education.vocational.meta)}</div>
              <div class="ledger-row__body">
                <h3 class="ledger-row__title">${esc(c.education.vocational.title)}</h3>
                <p class="ledger-row__role">${esc(c.education.vocational.school)}</p>
                <p class="ledger-row__text">${esc(c.education.vocational.summary)}</p>
              </div>
            </article>

            <article class="ledger-row">
              <div class="ledger-row__meta">${metaLines(c.education.matura.meta)}</div>
              <div class="ledger-row__body">
                <h3 class="ledger-row__title">${esc(c.education.matura.title)}</h3>
                <p class="ledger-row__role">${esc(c.education.matura.school)}</p>
                ${stackItems(
                  c.education.matura.results
                    .map((r) => `${r.subject} ${r.part.toLowerCase()} ${r.score}`)
                    .join(' · '),
                )}
              </div>
            </article>

            <article class="ledger-row">
              <div class="ledger-row__meta"><span class="ledger-row__strong">${esc(c.education.languagesTitle)}</span></div>
              <div class="ledger-row__body">
                <dl class="lang-ledger">
                  ${c.education.languages
                    .map(
                      (lang) => `
                        <div class="lang-ledger__row">
                          <dt class="lang-ledger__name">
                            <img class="flag lang-ledger__flag" src="${esc(lang.flag)}" alt="" width="18" height="12" decoding="async" />
                            <span>${esc(lang.name)}</span>
                          </dt>
                          <dd class="lang-ledger__level">${esc(lang.level)}</dd>
                          <dd class="lang-ledger__note">${esc(lang.note)}</dd>
                        </div>
                      `,
                    )
                    .join('')}
                </dl>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section class="section section--last" id="contact" aria-labelledby="contact-heading">
        <div class="container grid-12">
          ${renderSectionRail(c.contact.index, 'contact', c.contact.title, c.contact.note, SECTION_ICONS.contact)}

          <div class="section__content">
            <div class="contact-card">
              <p class="contact-body">${esc(c.contact.body)}</p>

              <p class="contact-email-row">
                <a class="contact-email" href="mailto:${esc(c.email)}">
                  <span class="contact-email__icon" aria-hidden="true">${icons.mail}</span>
                  <span>${esc(c.email)}</span>
                </a>
                <button
                  type="button"
                  class="btn-text copy-btn"
                  data-copy-email="${esc(c.email)}"
                  data-label-default="${esc(c.contact.copyEmail)}"
                  data-label-copied="${esc(c.contact.copiedEmail)}"
                >
                  <span class="copy-btn__icon copy-btn__icon--copy" aria-hidden="true">${icons.copy}</span>
                  <span class="copy-btn__icon copy-btn__icon--check" aria-hidden="true">${icons.check}</span>
                  <span data-copy-label aria-live="polite">${esc(c.contact.copyEmail)}</span>
                </button>
              </p>

              <p class="contact-note">
                <span class="contact-note__icon" aria-hidden="true">${icons.mapPin}</span>
                <span>${esc(c.contact.availability)}</span>
              </p>

              <ul class="elsewhere">
                ${c.contact.elsewhere
                  .map(
                    (item) => `
                      <li class="elsewhere__row">
                        <a class="elsewhere__link" href="${esc(item.href)}" target="_blank" rel="noopener noreferrer">
                          <span class="elsewhere__icon" aria-hidden="true">${iconForHref(item.href)}</span>
                          <span class="elsewhere__label">${esc(item.label)}</span>
                          <span class="elsewhere__handle">${esc(item.handle)}</span>
                          <span class="elsewhere__arrow" aria-hidden="true">${icons.arrowUpRight}</span>
                        </a>
                      </li>
                    `,
                  )
                  .join('')}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <div class="container footer__grid">
        <div class="footer__left">
          <p class="footer__meta">
            <span class="footer__copy">${esc(c.footer.copyright)}</span> · ${esc(c.footer.location)} ·
            <span data-local-time>${esc(localTime)}</span> · ${esc(c.footer.updated)}
          </p>
        </div>
        <div class="footer__right">
          ${renderLangButtons(c.locale, c.nav.languageLabel)}
          <a class="top-link" href="#top">
            <span>${esc(c.footer.backToTop)}</span>
            <span class="top-link__icon" aria-hidden="true">${icons.arrowUp}</span>
          </a>
        </div>
      </div>
    </footer>
  `;
}
