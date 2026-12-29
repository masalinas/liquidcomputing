# Design

## Context

`liquidcomputing` stores **Liquid PoC** entries under `src/content/pocs/<slug>.mdx` with locally bundled screenshots in `src/assets/pocs/<slug>/` optimized to WebP via `astro:assets` and automatically zoomable via `MediaLightbox`.

## Decisions

- **Catalog placement:** `src/content/pocs/poc-agentic-jira.mdx` (`/pocs/poc-agentic-jira`), `phase: "liquid"`, `status: "stable"`, `featured: true`, `topics: ["Agents & Jira", "Antigravity CLI", "AI & Agents"]`, `repoUrl: "https://github.com/masalinas/poc-agentic-jira"`.
- **9 normalized screenshots:** Copy `docs/images/1_...` through `9_...` to `src/assets/pocs/poc-agentic-jira/01-...` through `09-...` and present them as a numbered 9-step walkthrough with descriptive captions.
- **Privacy hygiene:** Keep the Atlassian MCP server URL (`https://mcp.atlassian.com/v2/mcp`) and generic Jira project key (`KAN` / `KAN-4`), avoiding direct deep links to private Atlassian workspace subdomains unless referencing the public GitHub repository.
- **No spec delta (`skip_specs: true`):** Uses existing `lab-content-catalog` PoC schema with zero code changes.
