# Design

## Context

`liquidcomputing.io` organizes curated entries by maturity phase (`src/content/products/*.mdx` for Solid Products, `src/content/pocs/*.mdx` for Liquid PoCs) and dynamically projects topics into the Knowledge Map and paginated Curated Catalog Overview without requiring schema or component changes (see `proposal.md` for motivation).

## Goals / Non-Goals

**Goals:**
- Publish `agy-sandbox` under **Solid (Products)** and `poc-agy-sandbox` + `poc-agy-jenkins` under **Liquid (PoCs)** as content-only MDX entries.
- Group all three entries cleanly via shared topics `["Antigravity CLI", "AI & Agents"]` plus explicit cross-links between the base Docker sandbox product and its two downstream PoCs.
- Include concise Mermaid diagrams (lightbox-zoomable) and clean English editorial prose without exposing personal email addresses or real API keys.

**Non-Goals:**
- Creating separate Project Doc pages under `/docs/projects/` (none of the three repos ship compiled PDFs or multi-page doc suites).
- Modifying any Astro layouts, React components, or catalog schemas.

## Decisions

### 1. Three phase-accurate entries grouped by dual topics (`"Antigravity CLI"` + `"AI & Agents"`)
- **Choice:** Author `src/content/products/agy-sandbox.mdx`, `src/content/pocs/poc-agy-sandbox.mdx`, and `src/content/pocs/poc-agy-jenkins.mdx`, all carrying `topics: ["Antigravity CLI", "AI & Agents"]`.
- **Rationale:** Preserves the distinction between the reusable Docker image product (`/products/agy-sandbox`) and the two experimental PoCs (`/pocs/poc-agy-sandbox`, `/pocs/poc-agy-jenkins`), while letting visitors isolate the exact 3-repo suite via `"Antigravity CLI"` or discover them alongside other agent work under `"AI & Agents"`.
- **Alternative considered:** Merging all 3 repos into a single Product entry via `repositories`. Rejected because the two PoCs belong in `/pocs`.

### 2. Bidirectional editorial cross-linking
- **Choice:** Link `/pocs/poc-agy-sandbox` and `/pocs/poc-agy-jenkins` from `/products/agy-sandbox` (and link back to `/products/agy-sandbox` from both PoCs).
- **Rationale:** Makes the dependency from `poc-agy-sandbox` to the `agy-sandbox` image and the CI/CD extension in `poc-agy-jenkins` immediately navigable.

## Risks / Trade-offs

- **[Personal email / real API key placeholders in sample CLI transcripts]** → Sanitize all transcripts to use neutral placeholders (`<GEMINI_API_KEY>`, no personal email) and include the billing note for `GEMINI_API_KEY` auto-pilot mode.
