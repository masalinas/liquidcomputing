# Design

## Context

`liquidcomputing` stores **Solid** product entries under `src/content/products/<slug>.mdx` with locally bundled screenshots in `src/assets/products/<slug>/`. Every embedded image inside `.prose-lab` automatically gets WebP optimization via `astro:assets` and click-to-zoom via `MediaLightbox`.

## Decisions

- **Catalog placement:** `src/content/products/miniclaude-tui.mdx` (`phase: "solid"`, `status: "stable"`, `topics: ["AI & Agents"]`, `featured: true`, `repoUrl: "https://github.com/masalinas/miniclaude-tui"`).
- **Screenshot bundling:** Copy `images/tui.png` to `src/assets/products/miniclaude-tui/tui.png` and import via `astro:assets` `<Image />`.
- **Sanitized configuration:** Keep all provider API keys as explicit placeholders (`<OPENROUTER_API_KEY>`, `<LITE_LLM_API_KEY>`, `<ANTHROPIC_API_KEY>`) and never inspect or copy the local `.env` file.
- **No spec delta (`skip_specs: true`):** Uses existing `lab-content-catalog` product schema and rendering pipeline with zero code changes.
