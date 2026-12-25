# Proposal

## Why

**Veradoc** (`https://veradoc.ai`) is a complete self-hosted **Private RAG** platform composed of four repositories (`Veradoc/veradoc-back`, `Veradoc/veradoc-ui`, `Veradoc/veradoc-web`, and `Veradoc/veradoc-telemetry`) combining MinIO event-driven ingestion, LanceDB vector persistence, Ollama local inference/embeddings, FastAPI + LangChain + Tesseract OCR, an Angular 20 portal, one-line Docker Compose CPU/GPU deployment, and Cloudflare Workers KV deployment telemetry. Publishing Veradoc as a flagship **Solid (Product)** entry with its official website CTA, multi-repository links, architecture visuals, and linked deployment documentation brings private RAG engineering into the Liquid Computing catalog under **`AI & RAG`** and **`Architecture`**.

## What Changes

- Add optional `websiteUrl` (`z.string().url().optional()`) to `baseCatalogFields` in `src/content.config.ts`, propagate it on `RawCatalogEntry` / `LabEntry` in `src/lib/catalog-core.ts`, and render a prominent external **`Visit Website ↗`** button in `src/components/CatalogDetailView.astro` (and optional website indicator/link in `LabIndex.tsx` if helpful) whenever an entry declares `websiteUrl`.
- Add a new **Solid (Product)** catalog entry at `src/content/products/veradoc.mdx` (`/products/veradoc`) with `phase: "solid"`, `topics: ["AI & RAG", "Architecture"]`, `websiteUrl: "https://veradoc.ai"`, `repositories` listing all 4 Veradoc repositories (`Backend`, `Portal UI`, `Web & Installer`, `Telemetry`), and `relatedDocs: ["/docs/projects/veradoc/deployment"]`.
- Copy key architecture and interface visuals from `/Users/miguel/git/veradoc/` into `src/assets/products/veradoc/` (`rag-minio.jpg`, `chat-agent.png`, `cloudflare-telemetry.png`) so Astro optimizes them to WebP.
- Add a linked **Project Doc** at `src/content/docs/projects/veradoc/deployment.mdx` (`/docs/projects/veradoc/deployment`, `docKind: "project"`, `projectSlug: "veradoc"`) documenting the one-line installer (`install.sh` / `install.ps1`), Docker Compose CPU and NVIDIA GPU profiles (`docker-base.yml`, `docker-llm.yml`, `docker-llm-gpu.yml`), dynamic `HOST_IP` injection into `env.js`, default credentials, and Cloudflare Workers KV telemetry setup.

## Capabilities

### New Capabilities

_(None — extends existing `lab-content-catalog` capability.)_

### Modified Capabilities

- `lab-content-catalog`: Extend `Frontmatter schema validation at build time` to support an optional `websiteUrl` field on catalog entries and render a safe external official website link on catalog detail pages.

## Impact

- **Schema, Catalog & Components:**
  - `src/content.config.ts` (optional `websiteUrl`)
  - `src/lib/catalog-core.ts` (optional `websiteUrl` on `RawCatalogEntry`)
  - `src/components/CatalogDetailView.astro` (prominent `Visit Website ↗` button in entry header)
  - `tests/catalog.test.mjs` (verify `websiteUrl` and multi-repo `repositories` projection for `veradoc`)
- **Content & Assets:**
  - `src/content/products/veradoc.mdx`
  - `src/content/docs/projects/veradoc/deployment.mdx`
  - `src/assets/products/veradoc/rag-minio.jpg`
  - `src/assets/products/veradoc/chat-agent.png`
  - `src/assets/products/veradoc/cloudflare-telemetry.png`
- **Generated Projections:**
  - Automatically updates `/products`, `/docs` (Project Documentation), Home **Curated Catalog Overview (`LabIndex`)** under `Solid · Products`, `Docs`, `AI & RAG`, and `Architecture`, the **Knowledge Map**, and **Pagefind** search.
