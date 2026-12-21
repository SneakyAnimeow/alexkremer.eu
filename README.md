# alexkremer.eu

Placeholder website for Alex Kremer, built with [Vite](https://vite.dev/) and
deployed automatically over FTPS via GitHub Actions.

## Local development

Requires Node.js 22.12 or newer.

```sh
npm install
npm run dev      # start the local dev server
npm run build    # build static files into dist/
npm run preview  # preview the production build
```

## Deployment

Pushing to `master` or manually running the **Build and deploy** workflow
(`.github/workflows/deploy.yml`) does the following:

1. Installs dependencies and builds the frontend into `dist/`.
2. Uploads the contents of `dist/` to the configured web root over FTPS.

Each deploy replaces the contents of the remote web root.

The workflow requires these repository Actions secrets:

| Secret | Value |
| --- | --- |
| `FTP_SERVER` | FTP server hostname |
| `FTP_USERNAME` | FTP account username |
| `FTP_PASSWORD` | FTP account password |

The FTP port is configured in the workflow. Keep connection details and
credentials out of the repository.
