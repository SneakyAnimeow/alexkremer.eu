import type { SiteContent } from './types';

export const en: SiteContent = {
  locale: 'en',
  htmlLang: 'en',
  path: '/',
  name: 'Alex Kremer',
  monogram: 'AK',
  email: 'contact@alexkremer.eu',
  meta: {
    title: 'Alex Kremer — Full-Stack Software Developer (Java, .NET & AI)',
    description:
      'Portfolio of Alex Kremer — Full-Stack Software Developer specializing in .NET, Java, TypeScript, enterprise modernization, AI pipelines, and developer tooling. Available for remote and on-site roles in Germany.',
    ogTitle: 'Alex Kremer — Full-Stack Software Developer',
    ogDescription:
      '5+ years shipping .NET, Java, React/Angular, AI pipelines, and open-source developer tooling. Open to remote & on-site roles in Germany.',
  },
  nav: {
    skipToContent: 'Skip to main content',
    about: 'Focus',
    experience: 'Experience',
    projects: 'Projects',
    skills: 'Stack',
    education: 'Education',
    contact: 'Contact',
    languageLabel: 'Select language',
    themeToLight: 'Switch to light theme',
    themeToDark: 'Switch to dark theme',
    menuOpen: 'Open navigation menu',
    menuClose: 'Close navigation menu',
  },
  hero: {
    status: 'Available for remote & on-site roles in Germany',
    eyebrow: 'Full-Stack Software Developer · Java, .NET & AI',
    headlinePrefix: 'Alex',
    headlineAccent: 'Kremer',
    lead: 'Full-stack engineer with 5+ years of experience modernizing enterprise .NET and Java systems, building applied AI pipelines and MCP integrations, and shipping open-source developer tools from Poland for teams across Germany and Europe.',
    primaryCta: 'Get in touch',
    copyEmail: 'Copy email',
    copiedEmail: 'Copied',
    secondaryCta: 'Explore projects',
    snapshotTitle: 'Engineer Profile',
    snapshotItems: [
      { label: 'Core Stack', value: 'C# / .NET 10 · Java 21 · TypeScript' },
      { label: 'Frontend', value: 'React 19 · Angular · Material UI · PWA' },
      { label: 'Experience', value: '5+ years commercial & open source' },
      { label: 'Location', value: 'Bielsko-Biała, PL → Germany (Remote / On-site)' },
      { label: 'Languages', value: 'Polish (Native) · English (C1) · German (A1)' },
      { label: 'Latest Build', value: 'HireMe! — Self-hosted AI Platform', href: '#flagship-hireme' },
    ],
  },
  about: {
    eyebrow: 'Engineering Focus',
    title: 'Built for complex backends, clean interfaces, and practical tooling.',
    intro:
      'Across commercial enterprise software and independent open-source work, I focus on turning legacy bottlenecks and complex workflows into maintainable, fast software.',
    pillars: [
      {
        index: '01',
        title: 'Enterprise Modernization',
        description:
          'Upgrading multi-year production systems without losing stability—from migrating .NET 3 to .NET 8 and rebuilding rule-based authorization engines to emergency Java-to-.NET security migrations and industrial zenon COPA-DATA plugins.',
        tags: ['.NET 3 → 8/10', 'Rule-Based Auth', 'SSR & i18n', 'zenon COPA-DATA'],
      },
      {
        index: '02',
        title: 'Full-Stack Products & PWAs',
        description:
          'Delivering complete web and mobile applications end to end: ASP.NET Core & Spring Boot APIs, PostgreSQL & SQL Server data layers, Hangfire background workers, React 19 / Angular frontends, and installable offline-capable PWAs.',
        tags: ['ASP.NET Core', 'Spring Boot', 'React 19', 'Angular', 'PostgreSQL'],
      },
      {
        index: '03',
        title: 'Applied AI & Agentic Systems',
        description:
          'Integrating LLMs where they deliver measurable utility: custom Model Context Protocol (MCP) servers, two-tier Heavy/Workhorse generation pipelines, multi-turn tool-calling agents, and Gemini / OpenAI / Anthropic workflows.',
        tags: ['MCP Servers', 'Agentic Tools', 'Gemini & OpenAI', 'Playwright PDF'],
      },
      {
        index: '04',
        title: 'Compilers, Interop & Security',
        description:
          'Going below the framework layer when problems demand it—publishing Roslyn C# source generators on NuGet, writing ANTLR4 parsers and 3D/VR/AR visualizers, embedding Linux VMs in Godot, and running Burp Suite DevSecOps audits.',
        tags: ['Roslyn Codegen', 'ANTLR4', 'Burp Suite', 'Argon2 & RSA JWT'],
      },
    ],
  },
  experience: {
    eyebrow: 'Career Timeline',
    title: 'Commercial Experience',
    intro:
      'Over five years spanning enterprise modernization, AI product engineering, e-commerce security remediation, radiophone server software, and high-traffic Java networks.',
    filterAll: 'All roles',
    filterCommercial: 'Commercial',
    filterInternships: 'Internships',
    entries: [
      {
        id: 'centrum-inzynieryjne',
        role: 'Junior Full Stack Developer',
        company: 'Centrum Inżynieryjne',
        period: '09/2023 – 08/2026',
        duration: '3 years',
        location: 'Bielsko-Biała, Poland',
        type: 'commercial',
        typeLabel: 'Full-Time',
        summary:
          'Core full-stack developer across enterprise web platforms, AI integrations, compiler-based developer tooling, DevSecOps hardening, and technical internship mentorship.',
        highlights: [
          {
            label: 'AI & Core Products',
            text: 'Engineered ImageViewer integrating Nano Banana via Gemini Enterprise and AI Studio; deployed custom Model Context Protocol (MCP) servers linking LLMs with external data; integrated ChatGPT into the Gantt app; bootstrapped the Strażnik Mocy admin panel with React and Material UI.',
          },
          {
            label: 'System Modernization (Gantt.pl)',
            text: 'Migrated the enterprise backend from legacy .NET 3 to .NET 8; architected and rebuilt authorization as a flexible rule-based engine; built an automated Java/LibreTranslate i18n pipeline for 2,000+ strings; implemented Server-Side Rendering (SSR).',
          },
          {
            label: 'Industrial Integration',
            text: 'Built a custom plugin for zenon COPA-DATA, extending enterprise system interoperability.',
          },
          {
            label: 'Developer Tooling & Security',
            text: 'Built ANTLR4 tools to parse Angular 7; created a Spatial Visualizer mapping Angular component architectures in 2D, 3D, VR, and AR; conducted Burp Suite security scans and provisioned DevSecOps servers.',
          },
          {
            label: 'Technical Mentorship',
            text: 'Led technical internships mentoring students through Minecraft plugins, Bun.js backends, full-stack web apps, and game development.',
          },
        ],
        stack: [
          'C#',
          '.NET 8',
          'ASP.NET Core',
          'EF Core',
          'Java',
          'IKVM',
          'Angular',
          'React',
          'MUI',
          'TypeScript',
          'PostgreSQL',
          'Redis',
          'ANTLR4',
          'MCP',
          'Burp Suite',
        ],
      },
      {
        id: 'i3p',
        role: 'C# Developer',
        company: 'i3P sp. z o.o.',
        period: '10/2022 – 12/2022',
        duration: '3 months',
        location: 'Bielsko-Biała, Poland',
        type: 'commercial',
        typeLabel: 'Contract',
        summary:
          'Backend feature engineering and legacy modernization for radio communication server software.',
        highlights: [
          {
            text: 'Modernized legacy codebase and implemented new features for Pablo Server software.',
          },
          {
            text: 'Extended functionality of Hytera HP7xx and HP6xx digital radiophones.',
          },
          {
            text: 'Assisted deployment workflows and ongoing development using .NET 7 and SQLite.',
          },
        ],
        stack: ['C#', '.NET 7', 'SQLite', 'Hytera Radio Systems'],
      },
      {
        id: 'zybel',
        role: 'Java / C# Developer',
        company: 'Zybel sp. z o.o.',
        period: '10/2021 – 12/2021',
        duration: '3 months',
        location: 'Poland',
        type: 'commercial',
        typeLabel: 'Contract',
        summary:
          'Built an e-commerce platform for the X-Nation.org network and executed a rapid cross-stack migration in response to Log4Shell.',
        highlights: [
          {
            text: 'Developed an e-commerce platform for X-Nation.org enabling sales of both physical merchandise and digital goods.',
          },
          {
            text: 'Initiated the architecture in Java 16 and Spring Boot, then migrated the entire platform to .NET 6, ASP.NET Core, and Microsoft SQL Server to remediate the critical Log4j zero-day vulnerability.',
          },
        ],
        stack: ['Java 16', 'Spring Boot', 'C#', '.NET 6', 'ASP.NET Core', 'SQL Server'],
      },
      {
        id: 'selleo',
        role: 'Software Engineering Intern',
        company: 'Selleo Web & Mobile',
        period: '10/2021',
        duration: '1 month',
        location: 'Bielsko-Biała, Poland',
        type: 'internship',
        typeLabel: 'Internship',
        summary:
          'Hands-on software-house internship observing commercial delivery workflows, agile engineering practices, and production web technologies.',
        highlights: [
          {
            text: 'Gained practical insight into software-house engineering processes, code quality standards, and commercial team workflows.',
          },
        ],
        stack: ['Web Engineering', 'Software House Practices', 'Git'],
      },
      {
        id: 'rekord',
        role: 'Full-Stack Developer Intern',
        company: 'Rekord Systemy Informatyczne',
        period: '06/2021',
        duration: '1 month',
        location: 'Bielsko-Biała, Poland',
        type: 'internship',
        typeLabel: 'Internship',
        summary:
          'Built a cross-platform Personal Calendar with Notifications spanning .NET web APIs, Angular, and a JavaFX desktop client.',
        highlights: [
          {
            text: 'Engineered a full-stack cross-platform calendar system combining .NET 5, ASP.NET Core, Microsoft SQL Server, Angular, and a Java 15 + JavaFX client.',
          },
        ],
        stack: ['.NET 5', 'ASP.NET Core', 'Angular', 'Java 15', 'JavaFX', 'SQL Server'],
      },
      {
        id: 'it-chebetex',
        role: 'Java Developer',
        company: 'IT-CHEBETEX · Patryk Chebes',
        period: '06/2020 – 02/2021',
        duration: '9 months',
        location: 'Poland',
        type: 'commercial',
        typeLabel: 'Commercial',
        summary:
          'Custom plugin engineering, server hardening, and artifact infrastructure for the MinecraftPolska.Net network.',
        highlights: [
          {
            text: 'Developed and maintained custom Java plugins and enhancements for the MinecraftPolska.Net server network.',
          },
          {
            text: 'Implemented network security measures, handled Linux server administration, and maintained the Reposilite Maven repository.',
          },
          {
            text: 'Worked across Java 8, 11, and 15 integrating Redis, MySQL, and SQLite persistence layers.',
          },
        ],
        stack: ['Java 8 / 11 / 15', 'Redis', 'MySQL', 'SQLite', 'Reposilite', 'Linux'],
      },
    ],
  },
  projects: {
    eyebrow: 'Open Source & GitHub Analysis',
    title: 'Selected Engineering Work',
    intro:
      'Public repositories across HireMeOrganisation and SneakyAnimeow showcasing production full-stack architecture, published NuGet libraries, compiler tooling, and low-level systems experiments.',
    flagship: {
      badge: 'Flagship Open Source · AGPL-3.0 · 2026',
      title: 'HireMe!',
      subtitle: 'Self-Hosted AI Job Application & Tailored CV Automation Platform',
      description:
        'A complete multi-repository product under HireMeOrganisation built to level the playing field against automated ATS screening. Combines a .NET 10 API, two-tier AI CV generation with headless Chromium PDF rendering, IMAP recruiter mailbox routing, a React 19 web dashboard, an installable iOS/Android PWA, and automated multi-arch Docker releases.',
      metrics: [
        { value: '5 Repos', label: 'Backend, Web, Mobile PWA, Releases & Site' },
        { value: '.NET 10 + React 19', label: 'End-to-end typed OpenAPI architecture' },
        { value: 'EN · DE · PL', label: 'Compile-time checked i18n across apps' },
        { value: 'amd64 & arm64', label: 'Single-origin Kestrel Docker images' },
      ],
      tabs: [
        {
          id: 'ai-pipeline',
          label: 'AI & CV Pipeline',
          headline: 'Two-Tier Blueprint → Builder Generation & Agentic Tooling',
          points: [
            'Two-tier AI CV pipeline: a Heavy "Architect" model synthesizes a tailored JSON blueprint from the master profile and target job posting, while a fast Workhorse "Builder" compiles self-contained A4 HTML+CSS rendered to PDF via Microsoft.Playwright.',
            'Pluggable AI providers: OpenAI-compatible APIs (OpenAI, OpenRouter, Ollama, LiteLLM), OpenCode Go (OpenAI & Anthropic wire formats) with a 10-tool multi-turn agentic loop, and local Antigravity agy CLI integration.',
            'Multimodal job listing ingestion from URLs (HTML + JSON-LD + SSRF-protected Playwright SPA fallback), clipboard screenshots, and PDF/TXT/ZIP documents via PdfPig, plus an interactive Direct AI Profile Chat editor with undo.',
          ],
          stack: ['Playwright Chromium', 'OpenCode Go Tools', 'PdfPig', 'Hangfire', 'A4 PDF Export'],
        },
        {
          id: 'backend',
          label: 'Backend (.NET 10)',
          headline: 'Production-Hardened API, MailKit IMAP & Zero-Boilerplate DI',
          points: [
            'Built on .NET 10, ASP.NET Core, PostgreSQL, EF Core 10 auto-migrations, and Hangfire background jobs for async CV rendering and recurring inbox sync.',
            'Space Mailboxes: each candidate Space receives a dedicated +alias forwarding address polled via MailKit IMAP, deduplicated by Message-Id, and auto-linked to tracked job applications.',
            'Security-first design: Argon2 password hashing, RSA-signed JWT tokens (BouncyCastle), AES-256-GCM secret helpers, optional Cloudflare Turnstile, role-based Owner/Mod/Op access control, and dogfooding DIAutowire in production.',
          ],
          stack: ['.NET 10', 'PostgreSQL', 'EF Core 10', 'MailKit', 'Argon2', 'RSA JWT', 'DIAutowire'],
        },
        {
          id: 'clients',
          label: 'Web & Mobile PWA',
          headline: 'React 19 Web Dashboard + Dedicated Installable Mobile App',
          points: [
            'Web SPA built with React 19, TypeScript, Vite 8, Material UI v9, Zustand, and an auto-generated typed Axios client via @hey-api/openapi-ts.',
            'HireMe! Mobile: dedicated iOS and Android Progressive Web App (vite-plugin-pwa) with multi-instance server switching, offline app shell, Quick Capture (camera/screenshot/PDF), and Android Web Share Target directly from LinkedIn & Indeed.',
            'Runtime configuration served via dynamic GET /config.js so a single container image deploys anywhere without rebuilding.',
          ],
          stack: ['React 19', 'TypeScript', 'Vite 8', 'Material UI v9', 'Zustand', 'OpenAPI-TS', 'PWA'],
        },
        {
          id: 'devops',
          label: 'Releases & DevOps',
          headline: 'Automated Multi-Arch GHCR Docker Builds & Single-Origin Hosting',
          points: [
            'Dedicated release repository orchestrates cross-repo builds, combined semantic versioning, and multi-arch linux/amd64 + linux/arm64 Docker images published to GHCR.',
            'Kestrel serves the built SPA, Web API, dynamic /config.js, and /healthz probes from a single container (no separate nginx required), paired with Docker Compose PostgreSQL and optional Caddy TLS profiles.',
          ],
          stack: ['GitHub Actions', 'Docker Multi-Arch', 'GHCR', 'Kestrel', 'Caddy TLS', 'PostgreSQL 17'],
        },
      ],
      links: [
        { label: 'Live Website', href: 'https://hiremeorganisation.github.io/', primary: true },
        { label: 'HireMeOrganisation on GitHub', href: 'https://github.com/HireMeOrganisation' },
      ],
      repoLinks: [
        {
          name: 'HireMe-Backend',
          role: '.NET 10 API & AI workers',
          href: 'https://github.com/HireMeOrganisation/HireMe-Backend',
        },
        {
          name: 'HireMe-Frontend',
          role: 'React 19 web SPA',
          href: 'https://github.com/HireMeOrganisation/HireMe-Frontend',
        },
        {
          name: 'HireMe-Mobile',
          role: 'iOS & Android PWA',
          href: 'https://github.com/HireMeOrganisation/HireMe-Mobile',
        },
        {
          name: 'HireMe',
          role: 'Multi-arch Docker releases',
          href: 'https://github.com/HireMeOrganisation/HireMe',
        },
      ],
    },
    selectedTitle: 'Notable Open-Source Repositories',
    cards: [
      {
        id: 'diautowire',
        name: 'DIAutowire',
        eyebrow: 'Published NuGet Package · v1.1.0 · 1,199+ Downloads',
        year: '2026',
        summary:
          'A C# Roslyn source-generator library that eliminates .NET dependency injection boilerplate at compile time with zero reflection overhead.',
        highlights: [
          'Automatically generates IClassName interfaces (preserving XML doc comments, generics, and using scopes) and DI registrations from [Autowire], [Service], [Repository], and custom [DeclareDIComponentType] attributes.',
          'Supports keyed services, scoped/singleton/transient lifetimes, ServiceResolver<T>, and priority-ordered [Autorun] startup hooks—battle-tested inside HireMe-Backend.',
        ],
        stack: ['C#', 'Roslyn Source Generators', '.NET', 'NuGet', 'Compile-Time Codegen'],
        links: [
          { label: 'GitHub', href: 'https://github.com/SneakyAnimeow/DIAutowire' },
          { label: 'NuGet', href: 'https://www.nuget.org/packages/DIAutowire' },
        ],
      },
      {
        id: 'linux-godot',
        name: 'Linux Inside Godot',
        eyebrow: 'Systems & Runtime Interop Experiment',
        year: '2026',
        summary:
          'Boots a real, interactive Alpine Linux x86 virtual machine directly inside a 3D Godot 4 game engine using embedded Node.js and WebAssembly virtualization.',
        highlights: [
          'Embeds libnode via Microsoft.JavaScript.NodeApi inside a background C# thread to run the v86 x86 emulator with an Alpine Linux ISO.',
          'Includes a custom VT100/ANSI terminal emulator written from scratch in C# with full keyboard interop (including Vim ESC & Ctrl shortcuts), rendered onto 3D in-game monitors with automated MSBuild + Bun bundling.',
        ],
        stack: ['C#', 'Godot 4 (.NET 8)', 'NodeApi / libnode', 'v86 WASM', 'TypeScript', 'VT100'],
        links: [
          { label: 'GitHub', href: 'https://github.com/SneakyAnimeow/linux-inside-godot-template' },
        ],
      },
      {
        id: 'caine-mod',
        name: 'CAINE — Autonomous Fabric Mod',
        eyebrow: 'Java 21 · Embodied LLM Agent',
        year: '2026',
        summary:
          'An autonomous Minecraft 1.21.1 Fabric entity powered by a pre-warmed Gemini CLI pool that perceives 3D terrain, reasons in loops, learns skills, and builds structures.',
        highlights: [
          'Maintains pre-warmed Gemini CLI processes to eliminate cold-start latency, driving a recursive Observe-Think-Act loop mapped onto 30+ typed Java Action records.',
          'Features persistent SQLite long-term memory, a procedural skill-learning engine, 8-block spatial terrain vision scanning, and Baritone + Litematica integrations.',
        ],
        stack: ['Java 21', 'Fabric API', 'Gemini CLI', 'SQLite', 'Baritone', 'Gradle'],
        links: [
          { label: 'GitHub', href: 'https://github.com/SneakyAnimeow/caine-fabric-mod' },
        ],
      },
      {
        id: 'antlr-tests',
        name: 'ANTLR4 Language & Parser Lab',
        eyebrow: 'C# · Compiler Frontends & Grammars',
        year: '2023',
        summary:
          'Grammar engineering and parser experiments in ANTLR4 and C# covering TinyC dialects and original experimental languages (NekoScript, OwOLang).',
        highlights: [
          'Explores custom lexing, AST traversal, and language semantics in C#—directly complementing my commercial ANTLR4 work parsing Angular 7 codebases for 2D/3D/VR/AR visualization.',
        ],
        stack: ['C#', 'ANTLR4', 'Grammars', 'AST Tooling'],
        links: [
          { label: 'GitHub', href: 'https://github.com/SneakyAnimeow/AntlrTests' },
        ],
      },
    ],
    moreTitle: 'Additional Projects Worth Noting',
    moreRepos: [
      {
        name: 'Noted & jnoted',
        summary:
          'Dual-ecosystem implementation of the same full-stack note app: built in .NET 7 + Angular + MS SQL Server and ported 1:1 to Java 17 + Spring Boot.',
        stack: ['.NET 7', 'Java 17', 'Spring Boot', 'Angular'],
        links: [
          { label: 'Noted (.NET)', href: 'https://github.com/SneakyAnimeow/Noted' },
          { label: 'jnoted (Java)', href: 'https://github.com/SneakyAnimeow/jnoted' },
        ],
      },
      {
        name: 'OverwatchPiano',
        summary:
          'Full-stack Overwatch Workshop MIDI converter backed by its own song database built with React, .NET Core, and Microsoft SQL Server.',
        stack: ['React', '.NET Core', 'SQL Server', 'MIDI'],
        links: [{ label: 'GitHub', href: 'https://github.com/SneakyAnimeow/OverwatchPiano' }],
      },
      {
        name: 'Airedale CMS',
        summary:
          'Headless CMS backend prototype combining ASP.NET Core 6, HotChocolate GraphQL, Argon2 authentication, EF Core SQLite, and React/TypeScript.',
        stack: ['.NET 6', 'GraphQL', 'Argon2', 'React / TS'],
        links: [{ label: 'GitHub', href: 'https://github.com/SneakyAnimeow/Airedale' }],
      },
    ],
    viewAllGitHub: 'Browse all 31 repositories on GitHub',
  },
  skills: {
    eyebrow: 'Technical Capabilities',
    title: 'Stack & Tooling',
    intro:
      'Polyglot across the .NET and JVM worlds, paired with modern TypeScript frontends, SQL/NoSQL data stores, and pragmatic security & operations habits.',
    categories: [
      {
        title: 'Languages & Runtimes',
        subtitle: 'Primary production languages and scripting',
        items: ['C#', 'Java (8–21)', 'TypeScript', 'JavaScript', 'SQL', 'Python', 'Lua', 'HTML5', 'CSS3'],
      },
      {
        title: 'Backend & Frontend Frameworks',
        subtitle: 'Web APIs, SPAs, SSR, and mobile PWAs',
        items: [
          '.NET (5–10)',
          'ASP.NET Core',
          'Entity Framework Core',
          'Spring Boot',
          'React 19',
          'Angular',
          'Material UI',
          'Vite',
          'PWA',
          'SSR',
          'Bootstrap',
          'GraphQL (HotChocolate)',
        ],
      },
      {
        title: 'Data, AI & Compiler Tooling',
        subtitle: 'Persistence, LLM pipelines, and code analysis',
        items: [
          'PostgreSQL',
          'Microsoft SQL Server',
          'MySQL',
          'SQLite',
          'Redis',
          'MCP Servers',
          'Gemini / OpenAI / Anthropic',
          'ANTLR4',
          'Roslyn Source Generators',
          'Playwright',
          'Hangfire',
          'OpenAPI-TS',
          'IKVM',
        ],
      },
      {
        title: 'Security, Ops & Environment',
        subtitle: 'Hardening, CI/CD, and daily drivers',
        items: [
          'Burp Suite',
          'Argon2 & RSA JWT',
          'DevSecOps',
          'Docker (Multi-Arch)',
          'Git / GitHub Actions / Bitbucket',
          'Maven & Gradle',
          'Linux (Arch, Ubuntu, Debian)',
          'Windows & macOS',
          'JetBrains (Rider, IntelliJ, WebStorm)',
          'VS Code & Zed',
        ],
      },
    ],
  },
  education: {
    eyebrow: 'Qualifications & Languages',
    title: 'Education & Spoken Languages',
    vocational: {
      title: 'Vocational Diploma — Information Technology Technician (351203)',
      institution: 'Prywatne Technikum Informatyczne',
      period: '09/2019 – 04/2023',
      eqf: 'EQF Level 5',
      location: 'Bielsko-Biała, Poland',
      details: [
        {
          title: 'Systems & Hardware',
          text: 'Windows & Linux administration, cybersecurity, diagnostics, data recovery, and hardware repair.',
        },
        {
          title: 'Networks & Servers',
          text: 'LAN architecture, cabling, testing, routing hardware, and server OS administration.',
        },
        {
          title: 'Web & Databases',
          text: 'Structured SQL database design & administration, HTML/CSS, CMS, and web app deployment.',
        },
        {
          title: 'Professional Practice',
          text: 'Small-team organization, ethical communication, and engineering project workflows.',
        },
      ],
    },
    matura: {
      title: 'Matura Certificate',
      institution: 'OKE Jaworzno / Prywatne Technikum Informatyczne',
      period: '09/2019 – 07/2023',
      eqf: 'EQF Level 4',
      note: 'Standout English examination results demonstrating professional C1 fluency.',
      results: [
        { subject: 'English', part: 'Oral', score: '100%' },
        { subject: 'English', part: 'Written — Extended', score: '96%' },
        { subject: 'English', part: 'Written — Basic', score: '96%' },
        { subject: 'Polish', part: 'Oral', score: '85%' },
      ],
    },
    languagesTitle: 'Spoken Languages',
    languagesSubtitle: 'Working fluently in English and Polish, actively learning German.',
    spokenLanguages: [
      { name: 'Polish', level: 'Native', note: 'Mother tongue', fillPercent: 100 },
      { name: 'English', level: 'C1 — Fluent', note: 'Full professional proficiency across all skills', fillPercent: 92 },
      { name: 'German', level: 'A1 — Learning', note: 'Actively studying for work & life in Germany', fillPercent: 25 },
    ],
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Let’s build something solid.',
    body: 'I’m currently open to Full-Stack, Backend (.NET / Java), and AI Engineering roles—remote across Europe or on-site/hybrid in Germany. If you’re hiring or want to discuss a technical project, send an email directly.',
    emailLabel: 'Direct Email',
    sendEmail: 'Send email',
    copyEmail: 'Copy address',
    copiedEmail: 'Copied to clipboard',
    profilesLabel: 'Profiles & Code',
    availabilityNote: 'Based in Bielsko-Biała, Poland (CET/CEST) · EU citizen · No visa sponsorship required in Germany.',
  },
  footer: {
    copyright: '© 2026 Alex Kremer',
    privacyNote: 'Self-hosted typography · Zero tracking or third-party cookies',
    backToTop: 'Back to top',
  },
};
