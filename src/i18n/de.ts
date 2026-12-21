import type { SiteContent } from './types';

export const de: SiteContent = {
  locale: 'de',
  htmlLang: 'de',
  path: '/de/',
  name: 'Alex Kremer',
  email: 'kontakt@alexkremer.eu',
  meta: {
    title: 'Alex Kremer — Full-Stack-Softwareentwickler (.NET, Java & KI)',
    description:
      'Alex Kremer — Full-Stack-Softwareentwickler mit Fokus auf .NET, Java, TypeScript, Systemmodernisierung und praxisnahe KI-Werkzeuge. Verfügbar für Remote- und Vor-Ort-Rollen in Deutschland.',
    ogTitle: 'Alex Kremer — Full-Stack-Softwareentwickler',
    ogDescription:
      'Fünf Jahre Erfahrung in der Modernisierung von .NET- und Java-Backends, KI-Pipelines und Open-Source-Entwicklerwerkzeugen.',
  },
  nav: {
    skipToContent: 'Zum Hauptinhalt springen',
    work: 'Projekte',
    experience: 'Erfahrung',
    stack: 'Stack',
    education: 'Ausbildung',
    contact: 'Kontakt',
    languageLabel: 'Sprache',
    themeToLight: 'Zum hellen Design wechseln',
    themeToDark: 'Zum dunklen Design wechseln',
    menuOpen: 'Menü öffnen',
    menuClose: 'Menü schließen',
  },
  hero: {
    kicker: 'Full-Stack-Softwareentwickler · .NET, Java & KI',
    lead: 'Ich entwickle und modernisiere .NET- und Java-Backends, TypeScript-Webanwendungen und praxisnahe KI-Werkzeuge. In den letzten fünf Jahren habe ich gewachsene Enterprise-Systeme aktualisiert, MCP- und LLM-Workflows produktiv eingesetzt und Open-Source-Bibliotheken gepflegt. Wohnhaft in Bielsko-Biała, Polen — verfügbar für Remote- und Vor-Ort-Rollen in Deutschland.',
    emailCta: 'E-Mail schreiben',
    copyEmail: 'Adresse kopieren',
    copiedEmail: 'Kopiert',
    facts: [
      { label: 'Kern-Stack', value: 'C# / .NET 10, Java 21, TypeScript, React, Angular' },
      { label: 'Standort', value: 'Bielsko-Biała, Polen (MEZ / MESZ)' },
      { label: 'Verfügbarkeit', value: 'Remote in Europa oder vor Ort in Deutschland' },
      { label: 'Sprachen', value: 'Polnisch (Muttersprache), Englisch (C1), Deutsch (A1)' },
    ],
  },
  work: {
    index: '01',
    title: 'Ausgewählte Projekte',
    note: 'Open-Source-Systeme, veröffentlichte Bibliotheken und Werkzeuge unter HireMeOrganisation und SneakyAnimeow.',
    caseStudy: {
      meta: '2026 · Autor & Maintainer · AGPL-3.0 · 5 Repositories',
      title: 'HireMe',
      subtitle: 'Self-Hosted Plattform zur KI-gestützten Bewerbungs- und Lebenslauf-Automatisierung.',
      summary:
        'Arbeitgeber filtern Bewerbungen mit automatisierten ATS-Systemen. Ich habe HireMe durchgängig über fünf Repositories hinweg entworfen und umgesetzt — bestehend aus einer .NET-10-API, zweistufiger LLM-Lebenslauf-Generierung mit Headless-Chromium-PDF-Export, IMAP-Postfächern, React-19-Web-App, installierbarer iOS/Android-PWA und Multi-Arch-Docker-Releases.',
      facts: [
        { value: '5 Repos', label: 'Backend, Web-SPA, Mobile PWA, Releases, Website' },
        { value: '.NET 10 + React 19', label: 'Typisierter OpenAPI-TS-Client & EF Core 10' },
        { value: 'EN · DE · PL', label: 'Typgeprüfte Mehrsprachigkeit in allen Apps' },
        { value: 'amd64 / arm64', label: 'Single-Container Kestrel Docker-Image' },
      ],
      tabsLabel: 'HireMe-Architektur',
      tabs: [
        {
          id: 'ai-pipeline',
          label: 'KI-Pipeline',
          headline: 'Zweistufiges Architekt → Builder-Verfahren und Multi-Turn-Tools',
          points: [
            'Ein großes „Architekt“-Modell erzeugt aus Master-Profil und Stellenanzeige ein strukturiertes JSON-Blueprint; ein schnelles „Builder“-Modell rendert eigenständiges A4-HTML und CSS, das per Microsoft.Playwright als PDF exportiert wird.',
            'Unterstützt OpenAI-kompatible APIs (OpenAI, OpenRouter, Ollama, LiteLLM), OpenCode Go (OpenAI- und Anthropic-Format) mit 10 virtuellen Space-Tools sowie lokale Antigravity-agy-CLI-Aufrufe.',
            'Extrahiert Stellenanzeigen aus URLs (HTML, JSON-LD und SSRF-geschützter Playwright-SPA-Fallback), Zwischenablage-Screenshots und PDF/TXT/ZIP-Dateien (PdfPig) — ergänzt durch einen KI-Profil-Chat mit Undo.',
          ],
          stack: 'Playwright Chromium · OpenCode Go Tools · PdfPig · Hangfire · A4-PDF',
        },
        {
          id: 'backend',
          label: 'Backend',
          headline: '.NET-10-Web-API, MailKit-IMAP-Postfächer und Compile-Time-DI',
          points: [
            'Entwickelt mit .NET 10, ASP.NET Core, PostgreSQL, automatischen EF-Core-10-Migrationen beim Start sowie Hangfire-Hintergrundjobs für PDF-Generierung und Postfach-Abruf.',
            'Jeder Kandidaten-Space erhält eine eigene +Alias-Weiterleitungsadresse, die über MailKit per IMAP abgerufen, per Message-Id dedupliziert und automatisch passenden Bewerbungen zugeordnet wird.',
            'Abgesichert mit Argon2-Passwort-Hashing, RSA-signierten JWTs (BouncyCastle), AES-256-GCM, optionalem Cloudflare Turnstile, Owner/Mod/Op-Rechten und produktivem Einsatz von DIAutowire.',
          ],
          stack: '.NET 10 · ASP.NET Core · PostgreSQL · EF Core 10 · MailKit · Argon2 · DIAutowire',
        },
        {
          id: 'clients',
          label: 'Web & PWA',
          headline: 'React-19-Desktop-Oberfläche und eigenständige Mobile PWA',
          points: [
            'Web-Frontend mit React 19, TypeScript, Vite 8, Material UI v9, Zustand und automatisch generiertem Axios-SDK via @hey-api/openapi-ts.',
            'HireMe Mobile läuft als installierbare iOS- und Android-PWA (vite-plugin-pwa) mit Multi-Instanz-Serverwechsel, Offline-App-Shell, Quick Capture und Android Web Share Target direkt aus LinkedIn und Indeed.',
            'Laufzeitkonfiguration wird über GET /config.js geladen, sodass ein einziges Container-Image ohne Rebuild auf jedem Host läuft.',
          ],
          stack: 'React 19 · TypeScript · Vite 8 · Material UI v9 · Zustand · OpenAPI-TS · PWA',
        },
        {
          id: 'releases',
          label: 'Releases',
          headline: 'Multi-Arch-GHCR-Builds und Single-Origin-Kestrel-Hosting',
          points: [
            'Ein eigenes Release-Repository koordiniert Cross-Repo-Builds, kombinierte Versionstags und Multi-Arch-Images (linux/amd64 und linux/arm64) auf GHCR.',
            'Kestrel liefert SPA, API, /config.js und /healthz aus einem Container aus — mit Docker-Compose-PostgreSQL und optionalem Caddy-TLS.',
          ],
          stack: 'GitHub Actions · Docker Multi-Arch · GHCR · Kestrel · Caddy · PostgreSQL 17',
        },
      ],
      primaryLinks: [
        { label: 'Website', href: 'https://hiremeorganisation.github.io/' },
        { label: 'Organisation', href: 'https://github.com/HireMeOrganisation' },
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
        meta: '2026 · Autor · C#, Roslyn Source Generators, NuGet v1.1.0',
        title: 'DIAutowire',
        summary:
          'Compile-Time-Source-Generator für Dependency Injection in .NET ohne manuelle Registrierungen oder Reflection zur Laufzeit.',
        outcome:
          'Auf NuGet veröffentlicht (1.199+ Downloads über 8 Versionen). Erzeugt IClassName-Interfaces inkl. XML-Dokumentation, Keyed Services und priorisierte [Autorun]-Hooks; produktiv in HireMe-Backend im Einsatz.',
        links: [
          { label: 'GitHub', href: 'https://github.com/SneakyAnimeow/DIAutowire' },
          { label: 'NuGet', href: 'https://www.nuget.org/packages/DIAutowire' },
        ],
      },
      {
        id: 'linux-godot',
        meta: '2026 · Autor · C#, Godot 4 (.NET 8), NodeApi, v86 WASM, VT100',
        title: 'Linux Inside Godot',
        summary:
          'Machbarkeitsstudie, die eine echte Alpine-Linux-x86-VM direkt in einer 3D-Szene in Godot 4 startet.',
        outcome:
          'Bettet libnode über Microsoft.JavaScript.NodeApi in einem C#-Hintergrundthread ein, bootet v86 und leitet die serielle Ausgabe in einen eigenen C#-VT100/ANSI-Terminalemulator auf 3D-Monitoren mit automatisiertem MSBuild+Bun-Bundling.',
        links: [{ label: 'GitHub', href: 'https://github.com/SneakyAnimeow/linux-inside-godot-template' }],
      },
      {
        id: 'caine-mod',
        meta: '2026 · Autor · Java 21, Fabric API, Gemini CLI, SQLite',
        title: 'CAINE Fabric Mod',
        summary:
          'Autonome Minecraft-1.21.1-Entität auf Basis vorgewärmter Gemini-CLI-Prozesse mit räumlicher Wahrnehmung und Langzeitgedächtnis.',
        outcome:
          'Vermeidet Kaltstart-Latenzen über stdin-gepoolte CLI-Worker, steuert einen rekursiven Observe–Think–Act-Loop über 30+ typisierte Java-Action-Records, speichert Fakten und Skills in SQLite und bindet Baritone sowie Litematica an.',
        links: [{ label: 'GitHub', href: 'https://github.com/SneakyAnimeow/caine-fabric-mod' }],
      },
      {
        id: 'antlr-tests',
        meta: '2023 · Autor · C#, ANTLR4, Grammatiken & ASTs',
        title: 'ANTLR4 Sprach- und Parser-Labor',
        summary:
          'Eigene Lexer- und Parser-Grammatiken in ANTLR4 und C# für TinyC-Dialekte sowie experimentelle Sprachen (NekoScript, OwOLang).',
        outcome:
          'Bildete die direkte Grundlage für meine kommerziellen ANTLR4-Parser-Werkzeuge für Angular-7-Codebasen und 2D/3D/VR/AR-Visualisierungen bei Centrum Inżynieryjne.',
        links: [{ label: 'GitHub', href: 'https://github.com/SneakyAnimeow/AntlrTests' }],
      },
      {
        id: 'noted-jnoted',
        meta: '2023 · Autor · .NET 7, Java 17, Spring Boot, Angular, SQL Server',
        title: 'Noted & jnoted',
        summary:
          'Full-Stack-Notizen-App, umgesetzt in .NET 7 + Angular + SQL Server und 1:1 portiert nach Java 17 + Spring Boot.',
        outcome:
          'Zeigt direkte Architektur-Parität zwischen beiden Backend-Ökosystemen, neben weiteren Full-Stack-Repos wie OverwatchPiano (React, .NET Core, SQL Server) und Airedale CMS (.NET 6, HotChocolate GraphQL, Argon2).',
        links: [
          { label: 'Noted (.NET)', href: 'https://github.com/SneakyAnimeow/Noted' },
          { label: 'jnoted (Java)', href: 'https://github.com/SneakyAnimeow/jnoted' },
        ],
      },
    ],
    archiveNote:
      'Weitere öffentliche Repositories umfassen OverwatchPiano (React + .NET Core MIDI-Konverter) und Airedale (ASP.NET Core + HotChocolate GraphQL CMS).',
    archiveLinkLabel: 'Alle 31 Repositories auf GitHub ansehen',
  },
  experience: {
    index: '02',
    title: 'Berufserfahrung',
    note: 'Fünf Jahre kommerzielle Softwareentwicklung sowie zwei Software-House-Praktika.',
    filterAll: 'Alle (6)',
    filterCommercial: 'Berufserfahrung (4)',
    filterInternships: 'Praktika (2)',
    entries: [
      {
        id: 'centrum-inzynieryjne',
        period: '09/2023–08/2026',
        duration: '3 Jahre',
        location: 'Bielsko-Biała, Polen',
        type: 'commercial',
        role: 'Junior Full Stack Developer',
        company: 'Centrum Inżynieryjne',
        summary:
          'Tätig in Enterprise-Systemmodernisierung, KI-Produktfunktionen, compilerbasiertem Entwickler-Tooling, DevSecOps-Härtung und technischem Mentoring.',
        highlights: [
          {
            label: 'KI & Produktentwicklung',
            text: 'Entwicklung von ImageViewer mit Nano-Banana-Integration über Gemini Enterprise und AI Studio; Betrieb eigener Model-Context-Protocol-(MCP)-Server für externe Datenquellen; ChatGPT-Integration in der Gantt-App; Aufbau des Admin-Panels Strażnik Mocy mit React und Material UI.',
          },
          {
            label: 'Systemmodernisierung (Gantt.pl)',
            text: 'Migration des Enterprise-Backends von .NET 3 auf .NET 8; Neuentwicklung der Autorisierung als regelbasierte Engine; automatisiertes Java/LibreTranslate-i18n-Tool für über 2.000 Texte; Einführung von Server-Side Rendering (SSR).',
          },
          {
            label: 'Industrie-Integration',
            text: 'Entwicklung eines maßgeschneiderten Plugins für zenon COPA-DATA zur Erweiterung der System-Interoperabilität.',
          },
          {
            label: 'Tooling & Sicherheit',
            text: 'Bau von ANTLR4-Parsern für Angular 7 sowie eines Spatial Visualizers für Angular-Komponenten in 2D, 3D, VR und AR; Sicherheitsscans mit Burp Suite und Provisionierung von DevSecOps-Servern.',
          },
          {
            label: 'Mentoring',
            text: 'Leitung technischer Praktika in den Bereichen Minecraft-Plugins, Bun.js-Backends, Webanwendungen und Spieleentwicklung.',
          },
        ],
        stack: 'C# · .NET 8 · ASP.NET Core · EF Core · Java · IKVM · Angular · React · MUI · TypeScript · PostgreSQL · Redis · ANTLR4 · MCP · Burp Suite',
      },
      {
        id: 'i3p',
        period: '10/2022–12/2022',
        duration: '3 Monate',
        location: 'Bielsko-Biała, Polen',
        type: 'commercial',
        role: 'C# Developer',
        company: 'i3P sp. z o.o.',
        summary: 'Modernisierung bestehender Funksystem-Serversoftware und Erweiterung gerätenaher Funktionen.',
        highlights: [
          { text: 'Refactoring einer bestehenden Codebasis und Umsetzung neuer Funktionen für Pablo Server.' },
          { text: 'Funktionserweiterungen für digitale Funkgeräte der Reihen Hytera HP7xx und HP6xx.' },
          { text: 'Unterstützung bei Deployments und laufender Pflege mit .NET 7 und SQLite.' },
        ],
        stack: 'C# · .NET 7 · SQLite · Hytera Funkgeräte',
      },
      {
        id: 'zybel',
        period: '10/2021–12/2021',
        duration: '3 Monate',
        location: 'Polen',
        type: 'commercial',
        role: 'Java / C# Developer',
        company: 'Zybel sp. z o.o.',
        summary: 'Aufbau der E-Commerce-Plattform für X-Nation.org sowie kurzfristige Log4j-Sicherheitsmigration.',
        highlights: [
          { text: 'Entwicklung eines Onlineshops für physisches Merchandise und digitale Inhalte im X-Nation.org-Netzwerk.' },
          { text: 'Start in Java 16 + Spring Boot, anschließend vollständige Migration auf .NET 6, ASP.NET Core und SQL Server zur Behebung der kritischen Log4j-Zero-Day-Lücke.' },
        ],
        stack: 'Java 16 · Spring Boot · C# · .NET 6 · ASP.NET Core · SQL Server',
      },
      {
        id: 'selleo',
        period: '10/2021',
        duration: '1 Monat',
        location: 'Bielsko-Biała, Polen',
        type: 'internship',
        role: 'Praktikant Softwareentwicklung',
        company: 'Selleo Web & Mobile',
        summary: 'Software-House-Praktikum mit Fokus auf kommerzielle Web-Workflows, Teamprozesse und Code-Qualitätsstandards.',
        highlights: [],
        stack: 'Webentwicklung · Software-House-Praxis · Git',
      },
      {
        id: 'rekord',
        period: '06/2021',
        duration: '1 Monat',
        location: 'Bielsko-Biała, Polen',
        type: 'internship',
        role: 'Praktikant Full-Stack-Entwicklung',
        company: 'Rekord Systemy Informatyczne',
        summary:
          'Entwicklung eines plattformübergreifenden Kalenders mit Benachrichtigungen aus .NET-5-/ASP.NET-Core-/SQL-Server-Backend, Angular und einem Desktop-Client in Java 15 + JavaFX.',
        highlights: [],
        stack: '.NET 5 · ASP.NET Core · Angular · Java 15 · JavaFX · SQL Server',
      },
      {
        id: 'it-chebetex',
        period: '06/2020–02/2021',
        duration: '9 Monate',
        location: 'Polen',
        type: 'commercial',
        role: 'Java Developer',
        company: 'IT-CHEBETEX · Patryk Chebes',
        summary: 'Individuelle Server-Plugins, Sicherheitshärtung und Maven-Infrastruktur für MinecraftPolska.Net.',
        highlights: [
          { text: 'Entwicklung und Wartung eigener Java-Plugins und Erweiterungen für das Netzwerk MinecraftPolska.Net.' },
          { text: 'Umsetzung von Sicherheitsmaßnahmen, Linux-Serveradministration und Pflege des Reposilite-Maven-Repositorys.' },
          { text: 'Arbeit mit Java 8, 11 und 15 sowie Redis, MySQL und SQLite.' },
        ],
        stack: 'Java 8 / 11 / 15 · Redis · MySQL · SQLite · Reposilite · Linux',
      },
    ],
  },
  stack: {
    index: '03',
    title: 'Technischer Stack',
    note: 'Sprachen, Frameworks und Werkzeuge aus meinem täglichen Einsatz.',
    rows: [
      {
        category: 'Sprachen',
        items: 'C#, Java (8–21), TypeScript, JavaScript, SQL, Python, Lua, HTML5, CSS3',
      },
      {
        category: 'Frameworks',
        items: '.NET (5–10), ASP.NET Core, Entity Framework Core, Spring Boot, React 19, Angular, Material UI, Vite, PWA, SSR, Bootstrap, GraphQL (HotChocolate)',
      },
      {
        category: 'Daten & KI',
        items: 'PostgreSQL, Microsoft SQL Server, MySQL, SQLite, Redis, Model Context Protocol (MCP), Gemini / OpenAI / Anthropic APIs, Playwright, Hangfire, OpenAPI-TS',
      },
      {
        category: 'Tooling & Security',
        items: 'Roslyn Source Generators, ANTLR4, IKVM, Burp Suite, Argon2, RSA JWT, DevSecOps, Docker (Multi-Arch), Git, GitHub Actions, Bitbucket, Maven, Gradle',
      },
      {
        category: 'Umgebung',
        items: 'Linux (Arch, Ubuntu, Debian), Windows, macOS, JetBrains Rider, IntelliJ IDEA, WebStorm, Visual Studio, VS Code, Zed',
      },
    ],
  },
  education: {
    index: '04',
    title: 'Ausbildung & Sprachen',
    note: 'IT-Berufsabschluss und Sprachkenntnisse.',
    vocational: {
      meta: '09/2019–04/2023 · EQR-Niveau 5 · Bielsko-Biała, Polen',
      title: 'Berufsabschluss — IT-Techniker (351203)',
      school: 'Prywatne Technikum Informatyczne',
      summary:
        'Umfasste Windows- und Linux-Administration, Cybersicherheit, Diagnose, LAN-Planung und Serverbetrieb, strukturiertes SQL-Datenbankdesign, Web-Deployment sowie Projektorganisation in kleinen Teams.',
    },
    matura: {
      meta: '09/2019–07/2023 · EQR-Niveau 4',
      title: 'Abitur / Matura-Zeugnis',
      school: 'Okręgowa Komisja Egzaminacyjna w Jaworznie / Prywatne Technikum Informatyczne',
      note: 'Ausgewählte Prüfungsergebnisse:',
      results: [
        { subject: 'Englisch', part: 'Mündlich', score: '100%' },
        { subject: 'Englisch', part: 'Schriftlich, erweitert', score: '96%' },
        { subject: 'Englisch', part: 'Schriftlich, Basis', score: '96%' },
        { subject: 'Polnisch', part: 'Mündlich', score: '85%' },
      ],
    },
    languagesTitle: 'Sprachkenntnisse',
    languages: [
      { name: 'Polnisch', level: 'Muttersprache', note: 'Muttersprache' },
      { name: 'Englisch', level: 'C1', note: 'Fließend in Wort, Schrift und technischer Dokumentation' },
      { name: 'Deutsch', level: 'A1', note: 'Aktives Lernen für Arbeit und Alltag in Deutschland' },
    ],
  },
  contact: {
    index: '05',
    title: 'Kontakt',
    note: 'Am schnellsten erreichst du mich direkt per E-Mail.',
    body: 'Ich bin verfügbar für Positionen in Full-Stack-, Backend- (.NET / Java) oder AI-Engineering — remote in Europa sowie vor Ort oder hybrid in Deutschland. Bei Interesse an einer Zusammenarbeit schreibe mir gerne direkt.',
    copyEmail: 'Adresse kopieren',
    copiedEmail: 'Kopiert',
    availability: 'Bielsko-Biała, Polen (MEZ / MESZ) · EU-Bürger · Keine Arbeitserlaubnis oder Visumssponsoring in Deutschland erforderlich.',
    elsewhere: [
      { label: 'GitHub', handle: 'github.com/SneakyAnimeow', href: 'https://github.com/SneakyAnimeow' },
      { label: 'HireMeOrganisation', handle: 'github.com/HireMeOrganisation', href: 'https://github.com/HireMeOrganisation' },
      { label: 'HireMe-Website', handle: 'hiremeorganisation.github.io', href: 'https://hiremeorganisation.github.io/' },
      { label: 'LinkedIn', handle: 'linkedin.com/in/alex-kremer-dev', href: 'https://www.linkedin.com/in/alex-kremer-dev/' },
    ],
  },
  footer: {
    copyright: '© 2026 Alex Kremer',
    location: 'Bielsko-Biała, PL',
    updated: 'Stand Dez. 2026',
    colophon: 'Gesetzt in IBM Plex Sans & IBM Plex Mono · Entwickelt mit TypeScript & Vite',
    backToTop: 'Nach oben ↑',
  },
};
