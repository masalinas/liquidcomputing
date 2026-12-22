# Proposal

## Why

The `masalinas/llamad` repository delivers a complete, contract-governed distributed GPU cluster manager for `llama.cpp` (`llama-server` and `rpc-server`), including a FastAPI coordinator + GPU agent, React operator portal, OpenAPI 3.1 / OpenSpec store, and multi-CUDA Docker images, yet it was not yet represented in the `liquidcomputing.io` Products catalog. Publishing a curated **Solid (Product)** entry with its visual walkthrough and per-project deployment guide brings `Llamad` into the lab's **AI & Deep Learning** and **Architecture** knowledge graph.

## What Changes

- Add a curated **Solid (Product)** entry at `src/content/products/llamad.mdx` (`/products/llamad`) in English, tagged under `["AI & Deep Learning", "Architecture"]`, linking to `https://github.com/masalinas/llamad`, featuring the architecture overview image, a Mermaid control-plane diagram, key capabilities, and a 7-screen interface walkthrough.
- Bundle the architecture diagram (`llamad-overview.png`) and 7 portal UI screenshots (`cluster_nodes.png`, `node_form.png`, `models.png`, `deployment_form.png`, `deployments.png`, `presets.png`, `ollama_web_cli.png`) locally under `src/assets/products/llamad/` for build-time Astro WebP optimization.
- Add a per-project **Deployment Guide** at `src/content/docs/projects/llamad/deployment.mdx` (`/docs/projects/llamad/deployment`, `docKind: "project"`, `projectSlug: "llamad"`) covering CUDA driver compatibility (`cuda12.8` vs. `cuda12.4`), `.env` configuration, host-networked Docker Compose profiles (`coordinator` and `agent`), custom image publishing (`publish.sh` and GitHub Actions), bare-metal setup, and operational security boundaries.

## Capabilities

### New Capabilities

_(None — pure curated catalog content and project documentation exercising existing capabilities; `.openspec.yaml` sets `skip_specs: true`.)_

### Modified Capabilities

_(None — all required behaviors are already specified in `lab-content-catalog` and `lab-docs`.)_

## Impact

- **Content**: New product MDX entry under `src/content/products/llamad.mdx` and project documentation under `src/content/docs/projects/llamad/deployment.mdx`.
- **Assets**: 8 local PNG assets under `src/assets/products/llamad/` optimized to WebP at build time by Astro.
- **Generated projections**: Automatically updates `/products`, `/docs`, the Home Lab Index, the Interactive Knowledge Map (bidirectional `Llamad` ↔ `Llamad Deployment Guide` link under `AI & Deep Learning` and `Architecture`), and the Pagefind search index.
