import type { SiteContent } from './types';

export const pl: SiteContent = {
  locale: 'pl',
  htmlLang: 'pl',
  path: '/pl/',
  name: 'Aleksander Kremer',
  email: 'kontakt@alexkremer.eu',
  meta: {
    title: 'Aleksander Kremer — Full-stack software developer (.NET, Java i AI)',
    description:
      'Aleksander Kremer — programista full-stack specjalizujący się w .NET, Javie, TypeScript, modernizacji systemów enterprise i praktycznych narzędziach AI. Dostępny zdalnie i stacjonarnie w Niemczech.',
    ogTitle: 'Aleksander Kremer — Full-stack software developer',
    ogDescription:
      'Pięć lat modernizacji backendów .NET i Java, produkcyjnych pipeline’ów AI oraz otwartych narzędzi deweloperskich.',
  },
  nav: {
    skipToContent: 'Przejdź do głównej treści',
    work: 'Projekty',
    experience: 'Doświadczenie',
    stack: 'Stack',
    education: 'Wykształcenie',
    contact: 'Kontakt',
    languageLabel: 'Język',
    themeToLight: 'Przełącz na jasny motyw',
    themeToDark: 'Przełącz na ciemny motyw',
    menuOpen: 'Otwórz menu',
    menuClose: 'Zamknij menu',
  },
  hero: {
    kicker: 'Full-stack software developer · .NET, Java i AI',
    lead: 'Buduję i modernizuję backendy w .NET oraz Javie, aplikacje webowe w TypeScript i praktyczne narzędzia AI. Przez ostatnie pięć lat aktualizowałem wieloletnie systemy enterprise, wdrażałem serwery MCP i pipeline’y LLM oraz rozwijałem biblioteki open source. Mieszkam w Bielsku-Białej — dostępny do pracy zdalnej i stacjonarnej w Niemczech.',
    emailCta: 'Napisz e-mail',
    copyEmail: 'Kopiuj adres',
    copiedEmail: 'Skopiowano',
    facts: [
      { label: 'Główny stack', value: 'C# / .NET 10, Java 21, TypeScript, React, Angular' },
      { label: 'Lokalizacja', value: 'Bielsko-Biała, Polska (CET / CEST)' },
      { label: 'Dostępność', value: 'Zdalnie w Europie lub na miejscu w Niemczech' },
      { label: 'Języki', value: 'Polski (ojczysty), Angielski (C1), Niemiecki (A1)' },
    ],
  },
  work: {
    index: '01',
    title: 'Wybrane projekty',
    note: 'Systemy open source, opublikowane biblioteki i narzędzia z HireMeOrganisation oraz SneakyAnimeow.',
    caseStudy: {
      meta: '2026 · Autor i maintainer · AGPL-3.0 · 5 repozytoriów',
      title: 'HireMe',
      subtitle: 'Self-hosted platforma AI do śledzenia aplikacji i generowania dopasowanych CV.',
      summary:
        'Pracodawcy odsiewają kandydatów przy użyciu automatycznych systemów ATS. Zaprojektowałem i napisałem HireMe od podstaw w pięciu repozytoriach — łącząc API .NET 10, dwuetapowy generator CV z eksportem PDF przez headless Chromium, skrzynki IMAP, aplikację webową w React 19, instalowalną PWA na iOS/Androida oraz automatyczne wydania Docker multi-arch.',
      facts: [
        { value: '5 repozytoriów', label: 'Backend, web SPA, mobile PWA, wydania, strona' },
        { value: '.NET 10 + React 19', label: 'Typowany klient OpenAPI-TS i EF Core 10' },
        { value: 'EN · DE · PL', label: 'Sprawdzane przez TypeScript tłumaczenia' },
        { value: 'amd64 / arm64', label: 'Jednokontenerowy obraz Kestrel w Dockerze' },
      ],
      tabsLabel: 'Architektura HireMe',
      tabs: [
        {
          id: 'ai-pipeline',
          label: 'Pipeline AI',
          headline: 'Dwuetapowe generowanie Architekt → Builder i wieloturowe narzędzia',
          points: [
            'Większy model „Architekt” przekształca profil kandydata i ofertę pracy w strukturalny blueprint JSON; szybszy model „Builder” renderuje samodzielny dokument A4 HTML i CSS eksportowany do PDF przez Microsoft.Playwright.',
            'Obsługuje API zgodne z OpenAI (OpenAI, OpenRouter, Ollama, LiteLLM), OpenCode Go (formaty OpenAI i Anthropic) z 10 wirtualnymi narzędziami w zakresie przestrzeni oraz lokalne CLI Antigravity agy.',
            'Pobiera ogłoszenia z linków (HTML, JSON-LD i fallback Playwright z ochroną SSRF), zrzutów ekranu ze schowka i plików PDF/TXT/ZIP (PdfPig) oraz udostępnia czat AI do edycji profilu z cofaniem zmian.',
          ],
          stack: 'Playwright Chromium · Narzędzia OpenCode Go · PdfPig · Hangfire · PDF A4',
        },
        {
          id: 'backend',
          label: 'Backend',
          headline: 'API .NET 10, skrzynki IMAP w MailKit i DI generowane przy kompilacji',
          points: [
            'Oparty na .NET 10, ASP.NET Core, PostgreSQL, automatycznych migracjach EF Core 10 przy starcie oraz zadaniach w tle Hangfire dla generowania CV i synchronizacji skrzynek.',
            'Każda przestrzeń kandydata otrzymuje unikalny alias +token, synchronizowany po IMAP przez MailKit, deduplikowany po Message-Id i automatycznie łączony ze śledzonymi aplikacjami.',
            'Zabezpieczony hashowaniem Argon2, tokenami JWT podpisanymi RSA (BouncyCastle), szyfrowaniem AES-256-GCM, opcjonalnym Cloudflare Turnstile, rolami Owner/Mod/Op i produkcyjnym DIAutowire.',
          ],
          stack: '.NET 10 · ASP.NET Core · PostgreSQL · EF Core 10 · MailKit · Argon2 · DIAutowire',
        },
        {
          id: 'clients',
          label: 'Web i PWA',
          headline: 'Panel webowy React 19 oraz dedykowana instalowalna aplikacja PWA',
          points: [
            'Frontend webowy w React 19, TypeScript, Vite 8, Material UI v9, Zustand i automatycznie generowanym typowanym kliencie Axios z @hey-api/openapi-ts.',
            'HireMe Mobile działa jako instalowalna aplikacja PWA na iOS i Androida (vite-plugin-pwa) z przełączaniem wielu serwerów, powłoką offline, funkcją Quick Capture i Android Web Share Target z LinkedIn i Indeed.',
            'Wczytuje konfigurację uruchomieniową z generowanego przez serwer GET /config.js, dzięki czemu jeden obraz kontenera działa na dowolnym hoście bez przebudowy.',
          ],
          stack: 'React 19 · TypeScript · Vite 8 · Material UI v9 · Zustand · OpenAPI-TS · PWA',
        },
        {
          id: 'releases',
          label: 'Wydania',
          headline: 'Automatyczne obrazy Multi-Arch na GHCR i single-origin Kestrel',
          points: [
            'Osobne repozytorium wydań spina wspólne budowanie backendu i frontendu, łączone tagi wersji oraz publikację obrazów linux/amd64 i linux/arm64 w GHCR.',
            'Kestrel serwuje SPA, API, /config.js i /healthz z jednego kontenera w zestawie z Docker Compose dla PostgreSQL oraz opcjonalnym profilem Caddy TLS.',
          ],
          stack: 'GitHub Actions · Docker multi-arch · GHCR · Kestrel · Caddy · PostgreSQL 17',
        },
      ],
      primaryLinks: [
        { label: 'Strona projektu', href: 'https://hiremeorganisation.github.io/' },
        { label: 'Organizacja', href: 'https://github.com/HireMeOrganisation' },
      ],
      reposLabel: 'Repozytoria',
      repoLinks: [
        { label: 'HireMe-Backend', href: 'https://github.com/HireMeOrganisation/HireMe-Backend' },
        { label: 'HireMe-Frontend', href: 'https://github.com/HireMeOrganisation/HireMe-Frontend' },
        { label: 'HireMe-Mobile', href: 'https://github.com/HireMeOrganisation/HireMe-Mobile' },
        { label: 'HireMe (Wydania)', href: 'https://github.com/HireMeOrganisation/HireMe' },
      ],
    },
    projects: [
      {
        id: 'diautowire',
        meta: '2026 · Autor · C#, Roslyn Source Generators, NuGet v1.1.0',
        title: 'DIAutowire',
        summary:
          'Generator kodu C# Roslyn do automatycznej rejestracji Dependency Injection w .NET podczas kompilacji, bez narzutu refleksji.',
        outcome:
          'Opublikowany na NuGet (1 199+ pobrań w 8 wydaniach). Generuje interfejsy IClassName z dziedziczeniem dokumentacji XML, usługi kluczowane oraz priorytetowe hooki [Autorun]; używany produkcyjnie w HireMe-Backend.',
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
          'Eksperyment uruchamiający prawdziwą maszynę wirtualną Alpine Linux x86 wewnątrz sceny 3D w silniku Godot 4.',
        outcome:
          'Osadza libnode przez Microsoft.JavaScript.NodeApi w wątku tła C#, uruchamia emulator v86 i renderuje wyjście szeregowe w autorskim emulatorze terminala VT100/ANSI na monitorach 3D z automatycznym bundlowaniem MSBuild + Bun.',
        links: [{ label: 'GitHub', href: 'https://github.com/SneakyAnimeow/linux-inside-godot-template' }],
      },
      {
        id: 'caine-mod',
        meta: '2026 · Autor · Java 21, Fabric API, Gemini CLI, SQLite',
        title: 'CAINE Fabric Mod',
        summary:
          'Autonomiczna postać w Minecraft 1.21.1 napędzana pulą rozgrzanych procesów Gemini CLI z percepcją otoczenia i trwałą pamięcią.',
        outcome:
          'Eliminuje opóźnienia zimnego startu przez pulę workerów stdin, realizuje rekurencyjną pętlę Observe–Think–Act w oparciu o ponad 30 typowanych rekordów Action, zapisuje wiedzę i umiejętności w SQLite oraz integruje Baritone i Litematica.',
        links: [{ label: 'GitHub', href: 'https://github.com/SneakyAnimeow/caine-fabric-mod' }],
      },
      {
        id: 'antlr-tests',
        meta: '2023 · Autor · C#, ANTLR4, Gramatyki i AST',
        title: 'Laboratorium języków i parserów ANTLR4',
        summary:
          'Własne gramatyki lekserów i parserów w ANTLR4 oraz C# dla dialektów TinyC i języków eksperymentalnych (NekoScript, OwOLang).',
        outcome:
          'Bezpośrednio wsparło moje komercyjne narzędzia ANTLR4 parsujące kod Angulara 7 na potrzeby wizualizacji komponentów w 2D/3D/VR/AR w Centrum Inżynieryjnym.',
        links: [{ label: 'GitHub', href: 'https://github.com/SneakyAnimeow/AntlrTests' }],
      },
      {
        id: 'noted-jnoted',
        meta: '2023 · Autor · .NET 7, Java 17, Spring Boot, Angular, SQL Server',
        title: 'Noted & jnoted',
        summary:
          'Full-stackowa aplikacja do notatek napisana w .NET 7 + Angular + SQL Server i przeniesiona 1:1 do Javy 17 + Spring Boot.',
        outcome:
          'Pokazuje pełną swobodę w obu ekosystemach backendowych obok wcześniejszych projektów, takich jak OverwatchPiano (React, .NET Core, SQL Server) oraz Airedale CMS (.NET 6, HotChocolate GraphQL, Argon2).',
        links: [
          { label: 'Noted (.NET)', href: 'https://github.com/SneakyAnimeow/Noted' },
          { label: 'jnoted (Java)', href: 'https://github.com/SneakyAnimeow/jnoted' },
        ],
      },
    ],
    archiveNote:
      'Pozostałe warte uwagi repozytoria to OverwatchPiano (konwerter MIDI w React + .NET Core) oraz Airedale (CMS w ASP.NET Core + HotChocolate GraphQL).',
    archiveLinkLabel: 'Zobacz wszystkie 31 repozytoriów na GitHubie',
  },
  experience: {
    index: '02',
    title: 'Doświadczenie',
    note: 'Pięć lat komercyjnego programowania oraz dwie praktyki w software house’ach.',
    filterAll: 'Wszystkie (6)',
    filterCommercial: 'Komercyjne (4)',
    filterInternships: 'Praktyki (2)',
    entries: [
      {
        id: 'centrum-inzynieryjne',
        period: '09/2023–08/2026',
        duration: '3 lata',
        location: 'Bielsko-Biała, Polska',
        type: 'commercial',
        role: 'Junior Full Stack Developer',
        company: 'Centrum Inżynieryjne',
        summary:
          'Rozwój i modernizacja aplikacji enterprise, funkcje AI, narzędzia deweloperskie oparte na parserach, działania DevSecOps oraz mentoring techniczny.',
        highlights: [
          {
            label: 'AI i projekty produktowe',
            text: 'Zbudowanie ImageViewer z integracją Nano Banana przez Gemini Enterprise i AI Studio; wdrożenie własnych serwerów Model Context Protocol (MCP) łączących modele LLM z zewnętrznymi danymi; integracja ChatGPT w aplikacji Gantt; uruchomienie panelu Strażnik Mocy w React i Material UI.',
          },
          {
            label: 'Modernizacja systemu (Gantt.pl)',
            text: 'Migracja backendu enterprise z .NET 3 do .NET 8; przepisanie autoryzacji na silnik regułowy; stworzenie zautomatyzowanego narzędzia i18n w Javie / LibreTranslate dla ponad 2 000 fraz; wdrożenie Server-Side Rendering (SSR).',
          },
          {
            label: 'Integracja przemysłowa',
            text: 'Stworzenie dedykowanego pluginu dla zenon COPA-DATA rozszerzającego interoperacyjność systemu.',
          },
          {
            label: 'Tooling i bezpieczeństwo',
            text: 'Budowa parserów ANTLR4 dla Angulara 7 oraz Spatial Visualizera mapującego komponenty Angular w 2D, 3D, VR i AR; skany bezpieczeństwa w Burp Suite i konfiguracja serwerów DevSecOps.',
          },
          {
            label: 'Mentoring',
            text: 'Prowadzenie praktyk technicznych obejmujących pluginy Minecraft, backendy Bun.js, aplikacje webowe i tworzenie gier.',
          },
        ],
        stack: 'C# · .NET 8 · ASP.NET Core · EF Core · Java · IKVM · Angular · React · MUI · TypeScript · PostgreSQL · Redis · ANTLR4 · MCP · Burp Suite',
      },
      {
        id: 'i3p',
        period: '10/2022–12/2022',
        duration: '3 miesiące',
        location: 'Bielsko-Biała, Polska',
        type: 'commercial',
        role: 'C# Developer',
        company: 'i3P sp. z o.o.',
        summary: 'Modernizacja oprogramowania serwerowego dla systemów łączności radiowej i rozszerzanie funkcji urządzeń.',
        highlights: [
          { text: 'Refaktoryzacja starszej bazy kodu i implementacja nowych funkcji w Pablo Server.' },
          { text: 'Rozszerzenie możliwości cyfrowych radiotelefonów Hytera HP7xx oraz HP6xx.' },
          { text: 'Wsparcie wdrożeń i bieżącego utrzymania w oparciu o .NET 7 i SQLite.' },
        ],
        stack: 'C# · .NET 7 · SQLite · Radiotelefony Hytera',
      },
      {
        id: 'zybel',
        period: '10/2021–12/2021',
        duration: '3 miesiące',
        location: 'Polska',
        type: 'commercial',
        role: 'Java / C# Developer',
        company: 'Zybel sp. z o.o.',
        summary: 'Budowa sklepu e-commerce dla X-Nation.org oraz szybka migracja bezpieczeństwa po wykryciu Log4j.',
        highlights: [
          { text: 'Stworzenie platformy e-commerce do sprzedaży gadżetów i dóbr cyfrowych w sieci X-Nation.org.' },
          { text: 'Rozpoczęcie prac w Javie 16 + Spring Boot, a następnie pełna migracja systemu na .NET 6, ASP.NET Core i SQL Server w celu wyeliminowania krytycznej podatności Log4j.' },
        ],
        stack: 'Java 16 · Spring Boot · C# · .NET 6 · ASP.NET Core · SQL Server',
      },
      {
        id: 'selleo',
        period: '10/2021',
        duration: '1 miesiąc',
        location: 'Bielsko-Biała, Polska',
        type: 'internship',
        role: 'Praktykant — Software Development',
        company: 'Selleo Web & Mobile',
        summary: 'Praktyki w software housie obejmujące komercyjne procesy wytwarzania oprogramowania, pracę zespołową i standardy jakości kodu.',
        highlights: [],
        stack: 'Aplikacje webowe · Praktyki software house · Git',
      },
      {
        id: 'rekord',
        period: '06/2021',
        duration: '1 miesiąc',
        location: 'Bielsko-Biała, Polska',
        type: 'internship',
        role: 'Praktykant — Full-Stack Developer',
        company: 'Rekord Systemy Informatyczne',
        summary:
          'Wieloplatformowy Osobisty Kalendarz z Powiadomieniami łączący backend .NET 5 / ASP.NET Core / SQL Server z frontendem w Angularze oraz klientem desktopowym Java 15 + JavaFX.',
        highlights: [],
        stack: '.NET 5 · ASP.NET Core · Angular · Java 15 · JavaFX · SQL Server',
      },
      {
        id: 'it-chebetex',
        period: '06/2020–02/2021',
        duration: '9 miesięcy',
        location: 'Polska',
        type: 'commercial',
        role: 'Java Developer',
        company: 'IT-CHEBETEX · Patryk Chebes',
        summary: 'Autorskie pluginy serwerowe, zabezpieczenia sieciowe i infrastruktura Maven dla MinecraftPolska.Net.',
        highlights: [
          { text: 'Tworzenie i utrzymanie dedykowanych pluginów Java oraz rozszerzeń dla sieci MinecraftPolska.Net.' },
          { text: 'Wdrażanie zabezpieczeń przed atakami, administracja serwerami Linux oraz utrzymanie repozytorium Reposilite Maven.' },
          { text: 'Praca z Javą 8, 11 i 15 w integracji z bazami Redis, MySQL i SQLite.' },
        ],
        stack: 'Java 8 / 11 / 15 · Redis · MySQL · SQLite · Reposilite · Linux',
      },
    ],
  },
  stack: {
    index: '03',
    title: 'Stack technologiczny',
    note: 'Języki, frameworki i narzędzia wykorzystywane w codziennej pracy.',
    rows: [
      {
        category: 'Języki',
        items: 'C#, Java (8–21), TypeScript, JavaScript, SQL, Python, Lua, HTML5, CSS3',
      },
      {
        category: 'Frameworki',
        items: '.NET (5–10), ASP.NET Core, Entity Framework Core, Spring Boot, React 19, Angular, Material UI, Vite, PWA, SSR, Bootstrap, GraphQL (HotChocolate)',
      },
      {
        category: 'Dane i AI',
        items: 'PostgreSQL, Microsoft SQL Server, MySQL, SQLite, Redis, Model Context Protocol (MCP), API Gemini / OpenAI / Anthropic, Playwright, Hangfire, OpenAPI-TS',
      },
      {
        category: 'Tooling i bezpieczeństwo',
        items: 'Roslyn Source Generators, ANTLR4, IKVM, Burp Suite, Argon2, RSA JWT, DevSecOps, Docker (multi-arch), Git, GitHub Actions, Bitbucket, Maven, Gradle',
      },
      {
        category: 'Środowisko',
        items: 'Linux (Arch, Ubuntu, Debian), Windows, macOS, JetBrains Rider, IntelliJ IDEA, WebStorm, Visual Studio, VS Code, Zed',
      },
    ],
  },
  education: {
    index: '04',
    title: 'Wykształcenie i języki',
    note: 'Kwalifikacje zawodowe oraz znajomość języków obcych.',
    vocational: {
      meta: '09/2019–04/2023 · Poziom PRK / EQF 5 · Bielsko-Biała, Polska',
      title: 'Dyplom zawodowy — Technik informatyk (351203)',
      school: 'Prywatne Technikum Informatyczne',
      summary:
        'Zakres obejmował administrację Windows i Linux, cyberbezpieczeństwo, diagnostykę sprzętu, projektowanie i obsługę sieci LAN oraz systemów serwerowych, strukturalne bazy danych SQL, publikowanie aplikacji webowych i organizację pracy małego zespołu.',
    },
    matura: {
      meta: '09/2019–07/2023 · Poziom PRK / EQF 4',
      title: 'Świadectwo dojrzałości (Matura)',
      school: 'Okręgowa Komisja Egzaminacyjna w Jaworznie / Prywatne Technikum Informatyczne',
      note: 'Wybrane wyniki egzaminów:',
      results: [
        { subject: 'Język angielski', part: 'Ustny', score: '100%' },
        { subject: 'Język angielski', part: 'Pisemny, rozszerzony', score: '96%' },
        { subject: 'Język angielski', part: 'Pisemny, podstawowy', score: '96%' },
        { subject: 'Język polski', part: 'Ustny', score: '85%' },
      ],
    },
    languagesTitle: 'Języki obce',
    languages: [
      { name: 'Polski', level: 'Ojczysty', note: 'Język ojczysty' },
      { name: 'Angielski', level: 'C1', note: 'Biegłość zawodowa w mowie, piśmie i dokumentacji technicznej' },
      { name: 'Niemiecki', level: 'A1', note: 'Aktywna nauka z myślą o pracy i życiu w Niemczech' },
    ],
  },
  contact: {
    index: '05',
    title: 'Kontakt',
    note: 'Bezpośredni e-mail to najszybszy sposób kontaktu.',
    body: 'Jestem dostępny do ról Full-Stack, Backend (.NET / Java) oraz AI Engineer — zdalnie w Europie albo stacjonarnie i hybrydowo w Niemczech. Jeśli rekrutujesz lub chcesz porozmawiać o projekcie, napisz bezpośrednio.',
    copyEmail: 'Kopiuj adres',
    copiedEmail: 'Skopiowano',
    availability: 'Bielsko-Biała, Polska (CET / CEST) · Obywatelstwo UE · Praca w Niemczech bez pozwolenia na pracę ani sponsoringu wizowego.',
    elsewhere: [
      { label: 'GitHub', handle: 'github.com/SneakyAnimeow', href: 'https://github.com/SneakyAnimeow' },
      { label: 'HireMeOrganisation', handle: 'github.com/HireMeOrganisation', href: 'https://github.com/HireMeOrganisation' },
      { label: 'Strona HireMe', handle: 'hiremeorganisation.github.io', href: 'https://hiremeorganisation.github.io/' },
      { label: 'LinkedIn', handle: 'linkedin.com/in/alex-kremer-dev', href: 'https://www.linkedin.com/in/alex-kremer-dev/' },
    ],
  },
  footer: {
    copyright: '© 2026 Aleksander Kremer',
    location: 'Bielsko-Biała, PL',
    updated: 'Aktualizacja: gru 2026',
    colophon: 'Skład: IBM Plex Sans i IBM Plex Mono · TypeScript i Vite',
    backToTop: 'Do góry ↑',
  },
};
