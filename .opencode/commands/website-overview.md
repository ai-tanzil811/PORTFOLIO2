---
description: Run the parallel multi-agent website overview (content, SEO/accessibility, quality/deployment)
agent: website-overview-orchestrator
---

Run the full website overview workflow for this repository.

Launch these specialist subagents in parallel in the same step:
- `website-overview-content`
- `website-overview-seo`
- `website-overview-quality`

Wait for all three, then merge their reports into the standard Website Overview format (Website at a glance, Tech stack, Pages and routes, Home page sections, Content map, SEO/accessibility/assets, Testing/CI/deployment, Suggested next steps, Agent run notes). Stay read-only.

Optional focus or extra instructions from the owner:
$ARGUMENTS
