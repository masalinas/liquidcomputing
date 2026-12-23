# Tasks

## 1. Visual Assets & DeepHealth RD Content

- [x] 1.1 Copy `/home/miguel/temp/Caso-3.2-RDP-Color-copia.webp` into `src/assets/pocs/deephealth-rd/fundus-proliferative-dr.webp` and verify the file exists and opens cleanly.
- [x] 1.2 Author the Liquid PoC entry `src/content/pocs/deephealth-rd.mdx` (`phase: "liquid"`, `topics: ["AI & Deep Learning"]`, `status: "stable"`, `featured: false`, `repositories` for `masalinas/deephealth-rd-model`, `masalinas/deephealth-rd-api`, and `masalinas/deephealth-rd-ui`, 5-level Diabetic Retinopathy grading scale `0`–`4`, Mermaid end-to-end architecture diagram, embedded retinal fundus photograph, engineering trade-offs grounded in the inspected repos, forward lineage note to `/pocs/deephealth-pneumonia`, and `relatedDocs` pointing to `/docs/projects/deephealth-rd/architecture-and-training`); verify frontmatter schema validation passes with `XDG_CONFIG_HOME=/tmp ASTRO_TELEMETRY_DISABLED=1 npm run check`.
- [x] 1.3 Author the companion Project Documentation page `src/content/docs/projects/deephealth-rd/architecture-and-training.mdx` (`docKind: "project"`, `projectSlug: "deephealth-rd"`, `topics: ["AI & Deep Learning"]`, `order: 1`) detailing the 3-repository architecture, 5-class retinopathy scale, TensorFlow Inception v3 `299x299` inference pipeline (`label_image.py`), IBM LoopBack 3 `Container` + `Retinopathy` REST contract and temp-file cleanup, and Angular 7 + Material + Chart.js request sequence diagram; verify `npm run check` passes.

## 2. Bidirectional Lineage Cross-Links

- [x] 2.1 Add concise lineage cross-references in `src/content/pocs/deephealth-pneumonia.mdx` and `src/content/docs/projects/deephealth-pneumonia/architecture-and-training.mdx` linking to `/pocs/deephealth-rd` as the foundational diabetic retinopathy architecture from which DeepHealth Pneumonia evolved; verify `XDG_CONFIG_HOME=/tmp ASTRO_TELEMETRY_DISABLED=1 npm run check` passes.

## 3. End-to-End Integration Verification

- [x] 3.1 Run `npm test`, `XDG_CONFIG_HOME=/tmp ASTRO_TELEMETRY_DISABLED=1 npm run check`, and `XDG_CONFIG_HOME=/tmp ASTRO_TELEMETRY_DISABLED=1 npm run build`, confirming zero errors and verifying that generated HTML for `/pocs/deephealth-rd`, `/docs/projects/deephealth-rd/architecture-and-training`, and `/pocs/deephealth-pneumonia` includes all three `masalinas/deephealth-rd-*` GitHub links, bidirectional cross-links between both PoCs, and locally optimized WebP assets.
