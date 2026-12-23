# Design

## Context

See `proposal.md` for motivation and scope. Currently, `baseCatalogFields` in `src/content.config.ts` and `RawCatalogEntry` in `src/lib/catalog-core.ts` model source code with a single optional `repoUrl?: string`, consumed in three UI surfaces:

- `src/components/CatalogDetailView.astro` (entry header button)
- `src/layouts/DocsLayout.astro` (project documentation parent banner)
- `src/components/LabIndex.tsx` (action column of the home Lab Index table)

DeepHealth Pneumonia spans three independent GitHub repositories (`deephealth-pneumonia-model`, `deephealth-pneumonia-api`, `deephealth-pneumonia-ui`), includes local PDF technical documentation (`DeepHealth_Pneuma_v1.0.pdf` and `Presentacion_v1.0.pdf`), and won the Saturdays.AI COVID-19 AI Challenge.

## Goals / Non-Goals

**Goals:**
- Introduce a backwards-compatible `repositories` frontmatter field and normalized projection helper so multi-repo PoCs and Products display all source repositories cleanly across catalog and project docs without duplicating entries or fracturing the Knowledge Map.
- Publish the DeepHealth Pneumonia PoC (`/pocs/deephealth-pneumonia`) and its companion Project Doc (`/docs/projects/deephealth-pneumonia/architecture-and-training`) in neutral open-lab English, accurately reflecting the verified technical documentation and linking all three `masalinas` GitHub repositories plus the Saturdays.AI Medium article.
- Bundle sanitized, build-optimized visual assets (UI prediction screenshots and TensorBoard accuracy/cross-entropy curves) under `src/assets/pocs/deephealth-pneumonia/` without external hotlinking or leaking infrastructure details.

**Non-Goals:**
- Migrating existing single-repo entries off `repoUrl`.
- Adding a separate Awards/Competition collection or personal bio section (recognition is framed neutrally as a project milestone within the PoC entry).
- Modifying the Knowledge Map graph topology or adding new top-level navigation tabs.

## Decisions

### 1. Backwards-compatible `repositories` schema + normalized helper
- **Decision:** Add optional `repositories: z.array(z.object({ label: z.string().min(1), url: z.string().url(), role: z.string().min(1).optional() })).default([])` to `baseCatalogFields` in `src/content.config.ts`, keep `repoUrl: z.string().url().optional()`, and expose a normalized `resolvedRepositories` list (or `getEntryRepositories(entry)` helper) in `src/lib/catalog-core.ts`.
  - Precedence: if `repositories.length > 0`, use `repositories`; else if `repoUrl` is defined, synthesize `[{ label: 'GitHub', url: repoUrl }]`; else `[]`.
- **Rationale:** Zero breakage for existing entries and tests, clean single source of truth for all three UI consumers, and type-safe build-time validation via Zod.
- **Alternatives considered:**
  - Replacing `repoUrl` with `repositories` across all entries: unnecessary churn and breaking change for existing single-repo entries.
  - Keeping only `repoUrl` and burying extra repos in MDX prose: hides the multi-repo structure from the detail header, docs banner, and Lab Index.

### 2. UI rendering across the three repository consumers
- **Decision:**
  - `CatalogDetailView.astro`: When normalized repositories has length 1, preserve the existing single `View Source on GitHub` CTA button. When length > 1, render a wrapped flex row of compact labeled GitHub pill buttons (e.g., `Model & Docs`, `Backend API`, `Web UI`) with GitHub icon, external indicator, and `target="_blank" rel="noopener noreferrer"`.
  - `DocsLayout.astro`: In the `parentEntry` project-doc banner, render the single `GitHub Repo ↗` link when length is 1, or compact labeled links for each repository when length > 1 (`flex-wrap`).
  - `LabIndex.tsx`: In the table's action column, render `GitHub ↗` when length is 1, and `<N> Repos →` (linking to `entry.route` so the user inspects all labeled repos on the detail page without crowding the table cell) when length > 1.
- **Rationale:** Keeps the dense home table scannable while exposing every repository directly on both the PoC detail page and its project documentation page.

### 3. Content split between PoC entry and Project Documentation
- **Decision:**
  - `src/content/pocs/deephealth-pneumonia.mdx` (`phase: "liquid"`, `topics: ["AI & Deep Learning"]`, `status: "stable"`, `featured: true`): Concise problem framing (rapid COVID-19 chest X-ray screening complementing PCR bottlenecks), neutral Saturdays.AI COVID-19 AI Challenge winner highlight with links to `https://saturdays.ai` and the official Medium article, Mermaid end-to-end architecture diagram (`Angular 8 UI -> IBM LoopBack API -> Node/Python Bridge -> TensorFlow Inception v3`), three-repository breakdown, UI prediction visual showcase, and key engineering trade-offs.
  - `src/content/docs/projects/deephealth-pneumonia/architecture-and-training.mdx` (`docKind: "project"`, `projectSlug: "deephealth-pneumonia"`, `topics: ["AI & Deep Learning"]`, `order: 1`): Deep technical reference covering the Guangzhou pediatric CXR dataset (5,863 raw -> 4,086 balanced across 3 classes), `dataset_preprocesor.py` and `retrain.py` transfer learning hyperparameters on Inception v3, TensorBoard accuracy (~83% train / ~78% val) and cross-entropy loss curves, 3-class sample inference outputs, and PM2 (`AWS EC2 t2.micro`) to Kubernetes/GKE microservice scaling topology.
- **Rationale:** Matches the established dual-layer pattern used by `Llamad` (`/products/llamad` + `/docs/projects/llamad/deployment`) and `Keycloak Token Exchange`, keeping the PoC scannable and the technical deep-dive structured under `/docs`.

### 4. Local visual asset extraction and sanitization
- **Decision:** Extract clean PNG/JPEG figures from `/home/miguel/git/deephealth-pneumonia-model/DeepHealth_Pneuma_v1.0.pdf` (specifically the TensorBoard training/validation accuracy & cross-entropy charts from pages 14–15 and the clean Angular UI X-ray + probability bar chart prediction examples from pages 18–19, cropped to exclude personal/company headers) into `src/assets/pocs/deephealth-pneumonia/`. Explicitly exclude page 20's AWS EC2 console screenshot (which displays an account/instance IP) and page 21's generic GKE diagram (which references unrelated `Mefasa` service names — replace that topology with an accurate Mermaid diagram).
- **Rationale:** Satisfies `lab-content-catalog`'s bundled-image requirement while avoiding PII/infrastructure leakage and inaccurate diagram labels.

## Risks / Trade-offs

- **[PDF screenshot resolution / cropping artifacts]** → Render PDF pages at high DPI (e.g., 200–300 DPI via `pdftoppm` / Python Pillow) and visually inspect every cropped asset before committing.
- **[Header wrapping with 3 repository pills on narrow viewports]** → Use `flex-wrap` with compact pill padding in `CatalogDetailView.astro` and `DocsLayout.astro` so mobile and desktop headers stay aligned without horizontal overflow.
- **[Editorial drift toward personal CV tone]** → Keep all Saturdays.AI competition copy in third-person neutral lab voice (focusing on the PoC milestone and public Medium write-up rather than personal biography) and strip personal/legacy org headers from cropped UI screenshots.
