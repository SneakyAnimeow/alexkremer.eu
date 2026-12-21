import type { SiteContent } from './types';

export const de: SiteContent = {
  locale: 'de',
  htmlLang: 'de',
  path: '/de/',
  name: 'Alex Kremer',
  monogram: 'AK',
  email: 'kontakt@alexkremer.eu',
  meta: {
    title: 'Alex Kremer — Full-Stack Softwareentwickler (Java, .NET & KI)',
    description:
      'Portfolio von Alex Kremer — Full-Stack Softwareentwickler mit Fokus auf .NET, Java, TypeScript, Systemmodernisierung, KI-Pipelines und Entwickler-Tooling. Verfügbar für Remote- und Vor-Ort-Rollen in Deutschland.',
    ogTitle: 'Alex Kremer — Full-Stack Softwareentwickler',
    ogDescription:
      '5+ Jahre Erfahrung in .NET, Java, React/Angular, KI-Integrationen und Open-Source-Tooling. Offen für Remote- & Vor-Ort-Rollen in Deutschland.',
  },
  nav: {
    skipToContent: 'Zum Hauptinhalt springen',
    about: 'Fokus',
    experience: 'Erfahrung',
    projects: 'Projekte',
    skills: 'Stack',
    education: 'Ausbildung',
    contact: 'Kontakt',
    languageLabel: 'Sprache wählen',
    themeToLight: 'Zum hellen Design wechseln',
    themeToDark: 'Zum dunklen Design wechseln',
    menuOpen: 'Navigationsmenü öffnen',
    menuClose: 'Navigationsmenü schließen',
  },
  hero: {
    status: 'Verfügbar für Remote- & Vor-Ort-Rollen in Deutschland',
    eyebrow: 'Full-Stack Softwareentwickler · Java, .NET & KI',
    headlinePrefix: 'Alex',
    headlineAccent: 'Kremer',
    lead: 'Full-Stack-Entwickler mit über 5 Jahren Erfahrung in der Modernisierung von Enterprise-.NET- und Java-Systemen, produktiven KI-Pipelines, MCP-Integrationen und Open-Source-Entwicklerwerkzeugen – bereit für Teams in Deutschland und ganz Europa.',
    primaryCta: 'Kontakt aufnehmen',
    copyEmail: 'E-Mail kopieren',
    copiedEmail: 'Kopiert',
    secondaryCta: 'Projekte ansehen',
    snapshotTitle: 'Kurzprofil',
    snapshotItems: [
      { label: 'Kern-Stack', value: 'C# / .NET 10 · Java 21 · TypeScript' },
      { label: 'Frontend', value: 'React 19 · Angular · Material UI · PWA' },
      { label: 'Erfahrung', value: '5+ Jahre kommerziell & Open Source' },
      { label: 'Standort', value: 'Bielsko-Biała, PL → Deutschland (Remote / Vor Ort)' },
      { label: 'Sprachen', value: 'Polnisch (Muttersprache) · Englisch (C1) · Deutsch (A1)' },
      { label: 'Aktuelles Projekt', value: 'HireMe! — Self-Hosted KI-Plattform', href: '#flagship-hireme' },
    ],
  },
  about: {
    eyebrow: 'Schwerpunkte',
    title: 'Robuste Backends, klare Oberflächen und durchdachtes Tooling.',
    intro:
      'Sowohl in kommerzieller Enterprise-Software als auch in eigenen Open-Source-Projekten verwandle ich gewachsene Systeme und komplexe Abläufe in wartbare, schnelle Lösungen.',
    pillars: [
      {
        index: '01',
        title: 'Systemmodernisierung',
        description:
          'Weiterentwicklung produktiver Bestandssysteme ohne Stabilitätsverlust – von der Migration von .NET 3 auf .NET 8 und regelbasierter Autorisierung bis zu sicherheitskritischen Java-zu-.NET-Migrationen und zenon COPA-DATA Plugins.',
        tags: ['.NET 3 → 8/10', 'Regelbasierte Auth', 'SSR & i18n', 'zenon COPA-DATA'],
      },
      {
        index: '02',
        title: 'Full-Stack-Web & PWAs',
        description:
          'Durchgängige Entwicklung moderner Web- und Mobile-Anwendungen: ASP.NET Core & Spring Boot APIs, PostgreSQL & SQL Server, Hangfire-Background-Jobs, React 19 / Angular Frontends sowie installierbare Offline-PWAs.',
        tags: ['ASP.NET Core', 'Spring Boot', 'React 19', 'Angular', 'PostgreSQL'],
      },
      {
        index: '03',
        title: 'Angewandte KI & Agentensysteme',
        description:
          'Praxisnahe LLM-Integrationen mit echtem Nutzen: eigene Model-Context-Protocol-(MCP)-Server, zweistufige KI-Pipelines (Architekt → Builder), Multi-Turn-Tool-Calling und Gemini-/OpenAI-/Anthropic-Workflows.',
        tags: ['MCP-Server', 'Agentische Tools', 'Gemini & OpenAI', 'Playwright PDF'],
      },
      {
        index: '04',
        title: 'Compiler, Interop & Security',
        description:
          'Tiefes Systemverständnis unterhalb der Frameworks: eigene Roslyn-C#-Source-Generatoren auf NuGet, ANTLR4-Parser und 3D/VR/AR-Visualisierer, eingebettete Linux-VMs in Godot sowie DevSecOps-Audits mit Burp Suite.',
        tags: ['Roslyn Codegen', 'ANTLR4', 'Burp Suite', 'Argon2 & RSA JWT'],
      },
    ],
  },
  experience: {
    eyebrow: 'Werdegang',
    title: 'Berufserfahrung',
    intro:
      'Über fünf Jahre Praxis in Enterprise-Modernisierung, KI-Produktentwicklung, sicherheitskritischer E-Commerce-Migration, Funksystem-Software und Java-Netzwerken.',
    filterAll: 'Alle Stationen',
    filterCommercial: 'Berufserfahrung',
    filterInternships: 'Praktika',
    entries: [
      {
        id: 'centrum-inzynieryjne',
        role: 'Junior Full Stack Developer',
        company: 'Centrum Inżynieryjne',
        period: '09/2023 – 08/2026',
        duration: '3 Jahre',
        location: 'Bielsko-Biała, Polen',
        type: 'commercial',
        typeLabel: 'Festanstellung',
        summary:
          'Full-Stack-Entwicklung für Enterprise-Webplattformen, KI-Integrationen, compilerbasierte Entwicklerwerkzeuge, DevSecOps-Härtung und technische Betreuung von Praktikanten.',
        highlights: [
          {
            label: 'KI & Kernprojekte',
            text: 'Entwicklung von ImageViewer mit Nano-Banana-Integration über Gemini Enterprise und AI Studio; Betrieb eigener Model-Context-Protocol-(MCP)-Server zur Anbindung externer Daten an LLMs; ChatGPT-Integration in der Gantt-App; Aufbau des Admin-Panels Strażnik Mocy mit React und Material UI.',
          },
          {
            label: 'Systemmodernisierung (Gantt.pl)',
            text: 'Migration des Enterprise-Backends von Legacy-.NET 3 auf .NET 8; Neukonzeption der Autorisierung als flexible regelbasierte Engine; automatisiertes Java/LibreTranslate-Lokalisierungstool für 2.000+ Strings (i18n); Einführung von Server-Side Rendering (SSR).',
          },
          {
            label: 'Plattform-Integration',
            text: 'Entwicklung eines maßgeschneiderten Plugins für zenon COPA-DATA zur Erweiterung der System-Interoperabilität.',
          },
          {
            label: 'Entwickler-Tooling & Sicherheit',
            text: 'ANTLR4-Werkzeuge zum Parsen von Angular 7; Entwicklung eines Spatial Visualizers zur Darstellung von Angular-Komponenten in 2D, 3D, VR und AR; Sicherheitsscans mit Burp Suite und Provisionierung von DevSecOps-Servern.',
          },
          {
            label: 'Mentoring',
            text: 'Leitung technischer Praktika mit Mentoring in Minecraft-Plugins, Bun.js-Backends, Webanwendungen und Spieleentwicklung.',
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
        duration: '3 Monate',
        location: 'Bielsko-Biała, Polen',
        type: 'commercial',
        typeLabel: 'Projektarbeit',
        summary:
          'Modernisierung und Feature-Entwicklung für Funksystem-Serversoftware auf Basis von .NET 7.',
        highlights: [
          {
            text: 'Modernisierung einer bestehenden Codebasis und Umsetzung neuer Funktionen für die Pablo-Server-Software.',
          },
          {
            text: 'Funktionserweiterungen für digitale Funkgeräte der Reihen Hytera HP7xx und HP6xx.',
          },
          {
            text: 'Unterstützung bei Deployments und laufender Weiterentwicklung mit .NET 7 und SQLite.',
          },
        ],
        stack: ['C#', '.NET 7', 'SQLite', 'Hytera Funksysteme'],
      },
      {
        id: 'zybel',
        role: 'Java / C# Developer',
        company: 'Zybel sp. z o.o.',
        period: '10/2021 – 12/2021',
        duration: '3 Monate',
        location: 'Polen',
        type: 'commercial',
        typeLabel: 'Projektarbeit',
        summary:
          'Entwicklung einer E-Commerce-Plattform für X-Nation.org inklusive vollständiger Sicherheitsmigration infolge von Log4Shell.',
        highlights: [
          {
            text: 'Entwicklung einer E-Commerce-Plattform für das X-Nation.org-Netzwerk für physisches Merchandise und digitale Inhalte.',
          },
          {
            text: 'Start in Java 16 + Spring Boot; anschließende vollständige Migration auf .NET 6, ASP.NET Core und Microsoft SQL Server zur Behebung der kritischen Log4j-Zero-Day-Schwachstelle.',
          },
        ],
        stack: ['Java 16', 'Spring Boot', 'C#', '.NET 6', 'ASP.NET Core', 'SQL Server'],
      },
      {
        id: 'selleo',
        role: 'Praktikant Softwareentwicklung',
        company: 'Selleo Web & Mobile',
        period: '10/2021',
        duration: '1 Monat',
        location: 'Bielsko-Biała, Polen',
        type: 'internship',
        typeLabel: 'Praktikum',
        summary:
          'Praxisnahes Software-House-Praktikum mit Einblick in professionelle Web-Entwicklungsprozesse und Teamabläufe.',
        highlights: [
          {
            text: 'Einblick in Struktur, Entwicklungsstandards und kommerzielle Projektpraxis eines modernen Software-Houses.',
          },
        ],
        stack: ['Webentwicklung', 'Software-House-Praxis', 'Git'],
      },
      {
        id: 'rekord',
        role: 'Praktikant Full-Stack-Entwicklung',
        company: 'Rekord Systemy Informatyczne',
        period: '06/2021',
        duration: '1 Monat',
        location: 'Bielsko-Biała, Polen',
        type: 'internship',
        typeLabel: 'Praktikum',
        summary:
          'Entwicklung eines plattformübergreifenden Kalenders mit Benachrichtigungen über .NET-Backend, Angular und JavaFX.',
        highlights: [
          {
            text: 'Umsetzung eines Full-Stack-Kalendersystems mit .NET 5, ASP.NET Core, Microsoft SQL Server, Angular sowie einem Desktop-Client in Java 15 + JavaFX.',
          },
        ],
        stack: ['.NET 5', 'ASP.NET Core', 'Angular', 'Java 15', 'JavaFX', 'SQL Server'],
      },
      {
        id: 'it-chebetex',
        role: 'Java Developer',
        company: 'IT-CHEBETEX · Patryk Chebes',
        period: '06/2020 – 02/2021',
        duration: '9 Monate',
        location: 'Polen',
        type: 'commercial',
        typeLabel: 'Berufserfahrung',
        summary:
          'Entwicklung eigener Java-Plugins, Sicherheitsmaßnahmen und Infrastruktur-Betrieb für MinecraftPolska.Net.',
        highlights: [
          {
            text: 'Entwicklung, Pflege und Erweiterung individueller Java-Plugins für das Servernetzwerk MinecraftPolska.Net.',
          },
          {
            text: 'Umsetzung von Sicherheitsmaßnahmen, Linux-Serveradministration sowie Wartung des Reposilite-Maven-Repositorys.',
          },
          {
            text: 'Arbeit mit Java 8, 11 und 15 in Verbindung mit Redis, MySQL und SQLite.',
          },
        ],
        stack: ['Java 8 / 11 / 15', 'Redis', 'MySQL', 'SQLite', 'Reposilite', 'Linux'],
      },
    ],
  },
  projects: {
    eyebrow: 'Open Source & GitHub-Analyse',
    title: 'Ausgewählte Projekte',
    intro:
      'Öffentliche Repositories aus HireMeOrganisation und SneakyAnimeow – von einer produktiven KI-Plattform über veröffentlichte NuGet-Pakete bis zu Compiler- und Low-Level-Experimenten.',
    flagship: {
      badge: 'Flaggschiff Open Source · AGPL-3.0 · 2026',
      title: 'HireMe!',
      subtitle: 'Self-Hosted Plattform zur KI-gestützten Bewerbungs- & Lebenslauf-Automatisierung',
      description:
        'Ein vollständiges Multi-Repository-Produkt unter HireMeOrganisation: Kombiniert eine .NET-10-API, zweistufige KI-Lebenslauf-Generierung mit Headless-Chromium-PDF-Export, IMAP-Postfach-Routing, ein React-19-Web-Dashboard, eine installierbare iOS/Android-PWA sowie automatisierte Multi-Arch-Docker-Releases.',
      metrics: [
        { value: '5 Repos', label: 'Backend, Web, Mobile PWA, Releases & Site' },
        { value: '.NET 10 + React 19', label: 'Durchgängig typisierte OpenAPI-Architektur' },
        { value: 'EN · DE · PL', label: 'Typgeprüfte Mehrsprachigkeit in allen Apps' },
        { value: 'amd64 & arm64', label: 'Single-Origin Kestrel Docker-Images' },
      ],
      tabs: [
        {
          id: 'ai-pipeline',
          label: 'KI & Lebenslauf-Pipeline',
          headline: 'Zweistufiges Blueprint → Builder-Verfahren & Agentische Tools',
          points: [
            'Zweistufige Generierung: Ein großes „Architekt“-Modell erstellt aus Master-Profil und Stellenanzeige ein strukturiertes JSON-Blueprint; ein schnelles „Builder“-Modell rendert daraus eigenständiges A4-HTML+CSS, das per Microsoft.Playwright als PDF exportiert wird.',
            'Flexible KI-Anbieter: OpenAI-kompatible APIs (OpenAI, OpenRouter, Ollama, LiteLLM), OpenCode Go (OpenAI- & Anthropic-Format) mit 10 virtuellen Agenten-Tools über mehrere Runden sowie lokale Antigravity-agy-CLI.',
            'Multimodaler Stellenimport per URL (HTML + JSON-LD + SSRF-geschützter Playwright-SPA-Fallback), Zwischenablage-Screenshots und PDF/TXT/ZIP-Dateien (PdfPig) sowie direkter KI-Profil-Chat mit Undo.',
          ],
          stack: ['Playwright Chromium', 'OpenCode Go Tools', 'PdfPig', 'Hangfire', 'A4-PDF-Export'],
        },
        {
          id: 'backend',
          label: 'Backend (.NET 10)',
          headline: 'Gehärtete API, MailKit-IMAP & kompilierzeit-generierte DI',
          points: [
            'Aufgebaut mit .NET 10, ASP.NET Core, PostgreSQL, automatischen EF-Core-10-Migrationen und Hangfire-Hintergrundjobs für Lebenslauf-Erstellung und Postfach-Synchronisation.',
            'Space-Postfächer: Jeder Kandidaten-Space erhält eine eigene +Alias-Weiterleitungsadresse, die über MailKit per IMAP abgerufen, per Message-Id dedupliziert und automatisch Bewerbungen zugeordnet wird.',
            'Sicherheitsarchitektur mit Argon2-Passwort-Hashing, RSA-signierten JWTs (BouncyCastle), AES-256-GCM, optionalem Cloudflare Turnstile, Owner/Mod/Op-Rechten und produktivem Einsatz von DIAutowire.',
          ],
          stack: ['.NET 10', 'PostgreSQL', 'EF Core 10', 'MailKit', 'Argon2', 'RSA JWT', 'DIAutowire'],
        },
        {
          id: 'clients',
          label: 'Web & Mobile PWA',
          headline: 'React-19-Web-App & eigenständige installierbare Mobile-App',
          points: [
            'Web-SPA mit React 19, TypeScript, Vite 8, Material UI v9, Zustand und automatisch generiertem Axios-SDK über @hey-api/openapi-ts.',
            'HireMe! Mobile: Dedizierte iOS- und Android-PWA (vite-plugin-pwa) mit Multi-Instanz-Serverwechsel, Offline-App-Shell, Quick Capture (Kamera/Screenshot/PDF) sowie Android Web Share Target direkt aus LinkedIn und Indeed.',
            'Dynamische Laufzeitkonfiguration über GET /config.js, sodass ein einziges Container-Image ohne Rebuild überall lauffähig ist.',
          ],
          stack: ['React 19', 'TypeScript', 'Vite 8', 'Material UI v9', 'Zustand', 'OpenAPI-TS', 'PWA'],
        },
        {
          id: 'devops',
          label: 'Releases & DevOps',
          headline: 'Automatisierte Multi-Arch-GHCR-Builds & Single-Origin-Hosting',
          points: [
            'Eigenes Release-Repository baut Backend und Frontend gemeinsam, erzeugt kombinierte Versionstags und veröffentlicht Multi-Arch-Images (linux/amd64 & linux/arm64) auf GHCR.',
            'Kestrel liefert SPA, API, /config.js und /healthz aus einem einzigen Container ohne separates nginx aus – ergänzt durch Docker-Compose-Setups mit PostgreSQL und optionalem Caddy-TLS.',
          ],
          stack: ['GitHub Actions', 'Docker Multi-Arch', 'GHCR', 'Kestrel', 'Caddy TLS', 'PostgreSQL 17'],
        },
      ],
      links: [
        { label: 'Projekt-Website', href: 'https://hiremeorganisation.github.io/', primary: true },
        { label: 'HireMeOrganisation auf GitHub', href: 'https://github.com/HireMeOrganisation' },
      ],
      repoLinks: [
        {
          name: 'HireMe-Backend',
          role: '.NET-10-API & KI-Worker',
          href: 'https://github.com/HireMeOrganisation/HireMe-Backend',
        },
        {
          name: 'HireMe-Frontend',
          role: 'React-19-Web-SPA',
          href: 'https://github.com/HireMeOrganisation/HireMe-Frontend',
        },
        {
          name: 'HireMe-Mobile',
          role: 'iOS & Android PWA',
          href: 'https://github.com/HireMeOrganisation/HireMe-Mobile',
        },
        {
          name: 'HireMe',
          role: 'Multi-Arch Docker Releases',
          href: 'https://github.com/HireMeOrganisation/HireMe',
        },
      ],
    },
    selectedTitle: 'Weitere Open-Source-Repositories',
    cards: [
      {
        id: 'diautowire',
        name: 'DIAutowire',
        eyebrow: 'Veröffentlichtes NuGet-Paket · v1.1.0 · 1.199+ Downloads',
        year: '2026',
        summary:
          'Eine auf C#-Roslyn-Source-Generatoren basierende Bibliothek, die DI-Boilerplate in .NET zur Kompilierzeit ohne Reflection-Overhead eliminiert.',
        highlights: [
          'Erzeugt automatisch IClassName-Interfaces (inkl. XML-Dokumentation, Generics und using-Kontext) sowie DI-Registrierungen über [Autowire], [Service], [Repository] und eigene [DeclareDIComponentType]-Attribute.',
          'Unterstützt Keyed Services, Lifetimes, ServiceResolver<T> und priorisierte [Autorun]-Startmethoden – produktiv im Einsatz in HireMe-Backend.',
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
        eyebrow: 'System- & Runtime-Interop-Experiment',
        year: '2026',
        summary:
          'Startet eine echte, interaktive Alpine-Linux-x86-VM direkt in der 3D-Engine Godot 4 mittels eingebetteter Node.js-Runtime und WebAssembly-Virtualisierung.',
        highlights: [
          'Bettet libnode über Microsoft.JavaScript.NodeApi in einem C#-Hintergrundthread ein und betreibt den x86-Emulator v86 mit einem echten Alpine-Linux-ISO.',
          'Enthält einen komplett in C# geschriebenen VT100/ANSI-Terminalemulator mit voller Tastatur-Weitergabe (inkl. Vim-ESC & Strg-Kürzeln) auf 3D-Monitoren sowie automatisiertem MSBuild+Bun-Bundling.',
        ],
        stack: ['C#', 'Godot 4 (.NET 8)', 'NodeApi / libnode', 'v86 WASM', 'TypeScript', 'VT100'],
        links: [
          { label: 'GitHub', href: 'https://github.com/SneakyAnimeow/linux-inside-godot-template' },
        ],
      },
      {
        id: 'caine-mod',
        name: 'CAINE — Autonome Fabric-Mod',
        eyebrow: 'Java 21 · Verkörperter LLM-Agent',
        year: '2026',
        summary:
          'Eine autonome Minecraft-1.21.1-Entität auf Basis von Fabric und einem vorgewärmten Gemini-CLI-Pool, die 3D-Terrain scannt, in Schleifen plant, Skills lernt und Strukturen baut.',
        highlights: [
          'Hält vorgewärmte Gemini-CLI-Prozesse bereit, um Kaltstart-Latenzen zu vermeiden, und steuert einen rekursiven Observe-Think-Act-Loop über 30+ typisierte Java-Action-Records.',
          'Bietet persistentes SQLite-Langzeitgedächtnis, eine prozedurale Skill-Lern-Engine, räumliches Terrain-Scanning sowie Baritone- und Litematica-Integrationen.',
        ],
        stack: ['Java 21', 'Fabric API', 'Gemini CLI', 'SQLite', 'Baritone', 'Gradle'],
        links: [
          { label: 'GitHub', href: 'https://github.com/SneakyAnimeow/caine-fabric-mod' },
        ],
      },
      {
        id: 'antlr-tests',
        name: 'ANTLR4 Sprach- & Parser-Labor',
        eyebrow: 'C# · Compiler-Frontends & Grammatiken',
        year: '2023',
        summary:
          'Grammatik- und Parser-Experimente mit ANTLR4 und C# für TinyC-Dialekte sowie eigene experimentelle Sprachen (NekoScript, OwOLang).',
        highlights: [
          'Untersucht eigene Lexer, AST-Verarbeitung und Sprachsemantik in C# – die direkte Grundlage für meine kommerziellen ANTLR4-Tools zur Analyse von Angular-7-Codebasen.',
        ],
        stack: ['C#', 'ANTLR4', 'Grammatiken', 'AST-Tooling'],
        links: [
          { label: 'GitHub', href: 'https://github.com/SneakyAnimeow/AntlrTests' },
        ],
      },
    ],
    moreTitle: 'Weitere erwähnenswerte Projekte',
    moreRepos: [
      {
        name: 'Noted & jnoted',
        summary:
          'Identische Full-Stack-Notizen-App in beiden Ökosystemen: einmal in .NET 7 + Angular + MS SQL Server umgesetzt und 1:1 nach Java 17 + Spring Boot portiert.',
        stack: ['.NET 7', 'Java 17', 'Spring Boot', 'Angular'],
        links: [
          { label: 'Noted (.NET)', href: 'https://github.com/SneakyAnimeow/Noted' },
          { label: 'jnoted (Java)', href: 'https://github.com/SneakyAnimeow/jnoted' },
        ],
      },
      {
        name: 'OverwatchPiano',
        summary:
          'Full-Stack-MIDI-Konverter für den Overwatch Workshop mit eigener Datenbank auf Basis von React, .NET Core und Microsoft SQL Server.',
        stack: ['React', '.NET Core', 'SQL Server', 'MIDI'],
        links: [{ label: 'GitHub', href: 'https://github.com/SneakyAnimeow/OverwatchPiano' }],
      },
      {
        name: 'Airedale CMS',
        summary:
          'Headless-CMS-Prototyp mit ASP.NET Core 6, HotChocolate GraphQL, Argon2-Authentifizierung, EF Core SQLite und React/TypeScript.',
        stack: ['.NET 6', 'GraphQL', 'Argon2', 'React / TS'],
        links: [{ label: 'GitHub', href: 'https://github.com/SneakyAnimeow/Airedale' }],
      },
    ],
    viewAllGitHub: 'Alle 31 Repositories auf GitHub ansehen',
  },
  skills: {
    eyebrow: 'Technische Kompetenzen',
    title: 'Technologie-Stack & Werkzeuge',
    intro:
      'Zuhause im .NET- und JVM-Ökosystem – kombiniert mit modernen TypeScript-Frontends, relationalen und In-Memory-Datenbanken sowie sauberer Security- und DevOps-Praxis.',
    categories: [
      {
        title: 'Sprachen & Laufzeiten',
        subtitle: 'Produktive Hauptsprachen und Scripting',
        items: ['C#', 'Java (8–21)', 'TypeScript', 'JavaScript', 'SQL', 'Python', 'Lua', 'HTML5', 'CSS3'],
      },
      {
        title: 'Backend- & Frontend-Frameworks',
        subtitle: 'Web-APIs, SPAs, SSR und Mobile PWAs',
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
        title: 'Daten, KI & Compiler-Tooling',
        subtitle: 'Persistenz, LLM-Pipelines und Codeanalyse',
        items: [
          'PostgreSQL',
          'Microsoft SQL Server',
          'MySQL',
          'SQLite',
          'Redis',
          'MCP-Server',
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
        title: 'Security, Ops & Umgebung',
        subtitle: 'Härtung, CI/CD und tägliche Werkzeuge',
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
    eyebrow: 'Qualifikationen & Sprachen',
    title: 'Ausbildung & Sprachkenntnisse',
    vocational: {
      title: 'Berufsabschluss — Informatiker / IT-Techniker (351203)',
      institution: 'Prywatne Technikum Informatyczne',
      period: '09/2019 – 04/2023',
      eqf: 'EQR-Niveau 5',
      location: 'Bielsko-Biała, Polen',
      details: [
        {
          title: 'Systeme & Hardware',
          text: 'Windows- & Linux-Administration, Cybersicherheit, Diagnose, Datenrettung und Hardware-Wartung.',
        },
        {
          title: 'Netzwerke & Server',
          text: 'LAN-Planung, Verkabelung, Analyse, Netzwerkkomponenten und Server-Betriebssysteme.',
        },
        {
          title: 'Web & Datenbanken',
          text: 'Strukturiertes SQL-Datenbankdesign und -administration, HTML/CSS, CMS und Web-Deployment.',
        },
        {
          title: 'Berufspraxis',
          text: 'Arbeitsorganisation, Leitung kleiner Teams sowie professionelle Kommunikation.',
        },
      ],
    },
    matura: {
      title: 'Abitur / Matura-Zeugnis',
      institution: 'OKE Jaworzno / Prywatne Technikum Informatyczne',
      period: '09/2019 – 07/2023',
      eqf: 'EQR-Niveau 4',
      note: 'Herausragende Prüfungsergebnisse in Englisch als Grundlage für verhandlungssicheres C1-Niveau.',
      results: [
        { subject: 'Englisch', part: 'Mündlich', score: '100%' },
        { subject: 'Englisch', part: 'Schriftlich — Erweitert', score: '96%' },
        { subject: 'Englisch', part: 'Schriftlich — Basis', score: '96%' },
        { subject: 'Polnisch', part: 'Mündlich', score: '85%' },
      ],
    },
    languagesTitle: 'Sprachkenntnisse',
    languagesSubtitle: 'Fließend auf Englisch und Polnisch, aktiv im Ausbau meiner Deutschkenntnisse.',
    spokenLanguages: [
      { name: 'Polnisch', level: 'Muttersprache', note: 'Verhandlungssicher', fillPercent: 100 },
      { name: 'Englisch', level: 'C1 — Fließend', note: 'Sicher in Wort, Schrift und technischer Kommunikation', fillPercent: 92 },
      { name: 'Deutsch', level: 'A1 — Lernend', note: 'Aktives Lernen für Arbeit und Alltag in Deutschland', fillPercent: 25 },
    ],
  },
  contact: {
    eyebrow: 'Kontakt',
    title: 'Lass uns etwas Solides bauen.',
    body: 'Ich bin aktuell offen für Positionen als Full-Stack-, Backend- (.NET / Java) oder AI-Engineer – remote in Europa oder vor Ort bzw. hybrid in Deutschland. Bei Interesse an einer Zusammenarbeit freue ich mich über eine direkte Nachricht.',
    emailLabel: 'Direkte E-Mail',
    sendEmail: 'E-Mail schreiben',
    copyEmail: 'Adresse kopieren',
    copiedEmail: 'In Zwischenablage kopiert',
    profilesLabel: 'Profile & Quellcode',
    availabilityNote: 'Standort: Bielsko-Biała, Polen (MEZ/MESZ) · EU-Bürger · Keine Arbeitserlaubnis oder Visumssponsoring in Deutschland erforderlich.',
  },
  footer: {
    copyright: '© 2026 Alex Kremer',
    privacyNote: 'Lokal gehostete Schriften · Kein Tracking, keine Cookies',
    backToTop: 'Nach oben',
  },
};
