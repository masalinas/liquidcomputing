# Proposal

## Why

The Liquid Computing catalog currently supports only a single `repoUrl` per curated entry, which prevents multi-repository systems from being presented cohesively under one PoC or Product page. Adding **DeepHealth Pneumonia** — a three-repository AI & Deep Learning proof of concept (model, backend API, and web UI) that won the Saturdays.AI COVID-19 AI Challenge — requires first-class multi-repository metadata and rendering across the catalog and project documentation.

## What Changes

- Extend the catalog entry frontmatter schema and projection layer to support an optional `repositories` array (`{ label, url, role? }`) alongside the existing `repoUrl` field (fully backwards-compatible).
- Update the catalog detail header (`CatalogDetailView.astro`), the home Lab Index (`LabIndex.tsx`), and the project documentation banner (`DocsLayout.astro`) to render multiple labeled GitHub repository links when an entry defines `repositories`.
- Add the curated **Liquid (PoC)** entry `/pocs/deephealth-pneumonia` (`src/content/pocs/deephealth-pneumonia.mdx`) under the `AI & Deep Learning` topic with `status: "stable"`, `featured: true`, links to all three `masalinas/deephealth-pneumonia-*` repositories, neutral open-lab recognition of the Saturdays.AI COVID-19 AI Challenge win and official Medium publication, a Mermaid architecture diagram, and locally bundled UI/training visuals.
- Add a companion **Project Documentation** page `/docs/projects/deephealth-pneumonia/architecture-and-training` (`src/content/docs/projects/deephealth-pneumonia/architecture-and-training.mdx`) covering dataset curation and class balancing, Inception v3 transfer learning (`dataset_preprocesor.py` / `retrain.py`), TensorBoard evaluation curves, and the LoopBack + Node/Python bridge + Angular 8 + PM2/GKE microservice deployment architecture.
- Extract and bundle clean, non-sensitive visual assets (UI prediction screenshots and TensorBoard accuracy/cross-entropy curves) from `DeepHealth_Pneuma_v1.0.pdf` into `src/assets/pocs/deephealth-pneumonia/`.

## Capabilities

### New Capabilities

<!-- None: multi-repository support and the new PoC + project doc extend existing catalog and docs capabilities. -->

### Modified Capabilities

- `lab-content-catalog`: Support optional multi-repository metadata (`repositories`) alongside single `repoUrl`, rendering all associated source repository links in catalog detail pages and summarizing multi-repo references cleanly in catalog listings.
- `lab-docs`: Render links to all source repositories associated with a parent PoC or Product in per-project documentation headers when the parent entry defines multiple repositories.

## Impact

- **Schema & core projection:** `src/content.config.ts`, `src/lib/catalog-core.ts`, `src/lib/catalog.ts`, `tests/catalog.test.mjs`
- **UI components & layouts:** `src/components/CatalogDetailView.astro`, `src/components/LabIndex.tsx`, `src/layouts/DocsLayout.astro`
- **Content & assets:** `src/content/pocs/deephealth-pneumonia.mdx`, `src/content/docs/projects/deephealth-pneumonia/architecture-and-training.mdx`, `src/assets/pocs/deephealth-pneumonia/*`
- **No breaking changes:** Existing entries using `repoUrl` continue to work without modification.
