# Tasks

## 1. Optional Official Website URL Support

- [x] 1.1 Add optional `websiteUrl` (`z.string().url().optional()`) to `baseCatalogFields` in `src/content.config.ts` and `RawCatalogEntry` in `src/lib/catalog-core.ts`, update `src/components/CatalogDetailView.astro` to display a prominent external website CTA button (`target="_blank"`, `rel="noopener noreferrer"`) when `entry.websiteUrl` is present alongside repository buttons, and verify with unit tests in `tests/catalog.test.mjs` (`npm test`) and `ASTRO_TELEMETRY_DISABLED=1 npm run check`.

## 2. Veradoc Visual Assets

- [x] 2.1 Copy `rag-minio.jpg`, `chat-agent.png` from `/Users/miguel/git/veradoc/veradoc-back/media/` and `cloudflare_telemetry.png` from `/Users/miguel/git/veradoc/veradoc-telemetry/images/` into `src/assets/products/veradoc/` (`rag-minio.jpg`, `chat-agent.png`, `cloudflare-telemetry.png`) and verify all three files are valid non-empty images.

## 3. Veradoc Product Page and Linked Deployment Guide

- [x] 3.1 Author `src/content/products/veradoc.mdx` (`phase: "solid"`, `topics: ["AI & RAG", "Architecture"]`, `websiteUrl: "https://veradoc.ai"`, `repositories` with all 4 Veradoc repos, `relatedDocs: ["/docs/projects/veradoc/deployment"]`) covering the private RAG architecture, event-driven MinIO + LanceDB + Ollama pipeline, Angular 20 portal, Cloudflare Workers KV telemetry, and Astro-optimized visuals; verify zero schema errors with `ASTRO_TELEMETRY_DISABLED=1 npm run check`.
- [x] 3.2 Author `src/content/docs/projects/veradoc/deployment.mdx` (`docKind: "project"`, `projectSlug: "veradoc"`, `topics: ["AI & RAG", "Architecture"]`) documenting the one-line installer (`install.sh` / `install.ps1`), Docker Compose CPU and NVIDIA GPU profiles, dynamic `HOST_IP` injection into `env.js`, default credentials, and Cloudflare Workers KV deployment telemetry; verify zero diagnostics with `ASTRO_TELEMETRY_DISABLED=1 npm run check`.

## 4. End-to-End Verification

- [x] 4.1 Run `npm test`, `ASTRO_TELEMETRY_DISABLED=1 npm run check`, and `ASTRO_TELEMETRY_DISABLED=1 npm run build`, and verify `/products/veradoc/index.html` and `/docs/projects/veradoc/deployment/index.html` are generated cleanly with optimized WebP assets, official `https://veradoc.ai` link, all 4 repository links, and presence in `/products`, `/docs`, `dist/index.html`, and Pagefind search.
