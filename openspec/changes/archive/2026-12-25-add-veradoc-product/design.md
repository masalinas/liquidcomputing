# Design

## Context

See `proposal.md` for motivation and scope. `CatalogDetailView.astro` and `DocsLayout.astro` already support multi-repository entries via `repositories: [{ label, url, role? }]`, while `baseCatalogFields` in `src/content.config.ts` does not yet have a dedicated field for an official product website (`websiteUrl`).

## Goals / Non-Goals

**Goals:**
- Add optional `websiteUrl` support to catalog entries so products with a live homepage display a crisp **`Visit <host> ↗`** CTA button in `CatalogDetailView.astro` alongside their repository buttons.
- Publish Veradoc as a flagship **Solid (Product)** at `/products/veradoc` under `AI & RAG` and `Architecture`, showcasing its 4-repo architecture, event-driven MinIO + LanceDB + Ollama RAG pipeline, Angular 20 portal, and Cloudflare Workers KV telemetry.
- Bundle key architecture and UI visuals locally in `src/assets/products/veradoc/` for automatic Astro WebP optimization.
- Publish a linked **Project Doc** at `/docs/projects/veradoc/deployment` covering the one-line installer, Docker Compose CPU/GPU profiles, dynamic `env.js` host IP injection, and Cloudflare Workers telemetry setup.

**Non-Goals:**
- Publishing investor pitch decks or private financing PDFs from `veradoc-docs` (out of scope for the open engineering lab).
- Modifying the Knowledge Map or Lab Index layout beyond automatic projection of the new product and doc.

## Decisions

1. **Add optional `websiteUrl` to `baseCatalogFields` and `CatalogDetailView.astro`**
   - **Rationale:** Keeps `websiteUrl` strictly separate from `repositories` (so GitHub links remain clearly labeled as source code while `https://veradoc.ai` renders as a primary filled/accented website CTA with a globe/external icon). Backward-compatible since it is optional.

2. **Use `repositories` with all 4 Veradoc repos**
   - **Rationale:** Reuses the existing multi-repo header rendering in `CatalogDetailView.astro` and `DocsLayout.astro` (`Backend`, `Portal UI`, `Web & Installer`, `Telemetry`), plus shows `4 Repos →` cleanly in `LabIndex`.

3. **Bundle 3 curated visuals (`rag-minio.jpg`, `chat-agent.png`, `cloudflare-telemetry.png`)**
   - **Rationale:** Illustrates the three core pillars of Veradoc (event-driven MinIO+LanceDB+Ollama RAG architecture, private chat experience, and Cloudflare Workers deployment telemetry) while Astro optimizes all images to lightweight WebP.

## Risks / Trade-offs

- **Header button wrapping with 1 website CTA + 4 repo buttons** → Mitigation: Group the website CTA and repository links in a `flex-wrap` container so buttons wrap cleanly across desktop and mobile viewports.
