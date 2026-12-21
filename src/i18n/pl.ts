import type { SiteContent } from './types';

export const pl: SiteContent = {
  locale: 'pl',
  htmlLang: 'pl',
  path: '/pl/',
  name: 'Aleksander Kremer',
  monogram: 'AK',
  email: 'kontakt@alexkremer.eu',
  meta: {
    title: 'Aleksander Kremer — Full-Stack Software Developer (Java, .NET & AI)',
    description:
      'Strona Aleksandra Kremera — Full-Stack Software Developera specjalizującego się w .NET, Javie, TypeScript, modernizacji systemów enterprise, integracjach AI oraz narzędziach deweloperskich.',
    ogTitle: 'Aleksander Kremer — Full-Stack Software Developer',
    ogDescription:
      '5+ lat doświadczenia w .NET, Javie, React/Angular, rozwiązaniach AI i projektach open source. Dostępny do pracy zdalnej i stacjonarnej w Niemczech.',
  },
  nav: {
    skipToContent: 'Przejdź do głównej treści',
    about: 'Specjalizacja',
    experience: 'Doświadczenie',
    projects: 'Projekty',
    skills: 'Technologie',
    education: 'Wykształcenie',
    contact: 'Kontakt',
    languageLabel: 'Wybierz język',
    themeToLight: 'Przełącz na jasny motyw',
    themeToDark: 'Przełącz na ciemny motyw',
    menuOpen: 'Otwórz menu nawigacji',
    menuClose: 'Zamknij menu nawigacji',
  },
  hero: {
    status: 'Dostępny do pracy zdalnej i stacjonarnej w Niemczech',
    eyebrow: 'Full-Stack Software Developer · Java, .NET & AI',
    headlinePrefix: 'Aleksander',
    headlineAccent: 'Kremer',
    lead: 'Programista full-stack z ponad 5-letnim doświadczeniem w modernizacji systemów enterprise w .NET i Javie, budowaniu produkcyjnych integracji AI oraz serwerów MCP, a także tworzeniu narzędzi open source. Otwarty na współpracę z zespołami w Niemczech i całej Europie.',
    primaryCta: 'Napisz wiadomość',
    copyEmail: 'Kopiuj e-mail',
    copiedEmail: 'Skopiowano',
    secondaryCta: 'Zobacz projekty',
    snapshotTitle: 'Profil inżynierski',
    snapshotItems: [
      { label: 'Główny stack', value: 'C# / .NET 10 · Java 21 · TypeScript' },
      { label: 'Frontend', value: 'React 19 · Angular · Material UI · PWA' },
      { label: 'Doświadczenie', value: '5+ lat komercyjnie i open source' },
      { label: 'Lokalizacja', value: 'Bielsko-Biała, PL → Niemcy (Zdalnie / Na miejscu)' },
      { label: 'Języki', value: 'Polski (ojczysty) · Angielski (C1) · Niemiecki (A1)' },
      { label: 'Flagowy projekt', value: 'HireMe! — Platforma AI Open Source', href: '#flagship-hireme' },
    ],
  },
  about: {
    eyebrow: 'Specjalizacja',
    title: 'Solidne backendy, przejrzyste interfejsy i praktyczne narzędzia.',
    intro:
      'Zarówno w komercyjnych projektach enterprise, jak i we własnych projektach open source skupiam się na zamianie zastanych ograniczeń i złożonych procesów w szybkie, łatwe w utrzymaniu oprogramowanie.',
    pillars: [
      {
        index: '01',
        title: 'Modernizacja systemów enterprise',
        description:
          'Unowocześnianie wieloletnich systemów produkcyjnych bez utraty ciągłości działania — od migracji .NET 3 → .NET 8 i przepisania autoryzacji na silnik regułowy po pilne migracje bezpieczeństwa z Javy do .NET oraz pluginy zenon COPA-DATA.',
        tags: ['.NET 3 → 8/10', 'Silnik reguł Auth', 'SSR & i18n', 'zenon COPA-DATA'],
      },
      {
        index: '02',
        title: 'Aplikacje Full-Stack i PWA',
        description:
          'Kompleksowe dostarczanie produktów webowych i mobilnych: API w ASP.NET Core i Spring Boot, bazy PostgreSQL i SQL Server, zadania w tle w Hangfire, frontendy w React 19 / Angular oraz instalowalne aplikacje PWA z obsługą offline.',
        tags: ['ASP.NET Core', 'Spring Boot', 'React 19', 'Angular', 'PostgreSQL'],
      },
      {
        index: '03',
        title: 'Praktyczne AI i systemy agentowe',
        description:
          'Wdrażanie modeli LLM tam, gdzie dają realną wartość: własne serwery Model Context Protocol (MCP), dwuetapowe pipeline’y generowania dokumentów (Architekt → Builder), pętle wywołań narzędzi agentowych oraz integracje Gemini, OpenAI i Anthropic.',
        tags: ['Serwery MCP', 'Narzędzia agentowe', 'Gemini & OpenAI', 'Playwright PDF'],
      },
      {
        index: '04',
        title: 'Kompilatory, Interop i bezpieczeństwo',
        description:
          'Praca poniżej warstwy frameworków zawsze, gdy wymaga tego problem — generatory kodu Roslyn C# na NuGet, parsery ANTLR4 i wizualizacje 3D/VR/AR, osadzanie maszyny wirtualnej Linux w Godot oraz audyty DevSecOps z Burp Suite.',
        tags: ['Roslyn Codegen', 'ANTLR4', 'Burp Suite', 'Argon2 & RSA JWT'],
      },
    ],
  },
  experience: {
    eyebrow: 'Ścieżka zawodowa',
    title: 'Doświadczenie zawodowe',
    intro:
      'Ponad pięć lat praktyki obejmującej modernizację aplikacji biznesowych, integracje AI, bezpieczeństwo e-commerce, oprogramowanie serwerowe dla systemów radiowych oraz sieci serwerów w Javie.',
    filterAll: 'Wszystkie',
    filterCommercial: 'Komercyjne',
    filterInternships: 'Praktyki',
    entries: [
      {
        id: 'centrum-inzynieryjne',
        role: 'Junior Full Stack Developer',
        company: 'Centrum Inżynieryjne',
        period: '09/2023 – 08/2026',
        duration: '3 lata',
        location: 'Bielsko-Biała, Polska',
        type: 'commercial',
        typeLabel: 'Pełny etat',
        summary:
          'Rozwój aplikacji enterprise, integracje AI, budowa narzędzi deweloperskich opartych o parsery, działania DevSecOps oraz prowadzenie praktyk technicznych.',
        highlights: [
          {
            label: 'Projekty kluczowe i AI',
            text: 'Zaprojektowanie i wykonanie ImageViewer z integracją Nano Banana przez Gemini Enterprise i AI Studio; wdrożenie własnych serwerów Model Context Protocol (MCP) łączących LLM z zewnętrznymi danymi; integracja ChatGPT z aplikacją Gantt; uruchomienie panelu administracyjnego Strażnik Mocy w React + Material UI.',
          },
          {
            label: 'Modernizacja systemu (Gantt.pl)',
            text: 'Migracja backendu enterprise ze starszego .NET 3 do .NET 8; zaprojektowanie i przepisanie autoryzacji na elastyczny silnik regułowy; stworzenie zautomatyzowanego narzędzia lokalizacji w Javie / LibreTranslate dla ponad 2 000 fraz (i18n); wdrożenie Server-Side Rendering (SSR).',
          },
          {
            label: 'Integracja platform',
            text: 'Stworzenie dedykowanego pluginu dla zenon COPA-DATA rozszerzającego interoperacyjność systemu.',
          },
          {
            label: 'Narzędzia deweloperskie i bezpieczeństwo',
            text: 'Budowa narzędzi ANTLR4 do parsowania Angulara 7; stworzenie Spatial Visualizera mapującego architekturę komponentów Angular w 2D, 3D, VR i AR; testy bezpieczeństwa w Burp Suite oraz konfiguracja serwerów DevSecOps.',
          },
          {
            label: 'Mentoring techniczny',
            text: 'Prowadzenie praktyk zawodowych i mentoring uczniów w obszarze pluginów Minecraft, backendów Bun.js, aplikacji webowych oraz gamedevu.',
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
        duration: '3 miesiące',
        location: 'Bielsko-Biała, Polska',
        type: 'commercial',
        typeLabel: 'Współpraca',
        summary:
          'Modernizacja istniejącego kodu i rozwój nowych funkcji oprogramowania serwerowego dla systemów łączności radiowej.',
        highlights: [
          {
            text: 'Modernizacja starszej bazy kodu oraz implementacja nowych funkcjonalności dla oprogramowania Pablo Server.',
          },
          {
            text: 'Rozszerzenie możliwości cyfrowych radiotelefonów Hytera HP7xx oraz HP6xx.',
          },
          {
            text: 'Wsparcie procesów wdrożeniowych i bieżący rozwój w technologii .NET 7 oraz SQLite.',
          },
        ],
        stack: ['C#', '.NET 7', 'SQLite', 'Systemy radiowe Hytera'],
      },
      {
        id: 'zybel',
        role: 'Java / C# Developer',
        company: 'Zybel sp. z o.o.',
        period: '10/2021 – 12/2021',
        duration: '3 miesiące',
        location: 'Polska',
        type: 'commercial',
        typeLabel: 'Współpraca',
        summary:
          'Budowa platformy e-commerce dla sieci X-Nation.org oraz szybka migracja technologiczna w odpowiedzi na podatność Log4Shell.',
        highlights: [
          {
            text: 'Stworzenie platformy e-commerce dla sieci X-Nation.org obsługującej sprzedaż gadżetów oraz produktów cyfrowych.',
          },
          {
            text: 'Rozpoczęcie projektu w Javie 16 + Spring Boot, a następnie pełna migracja systemu na .NET 6, ASP.NET Core i Microsoft SQL Server w celu wyeliminowania krytycznej podatności zero-day w bibliotece Log4j.',
          },
        ],
        stack: ['Java 16', 'Spring Boot', 'C#', '.NET 6', 'ASP.NET Core', 'SQL Server'],
      },
      {
        id: 'selleo',
        role: 'Praktykant — Software Development',
        company: 'Selleo Web & Mobile',
        period: '10/2021',
        duration: '1 miesiąc',
        location: 'Bielsko-Biała, Polska',
        type: 'internship',
        typeLabel: 'Praktyki',
        summary:
          'Praktyki w software housie obejmujące komercyjne standardy pracy, organizację projektów i nowoczesne technologie webowe.',
        highlights: [
          {
            text: 'Poznanie struktury operacyjnej software house’u, standardów jakości kodu oraz praktycznych procesów zespołowych.',
          },
        ],
        stack: ['Aplikacje webowe', 'Praktyki Software House', 'Git'],
      },
      {
        id: 'rekord',
        role: 'Praktykant — Full-Stack Developer',
        company: 'Rekord Systemy Informatyczne',
        period: '06/2021',
        duration: '1 miesiąc',
        location: 'Bielsko-Biała, Polska',
        type: 'internship',
        typeLabel: 'Praktyki',
        summary:
          'Wieloplatformowy projekt Osobistego Kalendarza z Powiadomieniami łączący backend .NET, Angulara i aplikację desktopową JavaFX.',
        highlights: [
          {
            text: 'Zbudowanie wieloplatformowego systemu kalendarza z wykorzystaniem .NET 5, ASP.NET Core, Microsoft SQL Server, Angulara oraz klienta Java 15 + JavaFX.',
          },
        ],
        stack: ['.NET 5', 'ASP.NET Core', 'Angular', 'Java 15', 'JavaFX', 'SQL Server'],
      },
      {
        id: 'it-chebetex',
        role: 'Java Developer',
        company: 'IT-CHEBETEX · Patryk Chebes',
        period: '06/2020 – 02/2021',
        duration: '9 miesięcy',
        location: 'Polska',
        type: 'commercial',
        typeLabel: 'Komercyjne',
        summary:
          'Tworzenie autorskich pluginów w Javie, zabezpieczanie sieci serwerów oraz utrzymanie infrastruktury MinecraftPolska.Net.',
        highlights: [
          {
            text: 'Projektowanie, rozwój i utrzymanie dedykowanych pluginów Java dla sieci serwerów MinecraftPolska.Net.',
          },
          {
            text: 'Wdrażanie zabezpieczeń przed atakami, administracja serwerami Linux oraz utrzymanie repozytorium Maven (Reposilite).',
          },
          {
            text: 'Praca z Javą 8, 11 i 15 w integracji z bazami Redis, MySQL oraz SQLite.',
          },
        ],
        stack: ['Java 8 / 11 / 15', 'Redis', 'MySQL', 'SQLite', 'Reposilite', 'Linux'],
      },
    ],
  },
  projects: {
    eyebrow: 'Open Source i analiza GitHub',
    title: 'Wybrane projekty inżynierskie',
    intro:
      'Publiczne repozytoria z HireMeOrganisation oraz SneakyAnimeow prezentujące kompletną architekturę full-stack, opublikowane biblioteki NuGet, narzędzia kompilatorowe i niskopoziomowe eksperymenty.',
    flagship: {
      badge: 'Flagowy projekt Open Source · AGPL-3.0 · 2026',
      title: 'HireMe!',
      subtitle: 'Self-hosted platforma AI do automatyzacji aplikacji i personalizowanych CV',
      description:
        'Kompletny wielorepozytoryjny produkt w ramach HireMeOrganisation stworzony do automatyzacji procesu rekrutacji po stronie kandydata. Łączy API w .NET 10, dwuetapowe generowanie CV przez AI z renderowaniem PDF w headless Chromium, skrzynki IMAP z routingiem aliasów, panel webowy w React 19, instalowalną aplikację mobilną PWA oraz wieloarchitekturowe wydania Docker.',
      metrics: [
        { value: '5 repozytoriów', label: 'Backend, Web, Mobile PWA, Releases i strona' },
        { value: '.NET 10 + React 19', label: 'W pełni typowana architektura OpenAPI' },
        { value: 'EN · DE · PL', label: 'Sprawdzane przez TypeScript tłumaczenia' },
        { value: 'amd64 & arm64', label: 'Obrazy Docker z jednym kontenerem Kestrel' },
      ],
      tabs: [
        {
          id: 'ai-pipeline',
          label: 'Pipeline AI i CV',
          headline: 'Dwuetapowe generowanie Blueprint → Builder i narzędzia agentowe',
          points: [
            'Dwuetapowy pipeline CV: większy model („Architekt”) analizuje profil kandydata oraz ofertę pracy i tworzy strukturalny blueprint JSON, a szybszy model („Builder”) buduje dokument A4 HTML+CSS renderowany do PDF przez Microsoft.Playwright.',
            'Wymienialni dostawcy AI: API zgodne z OpenAI (OpenAI, OpenRouter, Ollama, LiteLLM), OpenCode Go (formaty OpenAI i Anthropic) z 10 wirtualnymi narzędziami w wieloturowej pętli agentowej oraz lokalne CLI Antigravity agy.',
            'Multimodalny import ogłoszeń z linków (HTML + JSON-LD + fallback Playwright z ochroną przed SSRF), zrzutów ekranu ze schowka i plików PDF/TXT/ZIP (PdfPig), a także bezpośredni czat AI do edycji profilu z cofaniem zmian.',
          ],
          stack: ['Playwright Chromium', 'Narzędzia OpenCode Go', 'PdfPig', 'Hangfire', 'Eksport PDF A4'],
        },
        {
          id: 'backend',
          label: 'Backend (.NET 10)',
          headline: 'Bezpieczne API, IMAP w MailKit i DI bez zbędnego kodu',
          points: [
            'Zbudowany na .NET 10, ASP.NET Core, PostgreSQL, automatycznych migracjach EF Core 10 oraz zadaniach w tle Hangfire dla generowania CV i synchronizacji skrzynek.',
            'Skrzynki przestrzeni (Space Mailboxes): każda przestrzeń kandydata otrzymuje unikalny alias przekierowania +token, synchronizowany przez MailKit IMAP z deduplikacją po Message-Id i automatycznym łączeniem maili z aplikacjami.',
            'Architektura bezpieczeństwa: hashowanie haseł Argon2, tokeny JWT podpisane RSA (BouncyCastle), szyfrowanie AES-256-GCM, opcjonalny Cloudflare Turnstile, role Owner/Mod/Op oraz produkcyjne użycie biblioteki DIAutowire.',
          ],
          stack: ['.NET 10', 'PostgreSQL', 'EF Core 10', 'MailKit', 'Argon2', 'RSA JWT', 'DIAutowire'],
        },
        {
          id: 'clients',
          label: 'Web i Mobile PWA',
          headline: 'Panel webowy React 19 oraz dedykowana instalowalna aplikacja mobilna',
          points: [
            'Aplikacja webowa SPA oparta o React 19, TypeScript, Vite 8, Material UI v9, Zustand oraz automatycznie generowanego typowanego klienta Axios przez @hey-api/openapi-ts.',
            'HireMe! Mobile: dedykowana aplikacja PWA na iOS i Androida (vite-plugin-pwa) z przełączaniem wielu instancji serwera, powłoką offline, funkcją Quick Capture (aparat/zrzut ekranu/PDF) oraz obsługą Android Web Share Target bezpośrednio z LinkedIn i Indeed.',
            'Konfiguracja w czasie uruchomienia przez dynamiczny endpoint GET /config.js pozwala wdrażać jeden obraz kontenera bez przebudowywania frontendu.',
          ],
          stack: ['React 19', 'TypeScript', 'Vite 8', 'Material UI v9', 'Zustand', 'OpenAPI-TS', 'PWA'],
        },
        {
          id: 'devops',
          label: 'Wydania i DevOps',
          headline: 'Automatyczne obrazy Docker Multi-Arch na GHCR i single-origin hosting',
          points: [
            'Dedykowane repozytorium wydań automatyzuje wspólne budowanie backendu i frontendu, łączone wersjonowanie oraz publikację obrazów linux/amd64 i linux/arm64 w GHCR.',
            'Kestrel serwuje SPA, API, /config.js i /healthz z jednego kontenera bez osobnego nginxa, w zestawie z plikami Docker Compose dla PostgreSQL oraz opcjonalnym profilem Caddy TLS.',
          ],
          stack: ['GitHub Actions', 'Docker Multi-Arch', 'GHCR', 'Kestrel', 'Caddy TLS', 'PostgreSQL 17'],
        },
      ],
      links: [
        { label: 'Strona projektu', href: 'https://hiremeorganisation.github.io/', primary: true },
        { label: 'HireMeOrganisation na GitHub', href: 'https://github.com/HireMeOrganisation' },
      ],
      repoLinks: [
        {
          name: 'HireMe-Backend',
          role: 'API .NET 10 i zadania AI',
          href: 'https://github.com/HireMeOrganisation/HireMe-Backend',
        },
        {
          name: 'HireMe-Frontend',
          role: 'Aplikacja webowa React 19',
          href: 'https://github.com/HireMeOrganisation/HireMe-Frontend',
        },
        {
          name: 'HireMe-Mobile',
          role: 'Aplikacja PWA iOS / Android',
          href: 'https://github.com/HireMeOrganisation/HireMe-Mobile',
        },
        {
          name: 'HireMe',
          role: 'Wydania Docker Multi-Arch',
          href: 'https://github.com/HireMeOrganisation/HireMe',
        },
      ],
    },
    selectedTitle: 'Wyróżnione repozytoria Open Source',
    cards: [
      {
        id: 'diautowire',
        name: 'DIAutowire',
        eyebrow: 'Pakiet NuGet · v1.1.0 · 1 199+ pobrań',
        year: '2026',
        summary:
          'Biblioteka oparta o generatory kodu C# Roslyn eliminująca powtarzalny kod rejestracji Dependency Injection w .NET na etapie kompilacji, bez narzutu refleksji.',
        highlights: [
          'Automatycznie generuje interfejsy IClassName (zachowując komentarze XML, typy generyczne i dyrektywy using) oraz rejestracje DI na podstawie atrybutów [Autowire], [Service], [Repository] i własnych [DeclareDIComponentType].',
          'Wspiera usługi kluczowane (keyed services), cykle życia, ServiceResolver<T> oraz priorytetowe metody startowe [Autorun] — używana produkcyjnie w HireMe-Backend.',
        ],
        stack: ['C#', 'Roslyn Source Generators', '.NET', 'NuGet', 'Generowanie kodu'],
        links: [
          { label: 'GitHub', href: 'https://github.com/SneakyAnimeow/DIAutowire' },
          { label: 'NuGet', href: 'https://www.nuget.org/packages/DIAutowire' },
        ],
      },
      {
        id: 'linux-godot',
        name: 'Linux Inside Godot',
        eyebrow: 'Eksperyment systemowy i interoperacyjność',
        year: '2026',
        summary:
          'Uruchamia prawdziwą, interaktywną maszynę wirtualną Alpine Linux x86 bezpośrednio wewnątrz silnika 3D Godot 4 z użyciem osadzonego Node.js i wirtualizacji WebAssembly.',
        highlights: [
          'Osadza libnode poprzez Microsoft.JavaScript.NodeApi w wątku tła C#, uruchamiając emulator x86 v86 z prawdziwym obrazem Alpine Linux ISO.',
          'Zawiera napisany od zera w C# emulator terminala VT100/ANSI z pełną obsługą klawiatury (w tym ESC w Vimie i skróty Ctrl), renderowany na monitorach 3D w grze z automatycznym bundlowaniem MSBuild + Bun.',
        ],
        stack: ['C#', 'Godot 4 (.NET 8)', 'NodeApi / libnode', 'v86 WASM', 'TypeScript', 'VT100'],
        links: [
          { label: 'GitHub', href: 'https://github.com/SneakyAnimeow/linux-inside-godot-template' },
        ],
      },
      {
        id: 'caine-mod',
        name: 'CAINE — Autonomiczny mod Fabric',
        eyebrow: 'Java 21 · Ucieleśniony agent LLM',
        year: '2026',
        summary:
          'Autonomiczna postać w Minecraft 1.21.1 (Fabric) napędzana pulą rozgrzanych procesów Gemini CLI, która skanuje teren 3D, rozumuje w pętli, uczy się umiejętności i buduje struktury.',
        highlights: [
          'Utrzymuje pulę wstępnie uruchomionych procesów Gemini CLI eliminując opóźnienia zimnego startu, zasilając rekurencyjną pętlę Observe-Think-Act mapowaną na ponad 30 typowanych rekordów Action.',
          'Wyposażony w trwałą pamięć długoterminową w SQLite, silnik uczenia proceduralnych umiejętności, skaner otoczenia w promieniu 8 bloków oraz integracje z Baritone i Litematica.',
        ],
        stack: ['Java 21', 'Fabric API', 'Gemini CLI', 'SQLite', 'Baritone', 'Gradle'],
        links: [
          { label: 'GitHub', href: 'https://github.com/SneakyAnimeow/caine-fabric-mod' },
        ],
      },
      {
        id: 'antlr-tests',
        name: 'Laboratorium języków i parserów ANTLR4',
        eyebrow: 'C# · Frontendy kompilatorów i gramatyki',
        year: '2023',
        summary:
          'Eksperymenty z gramatykami i parserami w ANTLR4 oraz C# obejmujące dialekty TinyC i autorskie języki eksperymentalne (NekoScript, OwOLang).',
        highlights: [
          'Praktyczna eksploracja lekserów, drzew AST i semantyki języków w C# — stanowiąca naturalne zaplecze dla komercyjnych narzędzi ANTLR4 parsujących aplikacje Angular 7 pod wizualizacje 2D/3D/VR/AR.',
        ],
        stack: ['C#', 'ANTLR4', 'Gramatyki', 'Narzędzia AST'],
        links: [
          { label: 'GitHub', href: 'https://github.com/SneakyAnimeow/AntlrTests' },
        ],
      },
    ],
    moreTitle: 'Dodatkowe projekty warte uwagi',
    moreRepos: [
      {
        name: 'Noted & jnoted',
        summary:
          'Ta sama aplikacja full-stack do notatek zaimplementowana w dwóch ekosystemach: w .NET 7 + Angular + MS SQL Server oraz przeniesiona 1:1 do Javy 17 + Spring Boot.',
        stack: ['.NET 7', 'Java 17', 'Spring Boot', 'Angular'],
        links: [
          { label: 'Noted (.NET)', href: 'https://github.com/SneakyAnimeow/Noted' },
          { label: 'jnoted (Java)', href: 'https://github.com/SneakyAnimeow/jnoted' },
        ],
      },
      {
        name: 'OverwatchPiano',
        summary:
          'Full-stackowy konwerter MIDI dla Overwatch Workshop z własną bazą utworów zbudowany w React, .NET Core i Microsoft SQL Server.',
        stack: ['React', '.NET Core', 'SQL Server', 'MIDI'],
        links: [{ label: 'GitHub', href: 'https://github.com/SneakyAnimeow/OverwatchPiano' }],
      },
      {
        name: 'Airedale CMS',
        summary:
          'Prototyp backendu Headless CMS łączący ASP.NET Core 6, HotChocolate GraphQL, uwierzytelnianie Argon2, EF Core SQLite oraz React/TypeScript.',
        stack: ['.NET 6', 'GraphQL', 'Argon2', 'React / TS'],
        links: [{ label: 'GitHub', href: 'https://github.com/SneakyAnimeow/Airedale' }],
      },
    ],
    viewAllGitHub: 'Zobacz wszystkie 31 repozytoriów na GitHubie',
  },
  skills: {
    eyebrow: 'Kompetencje techniczne',
    title: 'Technologie i narzędzia',
    intro:
      'Swobodna praca w ekosystemach .NET i JVM, wsparta nowoczesnym frontendem w TypeScript, relacyjnymi i pamięciowymi bazami danych oraz dobrymi praktykami bezpieczeństwa i operacji.',
    categories: [
      {
        title: 'Języki i środowiska uruchomieniowe',
        subtitle: 'Główne języki produkcyjne i skryptowe',
        items: ['C#', 'Java (8–21)', 'TypeScript', 'JavaScript', 'SQL', 'Python', 'Lua', 'HTML5', 'CSS3'],
      },
      {
        title: 'Frameworki Backend i Frontend',
        subtitle: 'Web API, SPA, SSR oraz mobilne PWA',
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
        title: 'Dane, AI i narzędzia kompilatorowe',
        subtitle: 'Bazy danych, pipeline’y LLM i analiza kodu',
        items: [
          'PostgreSQL',
          'Microsoft SQL Server',
          'MySQL',
          'SQLite',
          'Redis',
          'Serwery MCP',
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
        title: 'Bezpieczeństwo, Ops i środowisko pracy',
        subtitle: 'Hardenizacja, CI/CD i codzienne narzędzia',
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
    eyebrow: 'Kwalifikacje i języki',
    title: 'Wykształcenie i znajomość języków',
    vocational: {
      title: 'Dyplom zawodowy — Technik informatyk (351203)',
      institution: 'Prywatne Technikum Informatyczne',
      period: '09/2019 – 04/2023',
      eqf: 'Poziom PRK / EQF 5',
      location: 'Bielsko-Biała, Polska',
      details: [
        {
          title: 'Systemy i sprzęt',
          text: 'Administracja Windows i Linux, cyberbezpieczeństwo, diagnostyka, odzyskiwanie danych oraz serwis sprzętu.',
        },
        {
          title: 'Sieci i serwery',
          text: 'Projektowanie i testowanie sieci LAN, okablowanie, urządzenia sieciowe oraz administracja systemami serwerowymi.',
        },
        {
          title: 'Aplikacje webowe i bazy danych',
          text: 'Strukturalne projektowanie i administracja baz SQL, HTML/CSS, CMS oraz publikowanie aplikacji webowych.',
        },
        {
          title: 'Praktyka zawodowa',
          text: 'Organizacja pracy małego zespołu, etyka i kultura komunikacji w projektach IT.',
        },
      ],
    },
    matura: {
      title: 'Świadectwo dojrzałości (Matura)',
      institution: 'OKE w Jaworznie / Prywatne Technikum Informatyczne',
      period: '09/2019 – 07/2023',
      eqf: 'Poziom PRK / EQF 4',
      note: 'Wyróżniające wyniki z języka angielskiego potwierdzające biegłą znajomość na poziomie C1.',
      results: [
        { subject: 'Język angielski', part: 'Egzamin ustny', score: '100%' },
        { subject: 'Język angielski', part: 'Pisemny — rozszerzony', score: '96%' },
        { subject: 'Język angielski', part: 'Pisemny — podstawowy', score: '96%' },
        { subject: 'Język polski', part: 'Egzamin ustny', score: '85%' },
      ],
    },
    languagesTitle: 'Języki obce',
    languagesSubtitle: 'Swobodna komunikacja po polsku i angielsku, aktywna nauka niemieckiego.',
    spokenLanguages: [
      { name: 'Polski', level: 'Ojczysty', note: 'Język ojczysty', fillPercent: 100 },
      { name: 'Angielski', level: 'C1 — Biegły', note: 'Pełna biegłość zawodowa we wszystkich kompetencjach', fillPercent: 92 },
      { name: 'Niemiecki', level: 'A1 — W trakcie nauki', note: 'Aktywna nauka z myślą o pracy w Niemczech', fillPercent: 25 },
    ],
  },
  contact: {
    eyebrow: 'Kontakt',
    title: 'Stwórzmy coś konkretnego.',
    body: 'Jestem obecnie otwarty na role Full-Stack, Backend (.NET / Java) oraz AI Engineer — zdalnie w Europie albo stacjonarnie/hybrydowo w Niemczech. Jeśli rekrutujesz lub chcesz porozmawiać o projekcie, napisz bezpośrednio na poniższy adres.',
    emailLabel: 'Bezpośredni e-mail',
    sendEmail: 'Wyślij wiadomość',
    copyEmail: 'Kopiuj adres',
    copiedEmail: 'Skopiowano do schowka',
    profilesLabel: 'Profile i kod źródłowy',
    availabilityNote: 'Baza: Bielsko-Biała, Polska (CET/CEST) · Obywatelstwo UE · Praca w Niemczech bez pozwolenia na pracę czy sponsoringu wizowego.',
  },
  footer: {
    copyright: '© 2026 Aleksander Kremer',
    privacyNote: 'Lokalnie hostowane fonty · Zero śledzenia i ciasteczek zewnętrznych',
    backToTop: 'Wróć na górę',
  },
};
