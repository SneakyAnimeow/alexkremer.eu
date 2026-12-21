import { icons } from './icons';
import { SUPPORTED_LOCALES, type Locale, type SiteContent } from './i18n';
import type { Theme } from './theme';

export type ExperienceFilter = 'all' | 'commercial' | 'internship';

export interface RenderState {
  content: SiteContent;
  theme: Theme;
  experienceFilter: ExperienceFilter;
  activeFlagshipTab: string;
  mobileMenuOpen: boolean;
}

const LINKS = {
  github: 'https://github.com/SneakyAnimeow',
  hireMeOrg: 'https://github.com/HireMeOrganisation',
  hireMeWeb: 'https://hiremeorganisation.github.io/',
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
    ).join('<span class="footer__sep" aria-hidden="true">·</span>');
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
  ).join('');
}

export function renderApp(state: RenderState): string {
  const { content: c, theme, experienceFilter, activeFlagshipTab, mobileMenuOpen } = state;

  const filteredExperience = c.experience.entries.filter((entry) =>
    experienceFilter === 'all' ? true : entry.type === experienceFilter,
  );

  const selectedTab =
    c.projects.flagship.tabs.find((t) => t.id === activeFlagshipTab) ?? c.projects.flagship.tabs[0];

  const themeToggleLabel = theme === 'dark' ? c.nav.themeToLight : c.nav.themeToDark;
  const themeIcon = theme === 'dark' ? icons.sun : icons.moon;

  return `
    <a class="skip-link" href="#main-content">${esc(c.nav.skipToContent)}</a>

    <header class="site-header" id="top">
      <div class="container site-header__inner">
        <a class="brand" href="#top" aria-label="${esc(c.name)}">
          <span class="brand__mark" aria-hidden="true">AK<span class="brand__dot"></span></span>
          <span class="brand__name">${esc(c.name)}</span>
        </a>

        <nav class="site-nav" aria-label="Primary">
          <a class="site-nav__link" href="#about" data-nav-section="about">${esc(c.nav.about)}</a>
          <a class="site-nav__link" href="#experience" data-nav-section="experience">${esc(c.nav.experience)}</a>
          <a class="site-nav__link" href="#projects" data-nav-section="projects">${esc(c.nav.projects)}</a>
          <a class="site-nav__link" href="#skills" data-nav-section="skills">${esc(c.nav.skills)}</a>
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

      <div class="mobile-drawer${mobileMenuOpen ? ' is-open' : ''}" id="mobile-drawer" ${mobileMenuOpen ? '' : 'hidden'}>
        <nav class="container mobile-drawer__nav" aria-label="Mobile">
          <a class="mobile-drawer__link" href="#about" data-close-menu>${esc(c.nav.about)}</a>
          <a class="mobile-drawer__link" href="#experience" data-close-menu>${esc(c.nav.experience)}</a>
          <a class="mobile-drawer__link" href="#projects" data-close-menu>${esc(c.nav.projects)}</a>
          <a class="mobile-drawer__link" href="#skills" data-close-menu>${esc(c.nav.skills)}</a>
          <a class="mobile-drawer__link" href="#education" data-close-menu>${esc(c.nav.education)}</a>
          <a class="mobile-drawer__link" href="#contact" data-close-menu>${esc(c.nav.contact)}</a>
        </nav>
      </div>
    </header>

    <main id="main-content">
      <!-- HERO -->
      <section class="hero" aria-labelledby="hero-heading">
        <div class="hero__grid-bg" aria-hidden="true"></div>
        <div class="container hero__layout">
          <div class="hero__content">
            <div class="status-pill">
              <span class="status-pill__dot" aria-hidden="true"></span>
              <span>${esc(c.hero.status)}</span>
            </div>

            <p class="eyebrow">${esc(c.hero.eyebrow)}</p>

            <h1 class="hero__title" id="hero-heading">
              <span>${esc(c.hero.headlinePrefix)}</span> <span class="hero__title-accent">${esc(c.hero.headlineAccent)}<span class="hero__period" aria-hidden="true">.</span></span>
            </h1>

            <p class="hero__lead">${esc(c.hero.lead)}</p>

            <div class="hero__actions">
              <a class="btn btn--primary" href="mailto:${esc(c.email)}">
                ${icons.mail}
                <span>${esc(c.email)}</span>
              </a>

              <button
                type="button"
                class="btn btn--secondary"
                data-copy-email="${esc(c.email)}"
                data-label-default="${esc(c.hero.copyEmail)}"
                data-label-copied="${esc(c.hero.copiedEmail)}"
              >
                <span class="btn__icon-default">${icons.copy}</span>
                <span class="btn__icon-copied" hidden>${icons.check}</span>
                <span class="btn__text">${esc(c.hero.copyEmail)}</span>
              </button>

              <a class="btn btn--ghost" href="#projects">
                <span>${esc(c.hero.secondaryCta)}</span>
                ${icons.arrowDown}
              </a>
            </div>

            <div class="social-strip" aria-label="${esc(c.contact.profilesLabel)}">
              <a class="social-link" href="${LINKS.github}" target="_blank" rel="noopener noreferrer">
                ${icons.github}
                <span>GitHub / SneakyAnimeow</span>
                ${icons.arrowUpRight}
              </a>
              <a class="social-link" href="${LINKS.hireMeOrg}" target="_blank" rel="noopener noreferrer">
                ${icons.layers}
                <span>HireMeOrganisation</span>
                ${icons.arrowUpRight}
              </a>
              <a class="social-link" href="${LINKS.linkedin}" target="_blank" rel="noopener noreferrer">
                ${icons.linkedin}
                <span>LinkedIn</span>
                ${icons.arrowUpRight}
              </a>
            </div>
          </div>

          <aside class="snapshot-card" aria-label="${esc(c.hero.snapshotTitle)}">
            <div class="snapshot-card__header">
              <span class="snapshot-card__title">${esc(c.hero.snapshotTitle)}</span>
              <span class="snapshot-card__domain">alexkremer.eu</span>
            </div>
            <dl class="snapshot-list">
              ${c.hero.snapshotItems
                .map(
                  (item) => `
                    <div class="snapshot-list__row">
                      <dt class="snapshot-list__term">${esc(item.label)}</dt>
                      <dd class="snapshot-list__val">
                        ${
                          item.href
                            ? `<a class="inline-link" href="${esc(item.href)}">${esc(item.value)} ${icons.arrowUpRight}</a>`
                            : esc(item.value)
                        }
                      </dd>
                    </div>
                  `,
                )
                .join('')}
            </dl>
          </aside>
        </div>
      </section>

      <!-- FOCUS / PILLARS -->
      <section class="section" id="about" aria-labelledby="about-heading">
        <div class="container">
          <div class="section__head reveal">
            <p class="eyebrow">${esc(c.about.eyebrow)}</p>
            <h2 class="section__title" id="about-heading">${esc(c.about.title)}</h2>
            <p class="section__intro">${esc(c.about.intro)}</p>
          </div>

          <div class="pillars-grid">
            ${c.about.pillars
              .map(
                (pillar) => `
                  <article class="card pillar-card reveal">
                    <span class="pillar-card__index">${esc(pillar.index)}</span>
                    <h3 class="pillar-card__title">${esc(pillar.title)}</h3>
                    <p class="pillar-card__desc">${esc(pillar.description)}</p>
                    <ul class="tag-list">
                      ${pillar.tags.map((tag) => `<li class="tag">${esc(tag)}</li>`).join('')}
                    </ul>
                  </article>
                `,
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- EXPERIENCE -->
      <section class="section section--tinted" id="experience" aria-labelledby="experience-heading">
        <div class="container">
          <div class="section__head section__head--split reveal">
            <div>
              <p class="eyebrow">${esc(c.experience.eyebrow)}</p>
              <h2 class="section__title" id="experience-heading">${esc(c.experience.title)}</h2>
              <p class="section__intro">${esc(c.experience.intro)}</p>
            </div>

            <div class="segmented" role="group" aria-label="${esc(c.experience.title)}">
              <button
                type="button"
                class="segmented__btn${experienceFilter === 'all' ? ' is-active' : ''}"
                data-exp-filter="all"
                aria-pressed="${experienceFilter === 'all'}"
              >${esc(c.experience.filterAll)}</button>
              <button
                type="button"
                class="segmented__btn${experienceFilter === 'commercial' ? ' is-active' : ''}"
                data-exp-filter="commercial"
                aria-pressed="${experienceFilter === 'commercial'}"
              >${esc(c.experience.filterCommercial)}</button>
              <button
                type="button"
                class="segmented__btn${experienceFilter === 'internship' ? ' is-active' : ''}"
                data-exp-filter="internship"
                aria-pressed="${experienceFilter === 'internship'}"
              >${esc(c.experience.filterInternships)}</button>
            </div>
          </div>

          <div class="timeline">
            ${filteredExperience
              .map(
                (entry) => `
                  <article class="timeline-item reveal" data-exp-type="${entry.type}">
                    <div class="timeline-item__meta">
                      <span class="timeline-item__period">${esc(entry.period)}</span>
                      ${entry.duration ? `<span class="timeline-item__duration">${esc(entry.duration)}</span>` : ''}
                      <span class="timeline-item__location">
                        ${icons.mapPin}
                        <span>${esc(entry.location)}</span>
                      </span>
                      <span class="badge badge--${entry.type}">${esc(entry.typeLabel)}</span>
                    </div>

                    <div class="card timeline-item__body">
                      <header class="timeline-item__header">
                        <h3 class="timeline-item__role">${esc(entry.role)}</h3>
                        <p class="timeline-item__company">${esc(entry.company)}</p>
                      </header>

                      <p class="timeline-item__summary">${esc(entry.summary)}</p>

                      <ul class="bullet-list">
                        ${entry.highlights
                          .map(
                            (h) => `
                              <li class="bullet-list__item">
                                ${h.label ? `<strong class="bullet-list__label">${esc(h.label)}:</strong> ` : ''}${esc(h.text)}
                              </li>
                            `,
                          )
                          .join('')}
                      </ul>

                      <ul class="tag-list">
                        ${entry.stack.map((tech) => `<li class="tag">${esc(tech)}</li>`).join('')}
                      </ul>
                    </div>
                  </article>
                `,
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- PROJECTS -->
      <section class="section" id="projects" aria-labelledby="projects-heading">
        <div class="container">
          <div class="section__head reveal">
            <p class="eyebrow">${esc(c.projects.eyebrow)}</p>
            <h2 class="section__title" id="projects-heading">${esc(c.projects.title)}</h2>
            <p class="section__intro">${esc(c.projects.intro)}</p>
          </div>

          <!-- Flagship Case Study: HireMe! -->
          <article class="card flagship-card reveal" id="flagship-hireme" aria-labelledby="flagship-title">
            <div class="flagship-card__top">
              <div class="flagship-card__intro">
                <span class="badge badge--accent">${esc(c.projects.flagship.badge)}</span>
                <h3 class="flagship-card__title" id="flagship-title">${esc(c.projects.flagship.title)}</h3>
                <p class="flagship-card__subtitle">${esc(c.projects.flagship.subtitle)}</p>
                <p class="flagship-card__desc">${esc(c.projects.flagship.description)}</p>
              </div>

              <div class="flagship-card__ctas">
                ${c.projects.flagship.links
                  .map(
                    (link) => `
                      <a
                        class="btn ${link.primary ? 'btn--primary' : 'btn--secondary'}"
                        href="${esc(link.href)}"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span>${esc(link.label)}</span>
                        ${icons.arrowUpRight}
                      </a>
                    `,
                  )
                  .join('')}
              </div>
            </div>

            <div class="metrics-bar">
              ${c.projects.flagship.metrics
                .map(
                  (m) => `
                    <div class="metric">
                      <span class="metric__value">${esc(m.value)}</span>
                      <span class="metric__label">${esc(m.label)}</span>
                    </div>
                  `,
                )
                .join('')}
            </div>

            <div class="flagship-tabs">
              <div class="tab-bar" role="tablist" aria-label="HireMe! architecture">
                ${c.projects.flagship.tabs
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
                        data-flagship-tab="${esc(tab.id)}"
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
                <ul class="bullet-list">
                  ${selectedTab.points.map((pt) => `<li class="bullet-list__item">${esc(pt)}</li>`).join('')}
                </ul>
                <ul class="tag-list">
                  ${selectedTab.stack.map((tech) => `<li class="tag tag--accent">${esc(tech)}</li>`).join('')}
                </ul>
              </div>
            </div>

            <div class="repo-strip">
              ${c.projects.flagship.repoLinks
                .map(
                  (repo) => `
                    <a class="repo-pill" href="${esc(repo.href)}" target="_blank" rel="noopener noreferrer">
                      <span class="repo-pill__head">
                        <span class="repo-pill__name">${esc(repo.name)}</span>
                        ${icons.arrowUpRight}
                      </span>
                      <span class="repo-pill__role">${esc(repo.role)}</span>
                    </a>
                  `,
                )
                .join('')}
            </div>
          </article>

          <!-- Selected Repositories Grid -->
          <div class="subhead reveal">
            <h3 class="subhead__title">${esc(c.projects.selectedTitle)}</h3>
          </div>

          <div class="projects-grid">
            ${c.projects.cards
              .map(
                (card) => `
                  <article class="card project-card reveal">
                    <div class="project-card__meta">
                      <span class="project-card__eyebrow">${esc(card.eyebrow)}</span>
                      <span class="project-card__year">${esc(card.year)}</span>
                    </div>
                    <h4 class="project-card__title">${esc(card.name)}</h4>
                    <p class="project-card__summary">${esc(card.summary)}</p>
                    <ul class="bullet-list bullet-list--compact">
                      ${card.highlights.map((h) => `<li class="bullet-list__item">${esc(h)}</li>`).join('')}
                    </ul>
                    <div class="project-card__foot">
                      <ul class="tag-list">
                        ${card.stack.map((tech) => `<li class="tag">${esc(tech)}</li>`).join('')}
                      </ul>
                      <div class="project-card__links">
                        ${card.links
                          .map(
                            (l) => `
                              <a class="text-link" href="${esc(l.href)}" target="_blank" rel="noopener noreferrer">
                                ${l.label === 'NuGet' ? icons.packageBox : icons.github}
                                <span>${esc(l.label)}</span>
                                ${icons.arrowUpRight}
                              </a>
                            `,
                          )
                          .join('')}
                      </div>
                    </div>
                  </article>
                `,
              )
              .join('')}
          </div>

          <!-- Additional Projects Row -->
          <div class="more-repos reveal">
            <div class="more-repos__head">
              <h3 class="more-repos__title">${esc(c.projects.moreTitle)}</h3>
              <a class="text-link" href="${LINKS.github}?tab=repositories" target="_blank" rel="noopener noreferrer">
                <span>${esc(c.projects.viewAllGitHub)}</span>
                ${icons.arrowUpRight}
              </a>
            </div>

            <div class="more-repos__grid">
              ${c.projects.moreRepos
                .map(
                  (repo) => `
                    <article class="card compact-card">
                      <h4 class="compact-card__title">${esc(repo.name)}</h4>
                      <p class="compact-card__desc">${esc(repo.summary)}</p>
                      <div class="compact-card__foot">
                        <ul class="tag-list tag-list--tight">
                          ${repo.stack.map((tech) => `<li class="tag">${esc(tech)}</li>`).join('')}
                        </ul>
                        <div class="compact-card__links">
                          ${repo.links
                            .map(
                              (link) => `
                                <a class="inline-link" href="${esc(link.href)}" target="_blank" rel="noopener noreferrer">
                                  ${esc(link.label)} ${icons.arrowUpRight}
                                </a>
                              `,
                            )
                            .join('')}
                        </div>
                      </div>
                    </article>
                  `,
                )
                .join('')}
            </div>
          </div>
        </div>
      </section>

      <!-- SKILLS -->
      <section class="section section--tinted" id="skills" aria-labelledby="skills-heading">
        <div class="container">
          <div class="section__head reveal">
            <p class="eyebrow">${esc(c.skills.eyebrow)}</p>
            <h2 class="section__title" id="skills-heading">${esc(c.skills.title)}</h2>
            <p class="section__intro">${esc(c.skills.intro)}</p>
          </div>

          <div class="skills-grid">
            ${c.skills.categories
              .map(
                (cat) => `
                  <article class="card skill-card reveal">
                    <h3 class="skill-card__title">${esc(cat.title)}</h3>
                    <p class="skill-card__subtitle">${esc(cat.subtitle)}</p>
                    <ul class="tag-list tag-list--skills">
                      ${cat.items.map((item) => `<li class="tag tag--skill">${esc(item)}</li>`).join('')}
                    </ul>
                  </article>
                `,
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- EDUCATION & LANGUAGES -->
      <section class="section" id="education" aria-labelledby="education-heading">
        <div class="container">
          <div class="section__head reveal">
            <p class="eyebrow">${esc(c.education.eyebrow)}</p>
            <h2 class="section__title" id="education-heading">${esc(c.education.title)}</h2>
          </div>

          <div class="edu-layout">
            <article class="card edu-card reveal">
              <div class="edu-card__badges">
                <span class="badge badge--accent">${esc(c.education.vocational.eqf)}</span>
                <span class="edu-card__period">${esc(c.education.vocational.period)}</span>
              </div>
              <h3 class="edu-card__title">${esc(c.education.vocational.title)}</h3>
              <p class="edu-card__school">
                ${esc(c.education.vocational.institution)} · ${esc(c.education.vocational.location)}
              </p>

              <div class="edu-domains">
                ${c.education.vocational.details
                  .map(
                    (d) => `
                      <div class="edu-domain">
                        <h4 class="edu-domain__title">${esc(d.title)}</h4>
                        <p class="edu-domain__text">${esc(d.text)}</p>
                      </div>
                    `,
                  )
                  .join('')}
              </div>
            </article>

            <div class="edu-side">
              <article class="card lang-card reveal">
                <h3 class="lang-card__title">${esc(c.education.languagesTitle)}</h3>
                <p class="lang-card__subtitle">${esc(c.education.languagesSubtitle)}</p>

                <ul class="lang-bars">
                  ${c.education.spokenLanguages
                    .map(
                      (lang) => `
                        <li class="lang-bar">
                          <div class="lang-bar__row">
                            <span class="lang-bar__name">${esc(lang.name)}</span>
                            <span class="lang-bar__level">${esc(lang.level)}</span>
                          </div>
                          <div class="lang-bar__track" role="presentation">
                            <span class="lang-bar__fill" style="width: ${lang.fillPercent}%"></span>
                          </div>
                          <p class="lang-bar__note">${esc(lang.note)}</p>
                        </li>
                      `,
                    )
                    .join('')}
                </ul>
              </article>

              <article class="card matura-card reveal">
                <div class="edu-card__badges">
                  <span class="badge">${esc(c.education.matura.eqf)}</span>
                  <span class="edu-card__period">${esc(c.education.matura.period)}</span>
                </div>
                <h3 class="matura-card__title">${esc(c.education.matura.title)}</h3>
                <p class="edu-card__school">${esc(c.education.matura.institution)}</p>
                <p class="matura-card__note">${esc(c.education.matura.note)}</p>

                <dl class="matura-list">
                  ${c.education.matura.results
                    .map(
                      (r) => `
                        <div class="matura-list__row">
                          <dt class="matura-list__subj">${esc(r.subject)} <span class="matura-list__part">· ${esc(r.part)}</span></dt>
                          <dd class="matura-list__score">${esc(r.score)}</dd>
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

      <!-- CONTACT -->
      <section class="section section--contact" id="contact" aria-labelledby="contact-heading">
        <div class="container">
          <div class="contact-panel reveal">
            <div class="contact-panel__main">
              <p class="eyebrow eyebrow--light">${esc(c.contact.eyebrow)}</p>
              <h2 class="contact-panel__title" id="contact-heading">${esc(c.contact.title)}</h2>
              <p class="contact-panel__body">${esc(c.contact.body)}</p>
              <p class="contact-panel__note">${esc(c.contact.availabilityNote)}</p>
            </div>

            <div class="contact-panel__actions">
              <div class="contact-box">
                <span class="contact-box__label">${esc(c.contact.emailLabel)}</span>
                <a class="contact-box__email" href="mailto:${esc(c.email)}">${esc(c.email)}</a>
                <div class="contact-box__buttons">
                  <a class="btn btn--primary" href="mailto:${esc(c.email)}">
                    ${icons.mail}
                    <span>${esc(c.contact.sendEmail)}</span>
                  </a>
                  <button
                    type="button"
                    class="btn btn--contact-copy"
                    data-copy-email="${esc(c.email)}"
                    data-label-default="${esc(c.contact.copyEmail)}"
                    data-label-copied="${esc(c.contact.copiedEmail)}"
                  >
                    <span class="btn__icon-default">${icons.copy}</span>
                    <span class="btn__icon-copied" hidden>${icons.check}</span>
                    <span class="btn__text">${esc(c.contact.copyEmail)}</span>
                  </button>
                </div>
              </div>

              <div class="contact-links">
                <span class="contact-box__label">${esc(c.contact.profilesLabel)}</span>
                <div class="contact-links__list">
                  <a class="contact-link-row" href="${LINKS.github}" target="_blank" rel="noopener noreferrer">
                    <span class="contact-link-row__left">${icons.github}<span>github.com/SneakyAnimeow</span></span>
                    ${icons.arrowUpRight}
                  </a>
                  <a class="contact-link-row" href="${LINKS.hireMeOrg}" target="_blank" rel="noopener noreferrer">
                    <span class="contact-link-row__left">${icons.layers}<span>github.com/HireMeOrganisation</span></span>
                    ${icons.arrowUpRight}
                  </a>
                  <a class="contact-link-row" href="${LINKS.linkedin}" target="_blank" rel="noopener noreferrer">
                    <span class="contact-link-row__left">${icons.linkedin}<span>linkedin.com/in/alex-kremer-dev</span></span>
                    ${icons.arrowUpRight}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <div class="container site-footer__inner">
        <div class="site-footer__left">
          <span class="site-footer__copy">${esc(c.footer.copyright)}</span>
          <span class="site-footer__privacy">${esc(c.footer.privacyNote)}</span>
        </div>

        <div class="site-footer__right">
          <div class="footer__langs" role="group" aria-label="${esc(c.nav.languageLabel)}">
            ${renderLangButtons(c.locale, 'footer')}
          </div>
          <a class="back-top" href="#top">
            <span>${esc(c.footer.backToTop)}</span>
            ${icons.arrowUp}
          </a>
        </div>
      </div>
    </footer>
  `;
}
