# Repository guide for AI agents

This repository is the personal portfolio website for Ashraful Islam Tanzil: a Next.js 15 static export deployed to Cloudflare Workers Static Assets at https://aitanzil.me.

## Website overview workflow

Use this workflow whenever the owner asks for a **website overview**, site audit, or content/SEO/deployment summary.

- **Full workflow and copy-paste prompt templates:** [`docs/website-overview-workflow.md`](./docs/website-overview-workflow.md)
- **OpenCode one-command run:** `/website-overview` (runs `.opencode/agents/website-overview-orchestrator.md`, which launches three specialist subagents in parallel)
- **OpenCode single-agent run:** `website-overview` agent in `.opencode/agents/website-overview.md`
- **Specialist subagents:** `website-overview-content`, `website-overview-seo`, `website-overview-quality`
- **CI overview workflow:** `.github/workflows/website-overview.yml` (runs content/unit, SEO/E2E, and quality/link checks in parallel on push to `main` or manually via **Actions → Website Overview → Run workflow**)

### Steps for any AI agent

1. **Read-only rule:** do not create, edit, or delete files, and do not run mutating commands.
2. **Single-agent mode:** follow the "Single agent" prompt in `docs/website-overview-workflow.md`.
3. **Parallel mode:** run the three specialist role prompts (content, SEO & accessibility, quality & deployment) concurrently — as subagents if your tool supports them, otherwise in separate sessions/tabs.
4. **Merge:** combine the three outputs into one report using the canonical format in the workflow doc. Cite file paths, deduplicate, verify conflicts against the repo, and report any failed/skipped checks honestly.
5. **Checks are optional:** safe commands are `npm run typecheck`, `npm run lint`, `npm run test:unit`. Do not run builds, installs, or E2E tests as part of a read-only overview unless the owner explicitly asks.

## Project facts

- **Framework:** Next.js 15 App Router, static export (`output: "export"`, `trailingSlash: true`, `images.unoptimized: true`) to `out/`
- **Styling:** Tailwind CSS with global styles in `src/app/globals.css`
- **Content:** typed data files in `src/data/` (`profile.ts`, `links.ts`, `caseStudies.ts`, `projects.ts`, `skills.ts`, `education.ts`)
- **Pages:** `/` (`src/app/page.tsx`), `/cv/` (`src/app/cv/page.tsx`), `/work/[slug]/` (`src/app/work/[slug]/page.tsx`), `not-found.tsx`, plus `sitemap.ts` and `robots.ts`
- **Testing:** Vitest (`tests/unit/`) and Playwright (`tests/e2e/`, serves `out/` via `scripts/serve-out.mjs`)
- **Deployment:** Cloudflare Worker `portfolio2`, custom domains `aitanzil.me` and `www.aitanzil.me`
- **Package manager:** npm (Node 22 in CI, lockfile present)

## Guardrails

- Keep changes consistent with existing structure, naming, and style.
- Never commit secrets or edit `.dev.vars*`, `.env*`, keys, or certificates.
- Preserve unrelated user work; inspect before modifying or deleting files.
