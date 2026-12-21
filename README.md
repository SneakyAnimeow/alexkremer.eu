# alexkremer.eu

Personal portfolio website for **Alex Kremer** (**Aleksander Kremer** in Polish),
built with TypeScript and [Vite](https://vite.dev/), and deployed automatically
over FTPS via GitHub Actions.

## Architecture

- **Trilingual static entries:** English (`/`), German (`/de/`), Polish (`/pl/`),
  and a matching `404.html` page, backed by type-checked translation modules in
  `src/i18n/`.
- **Localized contact addresses:** `contact@alexkremer.eu` in English and
  `kontakt@alexkremer.eu` in German and Polish.
- **Typography & color system:** Self-hosted `IBM Plex Sans` (400, 500, 600) and
  `IBM Plex Mono` (400, 500) subsetted to `latin` + `latin-ext` WOFF2, warm-neutral
  light and dark themes driven solely by CSS custom properties, and a single cobalt
  accent.

## Local development

Requires Node.js 22.12 or newer.

```sh
npm install
npm run dev       # start the local dev server
npm run typecheck # verify TypeScript and i18n key parity
npm run build     # typecheck and build static files into dist/
npm run preview   # preview the production build
```

## Deployment

Pushing to `master` or manually running `.github/workflows/deploy.yml` installs
dependencies (`npm ci`), runs `npm run build`, verifies `dist/index.html`, and
uploads `dist/` over FTPS to `/www/`.
