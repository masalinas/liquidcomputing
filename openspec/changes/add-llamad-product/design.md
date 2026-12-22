# Design

## Context

See `proposal.md` for motivation and scope. The portal already supports build-optimized local images under `src/assets/` with `.prose-lab img` framing (`src/styles/global.css`), Mermaid diagrams, and automatic bidirectional cross-linking between catalog entries and per-project docs (`projectSlug === entry.slug` in `src/lib/catalog-core.ts`).

## Goals / Non-Goals

**Goals:**
- Present `Llamad` as a flagship **Solid (Product)** with full visual clarity (architecture infographic + 7 operator portal screenshots) while keeping page payload small via Astro WebP image optimization.
- Separate product overview/storytelling (`/products/llamad`) from detailed operational deployment instructions (`/docs/projects/llamad/deployment`) using the portal's existing per-project docs architecture.
- Integrate cleanly into existing Knowledge Map topics (`AI & Deep Learning`, `Architecture`) without introducing unnecessary topic fragmentation.

**Non-Goals:**
- Adding a JavaScript lightbox or carousel component for screenshots.
- Changing any Astro layouts, styles, content schemas, or OpenSpec main specs.
- Duplicating the full OpenAPI 3.1.0 reference or PDF manual inside the portal (linked via the source repository instead).

## Decisions

### 1. Local Astro-optimized assets for all 8 PNG visuals (`src/assets/products/llamad/`)
- **Decision**: Vendor `llamad-overview.png` and all 7 UI screenshots (`cluster_nodes.png`, `node_form.png`, `models.png`, `deployment_form.png`, `deployments.png`, `presets.png`, `ollama_web_cli.png`) into `src/assets/products/llamad/` and embed them via standard relative Markdown image links (`../../assets/products/llamad/*.png`).
- **Rationale**: Reuses the existing `lab-content-catalog` local image optimization contract, compressing ~1.4 MB of source PNGs into ~315 kB total of WebP images served locally from `/_astro/` with intrinsic `width`/`height` attributes and zero external runtime dependencies.
- **Alternatives considered**:
  - Hotlinking `raw.githubusercontent.com`: breaks if upstream paths move and serves unoptimized PNGs.
  - Multi-column thumbnail grid: makes dense dashboard UI screenshots harder to read compared to full-width section-labeled images in the `max-w-4xl` article column.

### 2. Per-project deployment guide (`docKind: "project"`, `projectSlug: "llamad"`)
- **Decision**: Place operational deployment documentation at `src/content/docs/projects/llamad/deployment.mdx` instead of a generic topic guide.
- **Rationale**: Docker Compose profiles (`--profile coordinator` / `--profile agent`), `.env` keys (`DOCKERHUB_NAMESPACE`, `AGENT_TOKEN`, `LLAMAD_SERVER_TAG`), `publish.sh`, and `llamad-agent`/`llamad-coordinator` CLI flags are specific to operating `Llamad`. Matching `projectSlug: "llamad"` automatically renders the parent Product banner and GitHub Repo link in `DocsLayout.astro`.

### 3. Reuse existing `AI & Deep Learning` and `Architecture` topics
- **Decision**: Tag both the product entry and deployment doc under `["AI & Deep Learning", "Architecture"]`.
- **Rationale**: Connects `Llamad` directly to existing Knowledge Map clusters (`AI & Deep Learning` previously had only Vapor ideas), strengthening cross-phase graph connectivity.

## Risks / Trade-offs

- **[Upstream UI/deploy drift]** → Because screenshots and `.env` / Compose instructions are curated locally, major UI or Compose changes in `masalinas/llamad` will require refreshing the local PNGs and `deployment.mdx`. Acceptable trade-off for self-contained static delivery and fast WebP assets.
- **[Page length with 8 full-width images]** → Grouping the 7 screenshots under descriptive `###` headings with Astro's default `loading="lazy"` keeps initial load lightweight while preserving readability.
