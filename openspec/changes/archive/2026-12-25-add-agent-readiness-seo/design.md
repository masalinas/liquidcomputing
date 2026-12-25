# Design

## Context

`liquidcomputing.io` is a static Astro 5.12 site (`output: 'static'`, `site: 'https://liquidcomputing.io'`) deployed to GitHub Pages (see `proposal.md` for motivation). Because GitHub Pages serves static files only and does not support custom response headers or server-side HTTP content negotiation (`Accept: text/markdown`), all agent-readiness and SEO artifacts must be emitted as build-time static files and HTML `<head>` metadata.

## Goals / Non-Goals

**Goals:**
- Generate all discovery files (`sitemap.xml`, `llms.txt`, `llms-full.txt`, and `.md` page mirrors) automatically from Astro content collections and `getLabData()` so new entries require zero manual maintenance.
- Keep serialization and schema builders in a pure, framework-free TypeScript module (`src/lib/seo-core.ts`) that is unit-tested with `node:test`.
- Add zero new npm dependencies.
- Keep `Content-Signal` policy in `public/robots.txt` easy to adjust in a single line.

**Non-Goals:**
- Server-side HTTP `Accept: text/markdown` content negotiation on HTML URLs (requires a reverse proxy/edge worker such as Cloudflare in front of GitHub Pages).
- Refactoring inline `style=` CSS variable attributes or redesigning the interactive `HomeLabExplorer` island.

## Decisions

### 1. Pure `src/lib/seo-core.ts` module for serialization and JSON-LD
- **Choice:** Place pure helpers (`buildSitemapXml`, `buildLlmsTxt`, `buildLlmsFullTxt`, `buildMarkdownMirror`, `stripMdxForAgents`, `buildWebsiteJsonLd`, `buildSoftwareJsonLd`, `buildTechArticleJsonLd`, `buildBreadcrumbJsonLd`, `serializeJsonLd`) in `src/lib/seo-core.ts` (parallel to `src/lib/catalog-core.ts`).
- **Rationale:** Matches the repo's established pattern (`catalog-core.ts` tested directly by `node --test tests/*.test.mjs` without needing Astro's runtime), ensures deterministic XML escaping and safe JSON-LD serialization (`</script>` escaping), and guarantees unit test coverage.
- **Alternative considered:** Installing `@astrojs/sitemap` and scattering JSON-LD objects inline across `.astro` files. Rejected because `@astrojs/sitemap` adds a dependency and misses fine-grained control over URLs, while inline JSON-LD cannot be unit-tested cleanly.

### 2. Static `.md` mirror routes via Astro endpoints
- **Choice:** Add four static Astro API routes:
  - `src/pages/ideas/[slug].md.ts` → `/ideas/<slug>.md`
  - `src/pages/pocs/[slug].md.ts` → `/pocs/<slug>.md`
  - `src/pages/products/[slug].md.ts` → `/products/<slug>.md`
  - `src/pages/docs/[...slug].md.ts` → `/docs/<path>.md`
  Each endpoint uses `getCollection(...)` (`entry.body`) and `stripMdxForAgents()` to remove MDX `import` statements and HTML/JSX layout wrappers (like PDF preview `<details>`/`<iframe>` blocks) while preserving headings, links, tables, and fenced code/ASCII diagrams.
- **Rationale:** Gives agents clean, token-efficient Markdown on pure GitHub Pages, works seamlessly with `<link rel="alternate" type="text/markdown">`, and provides the exact static backend needed if Cloudflare is ever placed in front of the domain.
- **Alternative considered:** Only shipping `llms.txt` without `.md` mirrors. Rejected because individual `.md` endpoints allow agents to fetch a single project or guide without downloading the entire corpus.

### 3. Default 1200×630 PNG social card (`public/og-default.png`)
- **Choice:** Generate a crisp, branded dark-theme 1200×630 PNG (`public/og-default.png`) matching the site's visual palette (`#070d19`, `--lc-liquid` cyan, `--lc-solid` emerald) and wire `BaseLayout.astro` to accept optional `ogImage`, `ogImageAlt`, `ogType`, `jsonLd`, and `markdownAlternate` props.
- **Rationale:** Major social platforms (LinkedIn, X, Slack, Discord) ignore SVG for `og:image`; PNG guarantees universal preview rendering. When an entry or doc defines a `heroImage` (Astro `ImageMetadata`), `CatalogDetailView.astro` / `DocsLayout.astro` passes `heroImage.src` resolved against `Astro.site`.

### 4. `robots.txt` with `Content-Signal`
- **Choice:** Ship `public/robots.txt` containing:
  ```text
  User-agent: *
  Allow: /
  Content-Signal: ai-train=yes, search=yes, ai-input=yes

  Sitemap: https://liquidcomputing.io/sitemap.xml
  ```
- **Rationale:** Works natively on GitHub Pages without custom HTTP headers and satisfies both `robots.txt` and `Content-Signal` checks in `agentready.md`. Defaulting to `ai-train=yes` matches the open engineering lab ethos and can be flipped to `ai-train=no` with a single-line edit.

## Risks / Trade-offs

- **[MDX stripping edge cases]** → Some docs embed `<details>`/`<iframe>` PDF cards or JSX image components. Mitigation: `stripMdxForAgents()` strips `import ...` lines, removes `<iframe>` tags, converts/preserves key text and links, and is unit-tested on representative MDX snippets.
- **[Pagefind indexing `.md` files]** → Pagefind only scans `**/*.html` files, so static `.md`, `.txt`, and `.xml` files will not pollute client-side search results. Still verify Pagefind indexed page count during build verification.
- **[Absolute URL resolution in `og:image`]** → Astro's `heroImage.src` may be a root-relative path (`/_astro/...webp`). Mitigation: always resolve `ogImage` through `new URL(ogImage, Astro.site).toString()`.
