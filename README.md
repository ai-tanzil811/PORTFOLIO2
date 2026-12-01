# Ashraful Islam Tanzil Portfolio

Portfolio website for Ashraful Islam Tanzil, built with Next.js 15 and exported as static files (`./out`) for Cloudflare Workers Static Assets.

- Live site: https://aitanzil.me
- Repository: https://github.com/ai-tanzil811/PORTFOLIO2
- Framework: Next.js 15 (App Router static export)
- Testing: Vitest and Playwright

## Overview

The site is configured as a fully static Next.js export in [next.config.ts](./next.config.ts):

- `output: "export"`
- `trailingSlash: true`
- `images: { unoptimized: true }`
- Static output written to `out/`
- Custom domains: `aitanzil.me` and `www.aitanzil.me` (configured on the Cloudflare Worker)

## Local development

```bash
npm ci
npm run dev
```

Open http://localhost:3000/.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Build the static export into `out/` |
| `npm run typecheck` | Run TypeScript type checking |
| `npm run lint` | Run ESLint |
| `npm run check:links` | Check external URLs in `src/` and `README.md` |
| `npm run test:unit` | Run Vitest unit and component tests |
| `npm run test:e2e` | Run Playwright end-to-end tests against `out/` |
| `npm test` | Run unit and end-to-end test suites |

## Repository structure

- `src/app/` — App Router pages (`page.tsx`, `cv/page.tsx`, `work/[slug]/page.tsx`, `not-found.tsx`, `sitemap.ts`, `robots.ts`)
- `src/components/` — Shared layout (`Shell.tsx`) and case-study visual helpers (`ProjectVisual.tsx`)
- `src/data/` — Typed content modules (`profile.ts`, `links.ts`, `caseStudies.ts`, `projects.ts`, `skills.ts`, `education.ts`)
- `public/` — Static assets (`cv.pdf`, `icon.svg`, `favicon.png`, `images/`)
- `scripts/` — Link checker (`check-links.mjs`) and static test server (`serve-out.mjs`)
- `tests/` — Vitest unit tests (`tests/unit/`) and Playwright E2E/SEO checks (`tests/e2e/`)

## Deployment (Cloudflare Workers Static Assets)

Cloudflare Workers Builds deploys the static export when changes are pushed to the production branch, `main`.

- **Worker:** `portfolio2`
- **Build command:** `npm ci && npm run build`
- **Deploy command:** `npx wrangler deploy`
- **Assets directory:** `./out`
- **Worker URL:** https://portfolio2.atanzil223028.workers.dev
- **Custom domains:** https://aitanzil.me and https://www.aitanzil.me

Local preview and manual deployment:

```bash
npm ci
npm run build
npx wrangler dev
npx wrangler deploy
```

To attach the production domains, open **Cloudflare dashboard → Workers & Pages → portfolio2 → Settings → Domains & Routes → Add → Custom domain**, then add `aitanzil.me` and `www.aitanzil.me`. Cloudflare creates the DNS records and certificates automatically, and will offer to replace the existing GitHub Pages A records.

To roll back a deployment, open **Workers & Pages → portfolio2 → Deployments → Rollback**.
