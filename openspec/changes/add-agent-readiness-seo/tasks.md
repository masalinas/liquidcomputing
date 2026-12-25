# Tasks

## 1. Core SEO & Agent Serialization Helpers + Unit Tests

- [x] 1.1 Create `src/lib/seo-core.ts` with pure helpers for XML sitemap generation (`buildSitemapXml`), `llms.txt` and `llms-full.txt` formatting (`buildLlmsTxt`, `buildLlmsFullTxt`), MDX-to-Markdown normalization (`stripMdxForAgents`, `buildMarkdownMirror`), and Schema.org JSON-LD builders (`buildWebsiteJsonLd`, `buildSoftwareJsonLd`, `buildTechArticleJsonLd`, `buildBreadcrumbJsonLd`, `serializeJsonLd`), and add unit tests in `tests/seo-core.test.mjs`; verify all tests pass with `npm test`.

## 2. Static Crawler, Sitemap, Social Card & Agent Discovery Files

- [x] 2.1 Add `public/robots.txt` declaring `User-agent: *`, `Allow: /`, `Content-Signal: ai-train=yes, search=yes, ai-input=yes`, and `Sitemap: https://liquidcomputing.io/sitemap.xml`, and generate the default 1200×630 branded social card image at `public/og-default.png`; verify both files exist and `public/og-default.png` is a valid 1200×630 PNG (`file`).
- [x] 2.2 Create `src/pages/sitemap.xml.ts`, `src/pages/llms.txt.ts`, and `src/pages/llms-full.txt.ts` static endpoints sourcing routes and content from `getLabData()` and Astro content collections; verify zero type errors with `ASTRO_TELEMETRY_DISABLED=1 npm run check`.

## 3. Static Markdown Mirrors for Entries and Docs

- [x] 3.1 Create static Markdown mirror endpoints `src/pages/ideas/[slug].md.ts`, `src/pages/pocs/[slug].md.ts`, `src/pages/products/[slug].md.ts`, and `src/pages/docs/[...slug].md.ts` using `buildMarkdownMirror` and `stripMdxForAgents`; verify zero type errors with `ASTRO_TELEMETRY_DISABLED=1 npm run check`.

## 4. Schema.org JSON-LD, Open Graph / Twitter Cards & Alternate Links

- [x] 4.1 Update `src/layouts/BaseLayout.astro` to accept optional `ogImage`, `ogImageAlt`, `ogType`, `jsonLd`, and `markdownAlternate` props, emitting complete Open Graph (`og:site_name`, `og:image`, `og:image:alt`), Twitter Card (`twitter:card`, `twitter:title`, `twitter:description`, `twitter:image`), `<script type="application/ld+json">`, and `<link rel="alternate" type="text/markdown">` tags.
- [x] 4.2 Wire page-specific JSON-LD (`WebSite` + `Person`, `SoftwareSourceCode`, `TechArticle`, `BreadcrumbList`), hero-image `ogImage` resolution, and `.md` alternate URLs in `src/pages/index.astro`, `src/components/CatalogDetailView.astro`, `src/layouts/DocsLayout.astro`, and section hub pages; verify zero diagnostics with `ASTRO_TELEMETRY_DISABLED=1 npm run check`.

## 5. End-to-End Build Verification

- [x] 5.1 Run `npm test`, `ASTRO_TELEMETRY_DISABLED=1 npm run check`, and `ASTRO_TELEMETRY_DISABLED=1 npm run build`, and verify `dist/robots.txt`, `dist/sitemap.xml`, `dist/llms.txt`, `dist/llms-full.txt`, `dist/og-default.png`, sample `.md` mirrors (e.g., `dist/products/docketeer.md`, `dist/docs/projects/docketeer/architecture-and-delivery.md`), and rendered HTML metadata (`application/ld+json`, `og:image`, `twitter:card`, `type="text/markdown"`) are generated cleanly without affecting Pagefind indexing.
