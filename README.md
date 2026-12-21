# alexkremer.eu

Personal portfolio website for **Alex Kremer** (**Aleksander Kremer** in Polish),
built from the ground up with TypeScript and [Vite](https://vite.dev/), and
deployed automatically over FTPS via GitHub Actions.

## Features

- **Trilingual (EN / DE / PL):** Full English (`/`), German (`/de/`), and Polish (`/pl/`)
  static entry points with type-checked translation modules (`src/i18n/`), localized
  metadata/hreflang tags, and instant client-side switching.
- **Localized contact addresses:** `contact@alexkremer.eu` in English and
  `kontakt@alexkremer.eu` in German and Polish.
- **Light & dark themes:** Respects `prefers-color-scheme` with a persisted manual toggle.
- **Privacy-first:** All fonts (`Space Grotesk`, `Inter`, `JetBrains Mono` with `latin-ext`)
  are self-hosted via `@fontsource-variable/*` with zero external requests or tracking.

## Local development

Requires Node.js 22.12 or newer.

```sh
npm install
npm run dev       # start the local dev server
npm run typecheck # verify TypeScript & i18n key parity
npm run build     # typecheck and build static files into dist/
npm run preview   # preview the production build
```

## Deployment

Pushing to `master` or manually running `.github/workflows/deploy.yml` installs
dependencies (`npm ci`), runs `npm run build`, verifies `dist/index.html`, and uploads
`dist/` over FTPS to `/www/`.
