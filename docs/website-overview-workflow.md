# Website Overview Workflow

A reusable, read-only workflow for auditing this portfolio website. It works with **any AI coding agent** (OpenCode, Claude Code, Codex, Cursor, etc.), is wired into **OpenCode** as a one-command multi-agent workflow, and has a **GitHub Actions** workflow for automated checks.

## What it produces

One merged Markdown overview with these sections:

1. Website at a glance
2. Tech stack
3. Pages and routes
4. Home page sections
5. Content map
6. SEO, accessibility, and assets
7. Testing, CI, and deployment
8. Suggested next steps (max 5, prioritized)
9. Agent run notes (which specialists ran, failures/skips)

## Roles

| Role | Responsibility | OpenCode agent |
| --- | --- | --- |
| Orchestrator | Launch specialists in parallel, wait, merge, verify conflicts | `website-overview-orchestrator` |
| Content & structure | Pages/routes, home sections, content data map, assets | `website-overview-content` |
| SEO & accessibility | Metadata, OG/Twitter, JSON-LD, sitemap/robots, headings, alt text, a11y | `website-overview-seo` |
| Quality & deployment | Stack/config, tests, CI, hosting, safe command checks | `website-overview-quality` |
| Single-agent fallback | Does all of the above in one pass | `website-overview` |

## Steps

### 1. Choose a mode

- **OpenCode parallel mode (recommended):** run `/website-overview` in a session. The command selects `website-overview-orchestrator`, which launches the three specialists at the same time and merges their reports. Add a focus if wanted: `/website-overview focus on accessibility and CI`.
- **OpenCode single-agent mode:** ask for the `website-overview` subagent, or use the prompt in [Single-agent prompt](#single-agent-prompt).
- **Any other AI tool:** if it supports parallel subagents/tasks, launch the three specialist prompts in [Specialist prompts](#specialist-prompts) concurrently. If it does not, open three separate sessions/tabs, paste one specialist prompt into each, then paste all three results into the [Merger prompt](#merger-prompt). You can also use the single-agent prompt in one session.

### 2. Launch specialists in parallel

Give each specialist the repository root as context. Do not run them one after another — parallel runs are the point.

### 3. Merge the reports

The orchestrator (or you, via the merger prompt) combines the three reports into the canonical format. Rules:

- Cite file paths for every claim; never invent facts.
- Deduplicate repeated findings.
- If two reports disagree, check the repository files and use the verified answer.
- Report command results as `pass`, `fail`, or `skipped`; never present a skipped check as passing.
- Keep the report concise and skimmable.

### 4. Optional deterministic checks

If the owner wants verification alongside the overview, run these safe, read-only commands:

```bash
npm run typecheck
npm run lint
npm run test:unit
```

Do not run builds, installs, link checks, or E2E tests as part of a read-only overview unless explicitly asked.

### 5. Save or act on the report

The overview agents never write files. If the owner wants a copy saved, create it in a separate step (for example `docs/website-overview-report.md`) after the review. Pick the top next steps and open follow-up tasks.

## Specialist prompts

Copy these into separate parallel subagents or sessions.

### Content & structure prompt

```text
You are the content & structure specialist for a read-only website overview of this repository.

Inspect README.md, package.json, next.config.ts, wrangler.toml, CNAME, all routes under src/app/, src/components/Shell.tsx, all files in src/data/, src/app/page.tsx, and public/ assets.

Return concise Markdown with these sections:
1. Website at a glance — owner, purpose, live URL, stack, deployment.
2. Pages and routes — /, /cv/, every actual /work/<slug>/ from src/data/caseStudies.ts, and 404.
3. Home page sections — ordered list with #anchor IDs and which data drives each.
4. Content map — where each content type lives so the owner knows which file to edit.
5. Assets and content notes — notable assets and any verifiable missing/unused/inconsistent items.
6. Suggested next steps (content only) — at most 3, grounded in files.

Rules: stay strictly read-only; never edit files; cite file paths; do not guess.
```

### SEO & accessibility prompt

```text
You are the SEO & accessibility specialist for a read-only website overview of this repository.

Inspect src/app/layout.tsx, per-page metadata in src/app/work/[slug]/page.tsx, src/app/cv/page.tsx, src/app/not-found.tsx, src/app/sitemap.ts, src/app/robots.ts, src/app/page.tsx, src/components/Shell.tsx, src/components/ProjectVisual.tsx, public/ assets, and tests/e2e/seo-and-smoke.spec.ts.

Return concise Markdown with these sections:
1. SEO and metadata — title, description, canonical, OG/Twitter, JSON-LD, sitemap, robots, and verifiable gaps.
2. Accessibility — skip link, landmarks, headings, alt text, labels/ARIA, and verifiable risks (do not claim axe was run unless you ran it).
3. Assets and performance notes — observable image/loading/metadata details.
4. Suggested next steps (SEO/a11y only) — at most 3, prioritized and grounded in files.

Rules: stay strictly read-only; never edit files; cite file paths and line context; do not guess.
```

### Quality & deployment prompt

```text
You are the quality, testing & deployment specialist for a read-only website overview of this repository.

Inspect package.json, next.config.ts, tsconfig.json, eslint.config.mjs, tailwind.config.ts, postcss.config.mjs, vitest.config.mts, playwright.config.ts, tests/unit/portfolio.test.ts, tests/e2e/seo-and-smoke.spec.ts, scripts/check-links.mjs, scripts/serve-out.mjs, .github/workflows/ci.yml, wrangler.toml, CNAME, and README.md.

Optionally run only these safe read-only checks if reasonably fast: npm run typecheck, npm run lint, npm run test:unit. Do not run builds, installs, link checks, or E2E tests; do not fix anything.

Return concise Markdown with these sections:
1. Tech stack — framework, language, styling, dependencies, static export settings.
2. Testing and verification — what unit/E2E tests cover and any gaps or stale-looking expectations.
3. CI and deployment — CI triggers/steps, deploy target/worker/domains, release flow.
4. Command results — each command attempted and pass/fail/skipped (with key error if failed).
5. Suggested next steps (quality/deploy only) — at most 3, grounded in files.

Rules: stay strictly read-only; never edit files; cite file paths; never mark a skipped check as passing.
```

### Single-agent prompt

```text
Give me a complete, read-only website overview of this repository.

Inspect README.md, package.json, next.config.ts, wrangler.toml, CNAME, src/app/ routes (home, /cv, /work/[slug], not-found, sitemap, robots), src/data/*, src/app/page.tsx, src/components/Shell.tsx, src/components/ProjectVisual.tsx, src/app/globals.css, src/app/layout.tsx metadata/JSON-LD, public/ assets, tests/, scripts/, and .github/workflows/ci.yml.

Return concise Markdown with:
1. Website at a glance
2. Tech stack
3. Pages and routes (list actual /work/<slug>/ from src/data/caseStudies.ts)
4. Home page sections (ordered, with #anchor IDs)
5. Content map (which file to edit for each content type)
6. SEO, accessibility, and assets
7. Testing, CI, and deployment
8. Suggested next steps (max 5, prioritized)

Rules: strictly read-only — never create/edit/delete files or run mutating commands. Cite file paths for every claim. You may optionally run npm run typecheck, npm run lint, or npm run test:unit if fast, and must report results honestly (pass/fail/skipped).
```

### Merger prompt

```text
You are the website overview orchestrator. Merge the three specialist reports below into one concise Markdown report with these sections:
1. Website at a glance
2. Tech stack
3. Pages and routes
4. Home page sections
5. Content map
6. SEO, accessibility, and assets
7. Testing, CI, and deployment
8. Suggested next steps (at most 5, deduplicated, prioritized)
9. Agent run notes (completed/failed/skipped per specialist)

Rules: stay read-only; keep concrete file references; if reports conflict, verify against the repository and use the verified answer; do not invent facts; preserve pass/fail/skipped status for any command results. If a specialist report is missing, say so.

Content report:
<paste>

SEO & accessibility report:
<paste>

Quality & deployment report:
<paste>
```

## OpenCode usage

- Run `/website-overview` (optionally with focus text) from the TUI.
- Files are auto-discovered from `.opencode/agents/` and `.opencode/commands/`; config changes reload live. Use `/reload` if a command does not appear.
- The orchestrator can only launch `website-overview-*` subagents and cannot edit files or run shell commands. The specialists are read-only; only `quality` may run `npm run typecheck`, `npm run lint`, and `npm run test:unit`.
- For a single-agent overview, ask the primary agent: "Use the website-overview subagent to give me a website overview."

## GitHub Actions workflow

`.github/workflows/website-overview.yml` runs automatically on pushes to `main` and can be triggered manually from **Actions → Website Overview → Run workflow** (with an option to skip Playwright E2E). It runs three jobs in parallel:

| Job | Checks |
| --- | --- |
| Content & unit | `npm run test:unit` |
| SEO, accessibility & E2E | `npm run build` + Playwright `npm run test:e2e` (SEO, axe critical accessibility, mobile overflow) |
| Quality & deploy config | `npm run typecheck`, `npm run lint`, `npm run check:links` |

A final **Overview summary** job writes a pass/fail table to the workflow run summary and fails the run if any check failed. The GitHub workflow verifies deterministic checks; for the narrative multi-agent overview, run `/website-overview` locally or follow this document with any AI agent.
