# Tasks

## 1. Multi-Repository Catalog Schema & Projection

- [x] 1.1 Extend `baseCatalogFields` in `src/content.config.ts` with optional `repositories` (`{ label, url, role? }[]`) while preserving `repoUrl`, and verify Astro content types sync cleanly with `XDG_CONFIG_HOME=/tmp ASTRO_TELEMETRY_DISABLED=1 npm run check`.
- [x] 1.2 Add `CatalogRepository` typing and a `getEntryRepositories` normalization helper in `src/lib/catalog-core.ts` (re-exported from `src/lib/catalog.ts`) with unit test coverage in `tests/catalog.test.mjs` covering single `repoUrl`, multi-repo `repositories`, and empty repository cases; verify `npm test` passes.

## 2. Multi-Repository UI Surfaces

- [x] 2.1 Update `src/components/CatalogDetailView.astro` to render a single `View Source on GitHub` button when an entry resolves to one repository and wrapped labeled GitHub links (`rel="noopener noreferrer"`) when it resolves to multiple repositories; verify `npm run check` passes without type errors.
- [x] 2.2 Update `src/layouts/DocsLayout.astro` so the project documentation parent banner renders labeled external links for all resolved parent repositories (preserving the single `GitHub Repo ↗` layout for single-repo parents); verify `npm run check` passes.
- [x] 2.3 Update `src/components/LabIndex.tsx` so multi-repo entries display a compact repository indicator (e.g., `3 Repos →` linking to the entry detail page) while single-repo entries retain `GitHub ↗`; verify `npm run check` passes.

## 3. Visual Assets & DeepHealth Pneumonia Content

- [x] 3.1 Extract and crop clean, non-sensitive visual assets from `/home/miguel/git/deephealth-pneumonia-model/DeepHealth_Pneuma_v1.0.pdf` (UI prediction charts for healthy/bacterial/viral cases and TensorBoard accuracy/cross-entropy curves, excluding EC2/IP and legacy org banners) into `src/assets/pocs/deephealth-pneumonia/`; visually inspect every saved image to confirm legibility and zero sensitive information.
- [x] 3.2 Author the Liquid PoC entry `src/content/pocs/deephealth-pneumonia.mdx` (`phase: "liquid"`, `topics: ["AI & Deep Learning"]`, `status: "stable"`, `featured: true`, `repositories` for `masalinas/deephealth-pneumonia-model`, `masalinas/deephealth-pneumonia-api`, and `masalinas/deephealth-pneumonia-ui`, neutral Saturdays.AI COVID-19 AI Challenge winner highlight with links to `https://saturdays.ai` and the Medium article, Mermaid end-to-end architecture diagram, embedded UI prediction visuals, and `relatedDocs` pointing to the project doc); verify frontmatter schema validation passes with `npm run check`.
- [x] 3.3 Author the companion Project Documentation page `src/content/docs/projects/deephealth-pneumonia/architecture-and-training.mdx` (`docKind: "project"`, `projectSlug: "deephealth-pneumonia"`, `topics: ["AI & Deep Learning"]`, `order: 1`) detailing dataset balancing (5,863 raw -> 4,086 balanced), Inception v3 transfer learning (`dataset_preprocesor.py` and `retrain.py`), TensorBoard accuracy (~83% train / ~78% val) and loss curves, LoopBack + Node/Python bridge + Angular 8 microservice architecture, and PM2/AWS `t2.micro` to Kubernetes/GKE scaling topology; verify `npm run check` passes.

## 4. End-to-End Integration Verification

- [x] 4.1 Run `npm test`, `XDG_CONFIG_HOME=/tmp ASTRO_TELEMETRY_DISABLED=1 npm run check`, and `XDG_CONFIG_HOME=/tmp ASTRO_TELEMETRY_DISABLED=1 npm run build`, confirming the static build and Pagefind index succeed with zero errors and that generated HTML for `/pocs/deephealth-pneumonia` and `/docs/projects/deephealth-pneumonia/architecture-and-training` includes all three `masalinas` GitHub repository links, the Saturdays.AI Medium link, and locally bundled image assets.
