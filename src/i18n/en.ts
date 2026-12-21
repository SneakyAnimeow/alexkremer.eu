import type { SiteContent } from './types';

export const en: SiteContent = {
  locale: 'en',
  htmlLang: 'en',
  path: '/',
  name: 'Alex Kremer',
  email: 'contact@alexkremer.eu',
  meta: {
    title: 'Alex Kremer — Full-stack software developer (.NET, Java & AI)',
    description:
      'Alex Kremer — full-stack software developer specializing in .NET, Java, TypeScript, legacy system modernization, and applied AI tooling. Available for remote and on-site roles in Germany.',
    ogTitle: 'Alex Kremer — Full-stack software developer',
    ogDescription:
      'Five years modernizing .NET and Java backends, building applied AI pipelines, and shipping open-source developer tools.',
  },
  nav: {
    skipToContent: 'Skip to main content',
    work: 'Work',
    experience: 'Experience',
    stack: 'Stack',
    education: 'Education',
    contact: 'Contact',
    languageLabel: 'Language',
    themeToLight: 'Switch to light theme',
    themeToDark: 'Switch to dark theme',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
  },
  hero: {
    kicker: 'Full-stack software developer · .NET, Java & AI',
    lead: 'I build and modernize .NET and Java backends, TypeScript web apps, and practical AI tooling. Over the past five years I have upgraded legacy enterprise platforms, deployed MCP and LLM workflows, and maintained open-source libraries. Based in Bielsko-Biała, Poland — available for remote and on-site roles in Germany.',
    emailCta: 'Email me',
    copyEmail: 'Copy address',
    copiedEmail: 'Copied',
    facts: [
      { label: 'Core stack', value: 'C# / .NET 10, Java 21, TypeScript, React, Angular' },
      { label: 'Location', value: 'Bielsko-Biała, Poland (CET / CEST)' },
      { label: 'Availability', value: 'Remote across Europe or on-site in Germany' },
      { label: 'Languages', value: 'Polish (native), English (C1), German (A1)' },
    ],
  },
  work: {
    index: '01',
    title: 'Selected work',
    note: 'Open-source systems, published libraries, and tooling built across HireMeOrganisation and SneakyAnimeow.',
    caseStudy: {
      meta: '2026 · Creator & maintainer · AGPL-3.0 · 5 repositories',
      title: 'HireMe',
      subtitle: 'Self-hosted AI job application tracker and tailored CV generator.',
      summary:
        'Employers filter candidates with automated ATS pipelines. I designed and built HireMe end to end across five repositories — combining a .NET 10 API, a two-tier LLM CV renderer with headless Chromium PDF export, IMAP recruiter mailboxes, a React 19 web client, an installable iOS/Android PWA, and automated multi-arch Docker releases.',
      facts: [
        { value: '5 repos', label: 'Backend, web SPA, mobile PWA, releases, site' },
        { value: '.NET 10 + React 19', label: 'Typed OpenAPI-TS client & EF Core 10' },
        { value: 'EN · DE · PL', label: 'Compile-time checked i18n across apps' },
        { value: 'amd64 / arm64', label: 'Single-container Kestrel Docker image' },
      ],
      tabsLabel: 'HireMe architecture',
      tabs: [
        {
          id: 'ai-pipeline',
          label: 'AI pipeline',
          headline: 'Two-tier Architect → Builder CV generation and multi-turn tool calling',
          points: [
            'A Heavy “Architect” model turns a candidate’s master profile and target job posting into a structured JSON blueprint; a fast Workhorse “Builder” renders self-contained A4 HTML and CSS exported to PDF via Microsoft.Playwright.',
            'Supports OpenAI-compatible APIs (OpenAI, OpenRouter, Ollama, LiteLLM), OpenCode Go (OpenAI and Anthropic wire formats) with 10 space-scoped virtual tools, and local Antigravity agy CLI execution.',
            'Extracts job listings from URLs (HTML, JSON-LD, and SSRF-protected Playwright SPA fallback), pasted screenshots, and PDF/TXT/ZIP files via PdfPig, alongside an interactive AI profile chat with undo.',
          ],
          stack: 'Playwright Chromium · OpenCode Go tools · PdfPig · Hangfire · A4 PDF',
        },
        {
          id: 'backend',
          label: 'Backend',
          headline: '.NET 10 Web API, MailKit IMAP mailboxes, and compile-time DI',
          points: [
            'Built with .NET 10, ASP.NET Core, PostgreSQL, EF Core 10 automatic startup migrations, and Hangfire background workers for CV generation and inbox polling.',
            'Each candidate Space gets a unique +alias forwarding address synced over IMAP via MailKit, deduplicated by Message-Id, and linked automatically to tracked applications.',
            'Hardened with Argon2 password hashing, RSA-signed JWTs (BouncyCastle), AES-256-GCM secret helpers, optional Cloudflare Turnstile, Owner/Mod/Op RBAC, and DIAutowire in production.',
          ],
          stack: '.NET 10 · ASP.NET Core · PostgreSQL · EF Core 10 · MailKit · Argon2 · DIAutowire',
        },
        {
          id: 'clients',
          label: 'Web & PWA',
          headline: 'React 19 desktop app and dedicated installable mobile PWA',
          points: [
            'Web frontend built in React 19, TypeScript, Vite 8, Material UI v9, Zustand, and an auto-generated typed Axios client via @hey-api/openapi-ts.',
            'HireMe Mobile ships as an installable iOS and Android PWA (vite-plugin-pwa) with multi-instance server switching, offline app shell, Quick Capture, and Android Web Share Target from LinkedIn and Indeed.',
            'Reads runtime settings from a server-generated GET /config.js so one container image deploys to any host without rebuilding.',
          ],
          stack: 'React 19 · TypeScript · Vite 8 · Material UI v9 · Zustand · OpenAPI-TS · PWA',
        },
        {
          id: 'releases',
          label: 'Releases',
          headline: 'Multi-arch GHCR builds and single-origin Kestrel hosting',
          points: [
            'A dedicated release repository coordinates cross-repo builds, combined semantic versioning, and multi-arch linux/amd64 and linux/arm64 images published to GHCR.',
            'Kestrel serves the built SPA, API, /config.js, and /healthz probes from one container with Docker Compose PostgreSQL and optional Caddy TLS.',
          ],
          stack: 'GitHub Actions · Docker multi-arch · GHCR · Kestrel · Caddy · PostgreSQL 17',
        },
      ],
      primaryLinks: [
        { label: 'Live site', href: 'https://hiremeorganisation.github.io/' },
        { label: 'Organization', href: 'https://github.com/HireMeOrganisation' },
      ],
      reposLabel: 'Repositories',
      repoLinks: [
        { label: 'HireMe-Backend', href: 'https://github.com/HireMeOrganisation/HireMe-Backend' },
        { label: 'HireMe-Frontend', href: 'https://github.com/HireMeOrganisation/HireMe-Frontend' },
        { label: 'HireMe-Mobile', href: 'https://github.com/HireMeOrganisation/HireMe-Mobile' },
        { label: 'HireMe (Releases)', href: 'https://github.com/HireMeOrganisation/HireMe' },
      ],
    },
    projects: [
      {
        id: 'diautowire',
        meta: '2026 · Author · C#, Roslyn Source Generators, NuGet v1.1.0',
        title: 'DIAutowire',
        summary:
          'Compile-time dependency injection source generator for .NET that removes manual service registration and runtime reflection.',
        outcome:
          'Published on NuGet (1,199+ downloads across 8 releases). Generates IClassName interfaces with XML doc inheritance, keyed registrations, and priority-ordered [Autorun] hooks; used in production by HireMe-Backend.',
        links: [
          { label: 'GitHub', href: 'https://github.com/SneakyAnimeow/DIAutowire' },
          { label: 'NuGet', href: 'https://www.nuget.org/packages/DIAutowire' },
        ],
      },
      {
        id: 'linux-godot',
        meta: '2026 · Author · C#, Godot 4 (.NET 8), NodeApi, v86 WASM, VT100',
        title: 'Linux Inside Godot',
        summary:
          'Proof-of-concept embedding a real Alpine Linux x86 virtual machine inside a 3D Godot 4 scene.',
        outcome:
          'Runs libnode via Microsoft.JavaScript.NodeApi on a background C# thread to boot v86, piped into a custom C# VT100/ANSI terminal emulator rendered onto 3D monitors with full keyboard interop and automated MSBuild + Bun bundling.',
        links: [{ label: 'GitHub', href: 'https://github.com/SneakyAnimeow/linux-inside-godot-template' }],
      },
      {
        id: 'caine-mod',
        meta: '2026 · Author · Java 21, Fabric API, Gemini CLI, SQLite',
        title: 'CAINE Fabric Mod',
        summary:
          'Autonomous Minecraft 1.21.1 entity driven by a pre-warmed Gemini CLI process pool with spatial perception and long-term memory.',
        outcome:
          'Eliminates cold-start latency via stdin-pooled CLI workers, executes a recursive Observe–Think–Act loop across 30+ typed Java Action records, persists facts and procedural skills in SQLite, and integrates Baritone and Litematica.',
        links: [{ label: 'GitHub', href: 'https://github.com/SneakyAnimeow/caine-fabric-mod' }],
      },
      {
        id: 'antlr-tests',
        meta: '2023 · Author · C#, ANTLR4, Grammars & ASTs',
        title: 'ANTLR4 language and parser lab',
        summary:
          'Custom lexer and parser grammars in ANTLR4 and C# covering TinyC dialects and experimental languages (NekoScript, OwOLang).',
        outcome:
          'Directly informed my commercial ANTLR4 parser tooling built for Angular 7 codebases and 2D/3D/VR/AR component visualization at Centrum Inżynieryjne.',
        links: [{ label: 'GitHub', href: 'https://github.com/SneakyAnimeow/AntlrTests' }],
      },
      {
        id: 'noted-jnoted',
        meta: '2023 · Author · .NET 7, Java 17, Spring Boot, Angular, SQL Server',
        title: 'Noted & jnoted',
        summary:
          'Full-stack note-taking web application built in .NET 7 + Angular + SQL Server and ported 1:1 to Java 17 + Spring Boot.',
        outcome:
          'Demonstrates architectural parity across both backend ecosystems alongside earlier full-stack builds such as OverwatchPiano (React, .NET Core, SQL Server) and Airedale CMS (.NET 6, HotChocolate GraphQL, Argon2).',
        links: [
          { label: 'Noted (.NET)', href: 'https://github.com/SneakyAnimeow/Noted' },
          { label: 'jnoted (Java)', href: 'https://github.com/SneakyAnimeow/jnoted' },
        ],
      },
    ],
    archiveNote:
      'Additional public repos include OverwatchPiano (React + .NET Core MIDI converter) and Airedale (ASP.NET Core + HotChocolate GraphQL CMS).',
    archiveLinkLabel: 'View all 31 repositories on GitHub',
  },
  experience: {
    index: '02',
    title: 'Experience',
    note: 'Five years of commercial software engineering plus two software-house internships.',
    filterAll: 'All (6)',
    filterCommercial: 'Commercial (4)',
    filterInternships: 'Internships (2)',
    entries: [
      {
        id: 'centrum-inzynieryjne',
        period: '09/2023–08/2026',
        duration: '3 years',
        location: 'Bielsko-Biała, Poland',
        type: 'commercial',
        role: 'Junior Full Stack Developer',
        company: 'Centrum Inżynieryjne',
        summary:
          'Worked across enterprise web modernization, AI product features, compiler-based developer tooling, DevSecOps hardening, and technical mentorship.',
        highlights: [
          {
            label: 'AI & product work',
            text: 'Built ImageViewer integrating Nano Banana via Gemini Enterprise and AI Studio; deployed custom Model Context Protocol (MCP) servers connecting LLMs with external data; added ChatGPT to the Gantt app; bootstrapped the Strażnik Mocy admin panel in React and Material UI.',
          },
          {
            label: 'System modernization (Gantt.pl)',
            text: 'Migrated the enterprise backend from .NET 3 to .NET 8; rebuilt authorization as a rule-based engine; created an automated Java / LibreTranslate i18n tool for 2,000+ strings; implemented Server-Side Rendering (SSR).',
          },
          {
            label: 'Industrial integration',
            text: 'Wrote a custom plugin for zenon COPA-DATA to extend system interoperability.',
          },
          {
            label: 'Tooling & security',
            text: 'Built ANTLR4 parsers for Angular 7 and a Spatial Visualizer mapping Angular components in 2D, 3D, VR, and AR; ran Burp Suite security scans and provisioned DevSecOps servers.',
          },
          {
            label: 'Mentorship',
            text: 'Led technical internships covering Minecraft plugins, Bun.js backends, web apps, and game development.',
          },
        ],
        stack: 'C# · .NET 8 · ASP.NET Core · EF Core · Java · IKVM · Angular · React · MUI · TypeScript · PostgreSQL · Redis · ANTLR4 · MCP · Burp Suite',
      },
      {
        id: 'i3p',
        period: '10/2022–12/2022',
        duration: '3 months',
        location: 'Bielsko-Biała, Poland',
        type: 'commercial',
        role: 'C# Developer',
        company: 'i3P sp. z o.o.',
        summary: 'Modernized legacy radio-server software and added hardware-facing capabilities.',
        highlights: [
          { text: 'Refactored legacy code and implemented new features for Pablo Server.' },
          { text: 'Extended functionality of Hytera HP7xx and HP6xx digital radiophones.' },
          { text: 'Supported deployment and ongoing maintenance with .NET 7 and SQLite.' },
        ],
        stack: 'C# · .NET 7 · SQLite · Hytera radiophones',
      },
      {
        id: 'zybel',
        period: '10/2021–12/2021',
        duration: '3 months',
        location: 'Poland',
        type: 'commercial',
        role: 'Java / C# Developer',
        company: 'Zybel sp. z o.o.',
        summary: 'Built e-commerce infrastructure for X-Nation.org and led an emergency Log4j migration.',
        highlights: [
          { text: 'Developed an e-commerce store for physical merchandise and digital content on the X-Nation.org network.' },
          { text: 'Started in Java 16 + Spring Boot, then migrated the entire codebase to .NET 6, ASP.NET Core, and SQL Server to eliminate exposure to the Log4j zero-day.' },
        ],
        stack: 'Java 16 · Spring Boot · C# · .NET 6 · ASP.NET Core · SQL Server',
      },
      {
        id: 'selleo',
        period: '10/2021',
        duration: '1 month',
        location: 'Bielsko-Biała, Poland',
        type: 'internship',
        role: 'Software Engineering Intern',
        company: 'Selleo Web & Mobile',
        summary: 'Software-house internship focused on commercial web workflows, team practices, and code quality standards.',
        highlights: [],
        stack: 'Web engineering · Software-house practices · Git',
      },
      {
        id: 'rekord',
        period: '06/2021',
        duration: '1 month',
        location: 'Bielsko-Biała, Poland',
        type: 'internship',
        role: 'Full-Stack Developer Intern',
        company: 'Rekord Systemy Informatyczne',
        summary:
          'Built a cross-platform Personal Calendar with Notifications pairing a .NET 5 / ASP.NET Core / SQL Server backend with Angular and a Java 15 + JavaFX desktop client.',
        highlights: [],
        stack: '.NET 5 · ASP.NET Core · Angular · Java 15 · JavaFX · SQL Server',
      },
      {
        id: 'it-chebetex',
        period: '06/2020–02/2021',
        duration: '9 months',
        location: 'Poland',
        type: 'commercial',
        role: 'Java Developer',
        company: 'IT-CHEBETEX · Patryk Chebes',
        summary: 'Custom server plugins, security hardening, and Maven infrastructure for MinecraftPolska.Net.',
        highlights: [
          { text: 'Built and maintained custom Java plugins and enhancements for the MinecraftPolska.Net network.' },
          { text: 'Implemented network security measures, administered Linux servers, and maintained the Reposilite Maven repository.' },
          { text: 'Worked across Java 8, 11, and 15 with Redis, MySQL, and SQLite.' },
        ],
        stack: 'Java 8 / 11 / 15 · Redis · MySQL · SQLite · Reposilite · Linux',
      },
    ],
  },
  stack: {
    index: '03',
    title: 'Technical stack',
    note: 'Tools and technologies I use across backend, frontend, data, AI, and security work.',
    rows: [
      {
        category: 'Languages',
        items: 'C#, Java (8–21), TypeScript, JavaScript, SQL, Python, Lua, HTML5, CSS3',
      },
      {
        category: 'Frameworks',
        items: '.NET (5–10), ASP.NET Core, Entity Framework Core, Spring Boot, React 19, Angular, Material UI, Vite, PWA, SSR, Bootstrap, GraphQL (HotChocolate)',
      },
      {
        category: 'Data & AI',
        items: 'PostgreSQL, Microsoft SQL Server, MySQL, SQLite, Redis, Model Context Protocol (MCP), Gemini / OpenAI / Anthropic APIs, Playwright, Hangfire, OpenAPI-TS',
      },
      {
        category: 'Tooling & security',
        items: 'Roslyn Source Generators, ANTLR4, IKVM, Burp Suite, Argon2, RSA JWT, DevSecOps, Docker (multi-arch), Git, GitHub Actions, Bitbucket, Maven, Gradle',
      },
      {
        category: 'Environment',
        items: 'Linux (Arch, Ubuntu, Debian), Windows, macOS, JetBrains Rider, IntelliJ IDEA, WebStorm, Visual Studio, VS Code, Zed',
      },
    ],
  },
  education: {
    index: '04',
    title: 'Education & languages',
    note: 'Formal IT qualification and spoken language proficiency.',
    vocational: {
      meta: '09/2019–04/2023 · EQF Level 5 · Bielsko-Biała, Poland',
      title: 'Vocational Diploma — Information Technology Technician (351203)',
      school: 'Prywatne Technikum Informatyczne',
      summary:
        'Covered Windows and Linux administration, cybersecurity, diagnostics, LAN architecture and server OS operations, structured SQL database design and web application publishing, and small-team project organization.',
    },
    matura: {
      meta: '09/2019–07/2023 · EQF Level 4',
      title: 'Matura Certificate',
      school: 'Okręgowa Komisja Egzaminacyjna w Jaworznie / Prywatne Technikum Informatyczne',
      note: 'Selected examination results:',
      results: [
        { subject: 'English', part: 'Oral', score: '100%' },
        { subject: 'English', part: 'Written, extended', score: '96%' },
        { subject: 'English', part: 'Written, basic', score: '96%' },
        { subject: 'Polish', part: 'Oral', score: '85%' },
      ],
    },
    languagesTitle: 'Spoken languages',
    languages: [
      { name: 'Polish', level: 'Native', note: 'Mother tongue' },
      { name: 'English', level: 'C1', note: 'Fluent across speaking, reading, listening, and technical writing' },
      { name: 'German', level: 'A1', note: 'Actively studying for work and life in Germany' },
    ],
  },
  contact: {
    index: '05',
    title: 'Contact',
    note: 'Direct email is the fastest way to reach me.',
    body: 'I am available for full-stack, backend (.NET / Java), and AI engineering roles — remote across Europe or on-site and hybrid in Germany. If you are hiring or want to discuss a project, write directly.',
    copyEmail: 'Copy address',
    copiedEmail: 'Copied',
    availability: 'Bielsko-Biała, Poland (CET / CEST) · EU citizen · No visa sponsorship required in Germany.',
    elsewhere: [
      { label: 'GitHub', handle: 'github.com/SneakyAnimeow', href: 'https://github.com/SneakyAnimeow' },
      { label: 'HireMeOrganisation', handle: 'github.com/HireMeOrganisation', href: 'https://github.com/HireMeOrganisation' },
      { label: 'HireMe project site', handle: 'hiremeorganisation.github.io', href: 'https://hiremeorganisation.github.io/' },
      { label: 'LinkedIn', handle: 'linkedin.com/in/alex-kremer-dev', href: 'https://www.linkedin.com/in/alex-kremer-dev/' },
    ],
  },
  footer: {
    copyright: '© 2026 Alex Kremer',
    location: 'Bielsko-Biała, PL',
    updated: 'Updated Dec 2026',
    colophon: 'Set in IBM Plex Sans & IBM Plex Mono · Built with TypeScript & Vite',
    backToTop: 'Top ↑',
  },
};
