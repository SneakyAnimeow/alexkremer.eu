import { icons } from './icons';
import { SUPPORTED_LOCALES, type Locale, type SiteContent } from './i18n';
import type { Theme } from './theme';

export type ExperienceFilter = 'all' | 'commercial' | 'internship';

export interface RenderState {
  content: SiteContent;
  theme: Theme;
  experienceFilter: ExperienceFilter;
  activeTab: string;
  mobileMenuOpen: boolean;
  localTime: string;
}

const LINKS = {
  github: 'https://github.com/SneakyAnimeow',
  hireMeOrg: 'https://github.com/HireMeOrganisation',
  linkedin: 'https://www.linkedin.com/in/alex-kremer-dev/',
} as const;

export function esc(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function extLink(label: string, href: string, className = 'link'): string {
  return `<a class="${className}" href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(label)}<span class="ext-arrow" aria-hidden="true">↗</span></a>`;
}

function renderLangButtons(current: Locale, variant: 'header' | 'footer'): string {
  if (variant === 'footer') {
    return SUPPORTED_LOCALES.map(
      (item) => `
        <button
          type="button"
          class="footer__lang-btn${item.code === current ? ' is-active' : ''}"
          data-set-locale="${item.code}"
          aria-pressed="${item.code === current}"
        >${esc(item.native)}</button>
      `,
    ).join('<span class="lang-switch__sep" aria-hidden="true">·</span>');
  }

  return SUPPORTED_LOCALES.map(
    (item) => `
      <button
        type="button"
        class="lang-switch__btn${item.code === current ? ' is-active' : ''}"
        data-set-locale="${item.code}"
        aria-pressed="${item.code === current}"
        aria-label="${esc(item.native)}"
        title="${esc(item.native)}"
      >${esc(item.short)}</button>
    `,
  ).join('<span class="lang-switch__sep" aria-hidden="true">/</span>');
}

export function renderApp(state: RenderState): string {
  const { content: c, theme, experienceFilter, activeTab, mobileMenuOpen, localTime } = state;

  const filteredExperience = c.experience.entries.filter((entry) =>
    experienceFilter === 'all' ? true : entry.type === experienceFilter,
  );

  const selectedTab =
    c.work.caseStudy.tabs.find((t) => t.id === activeTab) ?? c.work.caseStudy.tabs[0];

  const themeToggleLabel = theme === 'dark' ? c.nav.themeToLight : c.nav.themeToDark;
  const themeIcon = theme === 'dark' ? icons.sun : icons.moon;

  return `
    <a class="skip-link" href="#main-content">${esc(c.nav.skipToContent)}</a>

    <header class="site-header" id="top">
      <div class="container site-header__inner">
        <a class="brand" href="#top">${esc(c.name)}</a>

        <nav class="site-nav" aria-label="Primary">
          <a class="site-nav__link" href="#work" data-nav-section="work">${esc(c.nav.work)}</a>
          <a class="site-nav__link" href="#experience" data-nav-section="experience">${esc(c.nav.experience)}</a>
          <a class="site-nav__link" href="#stack" data-nav-section="stack">${esc(c.nav.stack)}</a>
          <a class="site-nav__link" href="#education" data-nav-section="education">${esc(c.nav.education)}</a>
          <a class="site-nav__link" href="#contact" data-nav-section="contact">${esc(c.nav.contact)}</a>
        </nav>

        <div class="header-controls">
          <div class="lang-switch" role="group" aria-label="${esc(c.nav.languageLabel)}">
            ${renderLangButtons(c.locale, 'header')}
          </div>

          <button
            type="button"
            class="icon-btn"
            data-toggle-theme
            aria-label="${esc(themeToggleLabel)}"
            title="${esc(themeToggleLabel)}"
          >
            ${themeIcon}
          </button>

          <button
            type="button"
            class="icon-btn mobile-menu-btn"
            data-toggle-menu
            aria-expanded="${mobileMenuOpen}"
            aria-controls="mobile-drawer"
            aria-label="${esc(mobileMenuOpen ? c.nav.menuClose : c.nav.menuOpen)}"
          >
            ${mobileMenuOpen ? icons.close : icons.menu}
          </button>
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
      <!-- HERO -->
      <section class="hero" aria-labelledby="hero-heading">
        <div class="container grid-12">
          <div class="hero__main">
            <p class="hero__kicker">${esc(c.hero.kicker)}</p>
            <h1 class="hero__title" id="hero-heading">${esc(c.name)}</h1>
            <p class="hero__lead">${esc(c.hero.lead)}</p>

            <div class="hero__actions">
              <a class="btn-primary" href="mailto:${esc(c.email)}">${esc(c.hero.emailCta)} — ${esc(c.email)}</a>
              <button
                type="button"
                class="btn-text"
                data-copy-email="${esc(c.email)}"
                data-label-default="${esc(c.hero.copyEmail)}"
                data-label-copied="${esc(c.hero.copiedEmail)}"
              >${esc(c.hero.copyEmail)}</button>
            </div>

            <div class="hero__links">
              ${extLink('GitHub', LINKS.github)}
              ${extLink('HireMeOrganisation', LINKS.hireMeOrg)}
              ${extLink('LinkedIn', LINKS.linkedin)}
            </div>
          </div>

          <aside class="hero__meta" aria-label="${esc(c.name)}">
            <dl class="meta-list">
              ${c.hero.facts
                .map(
                  (fact) => `
                    <div class="meta-list__row">
                      <dt class="meta-list__term">${esc(fact.label)}</dt>
                      <dd class="meta-list__val">${esc(fact.value)}</dd>
                    </div>
                  `,
                )
                .join('')}
            </dl>
          </aside>
        </div>
      </section>

      <!-- 01 SELECTED WORK -->
      <section class="section" id="work" aria-labelledby="work-heading">
        <div class="container grid-12">
          <div class="section__rail">
            <span class="section__index">${esc(c.work.index)}</span>
            <h2 class="section__title" id="work-heading">${esc(c.work.title)}</h2>
            <p class="section__note">${esc(c.work.note)}</p>
          </div>

          <div class="section__content">
            <article class="case-study" id="project-hireme" aria-labelledby="hireme-heading">
              <p class="case-study__meta">${esc(c.work.caseStudy.meta)}</p>
              <div class="case-study__head">
                <h3 class="case-study__title" id="hireme-heading">${esc(c.work.caseStudy.title)}</h3>
                <div class="case-study__primary-links">
                  ${c.work.caseStudy.primaryLinks
                    .map((l, idx) => extLink(l.label, l.href, idx === 0 ? 'link link--accent' : 'link'))
                    .join('')}
                </div>
              </div>
              <p class="case-study__subtitle">${esc(c.work.caseStudy.subtitle)}</p>
              <p class="case-study__summary">${esc(c.work.caseStudy.summary)}</p>

              <dl class="fact-strip">
                ${c.work.caseStudy.facts
                  .map(
                    (f) => `
                      <div class="fact-strip__item">
                        <dt class="fact-strip__value">${esc(f.value)}</dt>
                        <dd class="fact-strip__label">${esc(f.label)}</dd>
                      </div>
                    `,
                  )
                  .join('')}
              </dl>

              <div class="tab-bar" role="tablist" aria-label="${esc(c.work.caseStudy.tabsLabel)}">
                ${c.work.caseStudy.tabs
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

              <div
                class="tab-panel"
                role="tabpanel"
                id="panel-${esc(selectedTab.id)}"
                aria-labelledby="tab-${esc(selectedTab.id)}"
              >
                <h4 class="tab-panel__headline">${esc(selectedTab.headline)}</h4>
                <ul class="detail-list">
                  ${selectedTab.points.map((pt) => `<li class="detail-list__item">${esc(pt)}</li>`).join('')}
                </ul>
                <p class="meta-stack">${esc(selectedTab.stack)}</p>
              </div>

              <div class="repo-links">
                <span class="repo-links__label">${esc(c.work.caseStudy.reposLabel)}</span>
                ${c.work.caseStudy.repoLinks.map((r) => extLink(r.label, r.href, 'link link--mono')).join('')}
              </div>
            </article>

            <ol class="project-list">
              ${c.work.projects
                .map(
                  (project) => `
                    <li class="project-row" id="project-${esc(project.id)}">
                      <p class="project-row__meta">${esc(project.meta)}</p>
                      <div class="project-row__head">
                        <h3 class="project-row__title">${esc(project.title)}</h3>
                        <div class="project-row__links">
                          ${project.links.map((l) => extLink(l.label, l.href)).join('')}
                        </div>
                      </div>
                      <p class="project-row__summary">${esc(project.summary)}</p>
                      <p class="project-row__outcome">${esc(project.outcome)}</p>
                    </li>
                  `,
                )
                .join('')}
            </ol>

            <div class="archive-foot">
              <p>${esc(c.work.archiveNote)}</p>
              <p>${extLink(c.work.archiveLinkLabel, `${LINKS.github}?tab=repositories`, 'link link--accent')}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- 02 EXPERIENCE -->
      <section class="section" id="experience" aria-labelledby="experience-heading">
        <div class="container grid-12">
          <div class="section__rail">
            <span class="section__index">${esc(c.experience.index)}</span>
            <h2 class="section__title" id="experience-heading">${esc(c.experience.title)}</h2>
            <p class="section__note">${esc(c.experience.note)}</p>

            <div class="filter-bar" role="group" aria-label="${esc(c.experience.title)}">
              <button
                type="button"
                class="filter-bar__btn${experienceFilter === 'all' ? ' is-active' : ''}"
                data-exp-filter="all"
                aria-pressed="${experienceFilter === 'all'}"
              >${esc(c.experience.filterAll)}</button>
              <button
                type="button"
                class="filter-bar__btn${experienceFilter === 'commercial' ? ' is-active' : ''}"
                data-exp-filter="commercial"
                aria-pressed="${experienceFilter === 'commercial'}"
              >${esc(c.experience.filterCommercial)}</button>
              <button
                type="button"
                class="filter-bar__btn${experienceFilter === 'internship' ? ' is-active' : ''}"
                data-exp-filter="internship"
                aria-pressed="${experienceFilter === 'internship'}"
              >${esc(c.experience.filterInternships)}</button>
            </div>
          </div>

          <div class="section__content">
            <div class="exp-list">
              ${filteredExperience
                .map(
                  (entry) => `
                    <article class="exp-entry" data-exp-type="${entry.type}">
                      <div class="exp-entry__meta">
                        <span class="exp-entry__period">${esc(entry.period)}</span>
                        <span aria-hidden="true">·</span>
                        <span>${esc(entry.duration)}</span>
                        <span aria-hidden="true">·</span>
                        <span>${esc(entry.location)}</span>
                      </div>
                      <header class="exp-entry__head">
                        <h3 class="exp-entry__role">
                          ${esc(entry.role)} <span class="exp-entry__company">— ${esc(entry.company)}</span>
                        </h3>
                      </header>
                      <p class="exp-entry__summary">${esc(entry.summary)}</p>
                      ${
                        entry.highlights.length > 0
                          ? `
                            <ul class="detail-list">
                              ${entry.highlights
                                .map(
                                  (h) => `
                                    <li class="detail-list__item">
                                      ${h.label ? `<span class="detail-list__label">${esc(h.label)}:</span> ` : ''}${esc(h.text)}
                                    </li>
                                  `,
                                )
                                .join('')}
                            </ul>
                          `
                          : ''
                      }
                      <p class="meta-stack">${esc(entry.stack)}</p>
                    </article>
                  `,
                )
                .join('')}
            </div>
          </div>
        </div>
      </section>

      <!-- 03 TECHNICAL STACK -->
      <section class="section" id="stack" aria-labelledby="stack-heading">
        <div class="container grid-12">
          <div class="section__rail">
            <span class="section__index">${esc(c.stack.index)}</span>
            <h2 class="section__title" id="stack-heading">${esc(c.stack.title)}</h2>
            <p class="section__note">${esc(c.stack.note)}</p>
          </div>

          <div class="section__content">
            <dl class="spec-table">
              ${c.stack.rows
                .map(
                  (row) => `
                    <div class="spec-table__row">
                      <dt class="spec-table__key">${esc(row.category)}</dt>
                      <dd class="spec-table__val">${esc(row.items)}</dd>
                    </div>
                  `,
                )
                .join('')}
            </dl>
          </div>
        </div>
      </section>

      <!-- 04 EDUCATION & LANGUAGES -->
      <section class="section" id="education" aria-labelledby="education-heading">
        <div class="container grid-12">
          <div class="section__rail">
            <span class="section__index">${esc(c.education.index)}</span>
            <h2 class="section__title" id="education-heading">${esc(c.education.title)}</h2>
            <p class="section__note">${esc(c.education.note)}</p>
          </div>

          <div class="section__content">
            <div class="edu-stack">
              <article class="edu-block">
                <p class="edu-block__meta">${esc(c.education.vocational.meta)}</p>
                <h3 class="edu-block__title">${esc(c.education.vocational.title)}</h3>
                <p class="edu-block__school">${esc(c.education.vocational.school)}</p>
                <p class="edu-block__text">${esc(c.education.vocational.summary)}</p>
              </article>

              <article class="edu-block">
                <p class="edu-block__meta">${esc(c.education.matura.meta)}</p>
                <h3 class="edu-block__title">${esc(c.education.matura.title)}</h3>
                <p class="edu-block__school">${esc(c.education.matura.school)}</p>
                <p class="edu-block__text">${esc(c.education.matura.note)}</p>
                <dl class="score-table">
                  ${c.education.matura.results
                    .map(
                      (r) => `
                        <div class="score-table__row">
                          <dt class="score-table__name">
                            ${esc(r.subject)} <span class="score-table__part">— ${esc(r.part)}</span>
                          </dt>
                          <dd class="score-table__val">${esc(r.score)}</dd>
                        </div>
                      `,
                    )
                    .join('')}
                </dl>
              </article>

              <article class="edu-block">
                <h3 class="edu-block__title">${esc(c.education.languagesTitle)}</h3>
                <dl class="lang-ledger">
                  ${c.education.languages
                    .map(
                      (lang) => `
                        <div class="lang-ledger__row">
                          <dt class="lang-ledger__name">${esc(lang.name)}</dt>
                          <dd class="lang-ledger__level">${esc(lang.level)}</dd>
                          <dd class="lang-ledger__note">${esc(lang.note)}</dd>
                        </div>
                      `,
                    )
                    .join('')}
                </dl>
              </article>
            </div>
          </div>
        </div>
      </section>

      <!-- 05 CONTACT -->
      <section class="section" id="contact" aria-labelledby="contact-heading">
        <div class="container grid-12">
          <div class="section__rail">
            <span class="section__index">${esc(c.contact.index)}</span>
            <h2 class="section__title" id="contact-heading">${esc(c.contact.title)}</h2>
            <p class="section__note">${esc(c.contact.note)}</p>
          </div>

          <div class="section__content">
            <p class="contact-body">${esc(c.contact.body)}</p>

            <div class="contact-email-row">
              <a class="contact-email" href="mailto:${esc(c.email)}">${esc(c.email)}</a>
              <button
                type="button"
                class="btn-text"
                data-copy-email="${esc(c.email)}"
                data-label-default="${esc(c.contact.copyEmail)}"
                data-label-copied="${esc(c.contact.copiedEmail)}"
              >${esc(c.contact.copyEmail)}</button>
            </div>

            <p class="contact-note">${esc(c.contact.availability)}</p>

            <div class="elsewhere-table">
              ${c.contact.elsewhere
                .map(
                  (item) => `
                    <a class="elsewhere-row" href="${esc(item.href)}" target="_blank" rel="noopener noreferrer">
                      <span class="elsewhere-row__label">${esc(item.label)}</span>
                      <span class="elsewhere-row__handle">${esc(item.handle)} <span aria-hidden="true">↗</span></span>
                    </a>
                  `,
                )
                .join('')}
            </div>
          </div>
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <div class="container footer__grid">
        <div class="footer__left">
          <p class="footer__meta">
            <span class="footer__copy">${esc(c.footer.copyright)}</span>
            <span aria-hidden="true"> · </span>
            <span>${esc(c.footer.location)}</span>
            <span aria-hidden="true"> · </span>
            <span data-local-time>${esc(localTime)}</span>
            <span aria-hidden="true"> · </span>
            <span>${esc(c.footer.updated)}</span>
          </p>
          <p class="footer__meta">${esc(c.footer.colophon)}</p>
        </div>

        <div class="footer__right">
          <div class="footer__langs" role="group" aria-label="${esc(c.nav.languageLabel)}">
            ${renderLangButtons(c.locale, 'footer')}
          </div>
          <a class="link link--mono" href="#top">${esc(c.footer.backToTop)}</a>
        </div>
      </div>
    </footer>
  `;
}
