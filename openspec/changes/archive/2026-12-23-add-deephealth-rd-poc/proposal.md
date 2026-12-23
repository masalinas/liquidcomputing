# Proposal

## Why

The Liquid Computing catalog already documents **DeepHealth Pneumonia** (`/pocs/deephealth-pneumonia`), which evolved directly from the foundational **DeepHealth RD** diabetic retinopathy classifier. Publishing **DeepHealth RD** — spanning three GitHub repositories (`deephealth-rd-model`, `deephealth-rd-api`, `deephealth-rd-ui`) — completes the technical lineage of this medical imaging transfer-learning architecture under the `AI & Deep Learning` topic.

## What Changes

- Add the curated **Liquid (PoC)** entry `/pocs/deephealth-rd` (`src/content/pocs/deephealth-rd.mdx`) under `AI & Deep Learning` (`status: "stable"`, `featured: false`) declaring all three `masalinas/deephealth-rd-*` repositories, the 5-level diabetic retinopathy clinical grading scale (`0`–`4`), a Mermaid end-to-end architecture diagram reflecting the actual LoopBack + `label_image.py` + Angular 7 implementation, a locally bundled retinal fundus image, engineering trade-offs, and a forward lineage link to `/pocs/deephealth-pneumonia`.
- Add the companion **Project Documentation** page `/docs/projects/deephealth-rd/architecture-and-training` (`src/content/docs/projects/deephealth-rd/architecture-and-training.mdx`) detailing the 3-repository architecture, 5-class severity scale, TensorFlow Inception v3 `299x299` inference pipeline (`label_image.py`), IBM LoopBack 3 REST contract (`Container` + `Retinopathy`), and Angular 7 + Material + Chart.js client workflow.
- Bundle the user-provided retinal fundus photograph (`/home/miguel/temp/Caso-3.2-RDP-Color-copia.webp`) locally under `src/assets/pocs/deephealth-rd/fundus-proliferative-dr.webp` for static build optimization without external image hotlinking.
- Add concise bidirectional lineage cross-references in `src/content/pocs/deephealth-pneumonia.mdx` and `src/content/docs/projects/deephealth-pneumonia/architecture-and-training.mdx` linking back to `/pocs/deephealth-rd` as the foundational architecture from which DeepHealth Pneumonia evolved.

## Capabilities

### New Capabilities

<!-- None: pure curated content and visual assets leveraging existing multi-repo catalog and docs capabilities (`skip_specs: true` in `.openspec.yaml`). -->

### Modified Capabilities

<!-- None: no spec-level behavior changes. -->

## Impact

- **New content & assets:** `src/content/pocs/deephealth-rd.mdx`, `src/content/docs/projects/deephealth-rd/architecture-and-training.mdx`, `src/assets/pocs/deephealth-rd/fundus-proliferative-dr.webp`
- **Cross-linked content:** `src/content/pocs/deephealth-pneumonia.mdx`, `src/content/docs/projects/deephealth-pneumonia/architecture-and-training.mdx`
- **No code or schema changes:** Reuses the multi-repository `repositories` schema and UI shipped in `2026-12-23-add-deephealth-pneumonia-poc`.
