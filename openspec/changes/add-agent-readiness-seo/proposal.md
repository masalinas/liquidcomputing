# Proposal

## Why

An audit of `liquidcomputing.io` with `agentready.md` identified high-value machine-readability and SEO gaps: the static site currently lacks `robots.txt` (with `Content-Signal` directives), `sitemap.xml`, `llms.txt` / `llms-full.txt`, Schema.org JSON-LD structured data, complete Open Graph / Twitter metadata (`og:image`, `og:site_name`, `twitter:card`), and clean Markdown mirrors for AI agents. Adding these build-time static outputs makes the Liquid Computing catalog and documentation immediately discoverable and reliably consumable by both search engines and LLM/agent clients on GitHub Pages with zero runtime overhead.

## What Changes

- Add `public/robots.txt` allowing crawlers, referencing `https://liquidcomputing.io/sitemap.xml`, and declaring `Content-Signal` directives (`ai-train=yes, search=yes, ai-input=yes` as the open-lab default, easily configurable in one line).
- Add a build-time `src/pages/sitemap.xml.ts` static endpoint that lists all static portal pages (home, hubs, legal, ideas, PoCs, products, and docs) with canonical `https://liquidcomputing.io` URLs.
- Add build-time `src/pages/llms.txt.ts` and `src/pages/llms-full.txt.ts` static endpoints generated from the catalog (`getLabData()` and content collections), providing both a structured index and a full consolidated Markdown corpus for agents.
- Add Schema.org JSON-LD (`<script type="application/ld+json">`) emission via `BaseLayout.astro` and pure helper builders: `WebSite` + `Person` on the homepage, `SoftwareSourceCode` on Products and PoCs, `TechArticle` on Ideas and Docs, and `BreadcrumbList` on detail/doc pages.
- Complete Open Graph and Twitter Card metadata in `BaseLayout.astro` (`og:site_name`, `og:image`, `og:image:alt`, `twitter:card`, `twitter:title`, `twitter:description`, `twitter:image`) backed by a default static social preview image (`public/og-default.png`, 1200×630) and per-page hero image overrides when available.
- Add build-time static Markdown mirrors (`.md`) for every Idea, PoC, Product, and Docs page (e.g., `/products/docketeer.md`, `/docs/projects/docketeer/architecture-and-delivery.md`), expose `<link rel="alternate" type="text/markdown" href="...">` in `<head>`, and link those `.md` endpoints from `llms.txt`.

## Capabilities

### New Capabilities
- `agent-readiness-seo`: Machine-readable discovery, structured metadata, and static AI-agent consumption endpoints (`robots.txt` with `Content-Signal`, `sitemap.xml`, `llms.txt`, `llms-full.txt`, JSON-LD Schema.org, complete Open Graph / Twitter Cards, and static `.md` alternate mirrors).

### Modified Capabilities
- *(None — existing catalog, docs, canvas, search, and deployment requirements remain unchanged.)*

## Impact

- **New static asset & endpoints:** `public/robots.txt`, `public/og-default.png`, `src/pages/sitemap.xml.ts`, `src/pages/llms.txt.ts`, `src/pages/llms-full.txt.ts`, and static Markdown mirror endpoints under `src/pages/`.
- **New pure metadata/serialization module:** `src/lib/seo-core.ts` (unit-tested with `node:test`) for JSON-LD builders, sitemap XML generation, `llms.txt` formatting, and MDX-to-clean-Markdown normalization.
- **Updated layouts & detail views:** `src/layouts/BaseLayout.astro`, `src/layouts/DocsLayout.astro`, `src/components/CatalogDetailView.astro`, `src/pages/index.astro`, and hub pages to supply page-specific JSON-LD, Open Graph image, and alternate Markdown link props.
- **Zero new runtime dependencies:** Pure Astro static endpoints and TypeScript helpers compatible with GitHub Pages static hosting.
