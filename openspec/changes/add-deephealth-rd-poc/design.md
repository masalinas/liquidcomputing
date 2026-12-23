# Design

## Context

See `proposal.md` for motivation and scope. Multi-repository catalog entries (`repositories` frontmatter field) and multi-repo project documentation banners are already implemented and validated in `src/content.config.ts`, `src/lib/catalog-core.ts`, `src/components/CatalogDetailView.astro`, `src/layouts/DocsLayout.astro`, and `src/components/LabIndex.tsx`.

Technical details for DeepHealth RD were inspected directly from the local source repositories (`/home/miguel/git/deephealth-rd-api` and `/home/miguel/git/deephealth-rd-ui`) and the user-provided sample fundus image (`/home/miguel/temp/Caso-3.2-RDP-Color-copia.webp`):
- **Model & inference (`trained-model/label_image.py`, `output_labels.txt`):** Retrained TensorFlow **Inception v3** frozen graph (`output_graph.pb`) resizing retinal fundus images bilinearly to `299x299` (`mean=0, std=255`) and predicting 5 classes (`no_dr`, `mild`, `moderate`, `severe`, `proliferative`).
- **Backend API (`common/models/retinopathy.js`, `server/datasources.json`, `server/model-config.json`):** Node.js + **IBM LoopBack 3** with `loopback-component-storage` (`./server/storage`) exposing `POST /api/containers/temp/upload` and `GET /api/Retinopathies/predict?imageName=...`, spawning `python3 ./trained-model/label_image.py` via `child_process.exec`, parsing stdout into JSON probabilities, and deleting the uploaded temporary file (`fs.unlink`).
- **Frontend UI (`src/app/app.component.ts`, `src/app/app.component.html`):** **Angular 7** + **Angular Material** (`mat-grid-list`, `mat-progress-spinner`, `angular-material-fileupload`) + **Chart.js 2.8 (`ng2-charts`)** + generated LoopBack SDK (`RetinopathyApi`) rendering the uploaded fundus photograph side-by-side with a 5-bar probability chart.

## Goals / Non-Goals

**Goals:**
- Publish **DeepHealth RD** (`/pocs/deephealth-rd`) and its companion project documentation (`/docs/projects/deephealth-rd/architecture-and-training`) strictly grounded in verified repository behavior (never fabricating unverified accuracy figures or dataset sizes).
- Connect DeepHealth RD and DeepHealth Pneumonia bidirectionally in prose so visitors see how the 5-class Diabetic Retinopathy blueprint evolved into the 3-class Chest X-Ray Pneumonia PoC.
- Bundle the sample Proliferative Diabetic Retinopathy retinal fundus photograph locally under `src/assets/pocs/deephealth-rd/fundus-proliferative-dr.webp`.

**Non-Goals:**
- Modifying catalog schemas, UI components, or Knowledge Map edge logic.
- Fabricating training curves, accuracy percentages, or PDF screenshots that do not exist for `deephealth-rd-model`.

## Decisions

### 1. Grounded technical scope without unverified training metrics
- **Decision:** Document every verified component from the source code (5-class severity scale `0`–`4`, `299x299` TensorFlow Inception v3 inference graph `Placeholder -> final_result`, LoopBack `Container` + `Retinopathy` REST flow with `fs.unlink` cleanup, Angular 7 Material + Chart.js integration) and explicitly avoid inventing training dataset counts or validation accuracy percentages not present in the inspected repositories.
- **Rationale:** Preserves high engineering credibility in Liquid Computing and keeps every documented fact verifiable against the source repositories.

### 2. Bidirectional lineage cross-links in MDX prose
- **Decision:** Link from `/pocs/deephealth-rd` forward to `/pocs/deephealth-pneumonia` (and vice versa in `deephealth-pneumonia.mdx` and its project doc) using standard relative Markdown links rather than adding a new frontmatter relation field.
- **Rationale:** Zero schema/UI overhead while clearly capturing the shared architectural lineage between the two medical imaging PoCs under `AI & Deep Learning`.

### 3. Local retinal fundus asset bundling
- **Decision:** Copy `/home/miguel/temp/Caso-3.2-RDP-Color-copia.webp` into `src/assets/pocs/deephealth-rd/fundus-proliferative-dr.webp` and reference it via relative Markdown image paths from both the PoC entry (`../../assets/pocs/deephealth-rd/fundus-proliferative-dr.webp`) and the Project Doc (`../../../../assets/pocs/deephealth-rd/fundus-proliferative-dr.webp`).
- **Rationale:** Satisfies `lab-content-catalog`'s bundled-image requirement so Astro optimizes and serves the retinal fundus photograph statically from the site itself.

## Risks / Trade-offs

- **[Missing PDF or UI screenshots for RD]** → Use the high-resolution Proliferative DR fundus photograph alongside accurate Mermaid sequence/architecture diagrams derived directly from `app.component.ts`, `retinopathy.js`, and `label_image.py`.
- **[Real-world security/performance caveats visible in `retinopathy.js`]** → Highlight them constructively in the **Key Engineering Trade-offs** section (cold-start TensorFlow graph reload per request via `child_process.exec`, and the need for strict filename validation / `execFile` argument arrays outside PoC scope).
