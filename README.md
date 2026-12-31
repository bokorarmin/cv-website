# cv-website

The site behind [bokorarmin.com](https://bokorarmin.com): a Next.js app exported
as static HTML, in English (`/`), Hungarian (`/hu/`), German (`/de/`) and French (`/fr/`).

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # static site in dist/
pnpm preview    # serve dist/
pnpm lint && pnpm typecheck
```

## Where to edit

- `src/i18n/locales/*.json`: all text, including page titles and descriptions
- `src/data/`: skills, technologies per job, contact details
- `src/cv/cvContent.ts`: the content of the downloadable PDF
- `src/app/globals.css`: colors for the light and dark theme
- `src/lib/seo.ts`: metadata, hreflang and structured data

Netlify builds with `netlify.toml`.
