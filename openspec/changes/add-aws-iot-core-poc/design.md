# Design

## Context

See `proposal.md` for motivation and scope. Currently, `liquidcomputing.io` renders curated MDX content inside `.prose-lab` containers (`src/styles/global.css`) with rich styling for headings, code blocks, tables, and Mermaid diagrams, but no dedicated image styling and no `src/assets/` directory yet. All existing catalog entries and docs are authored in English, and `src/lib/catalog-core.ts` automatically wires Knowledge Map nodes/edges and `relatedDocs` links from MDX frontmatter.

## Goals / Non-Goals

**Goals:**
- Bundle and optimize `diagrama_iot.jpeg` locally using Astro's built-in image asset pipeline so the PoC page loads fast and never depends on external GitHub raw URLs.
- Keep `.prose-lab` image presentation consistent with `.mermaid-wrapper` across dark and light themes.
- Separate concrete PoC storytelling (`/pocs/poc-aws-iot-core`) from reusable cloud IoT architecture patterns (`/docs/aws-iot/iot-core-vpc-telemetry`) while linking them bidirectionally.

**Non-Goals:**
- Adding a lightbox/zoom JavaScript library for images.
- Adding per-project multi-page documentation under `src/content/docs/projects/poc-aws-iot-core/` (deliberately deferred in favor of a reusable topic guide).
- Modifying the content collection Zod schema (`src/content.config.ts`) or catalog projection logic (`src/lib/catalog-core.ts`).

## Decisions

### 1. Bundle `diagrama_iot.jpeg` under `src/assets/` instead of `public/` or external hotlinking
- **Decision**: Save the diagram from `masalinas/poc-aws-iot-core` (`images/diagrama_iot.jpeg`, ~1.16 MB) at `src/assets/pocs/poc-aws-iot-core/diagrama_iot.jpeg` and reference it via relative Markdown/MDX path (`../../assets/pocs/poc-aws-iot-core/diagrama_iot.jpeg`) in `src/content/pocs/poc-aws-iot-core.mdx`.
- **Rationale**: Astro 5 processes relative image references under `src/assets/` at build time (emitting optimized WebP assets with intrinsic `width`/`height` attributes to prevent CLS) with zero extra dependencies.
- **Alternatives considered**:
  - `public/images/...`: simpler path, but serves the raw ~1.16 MB JPEG unoptimized on every page view.
  - Raw GitHub URL hotlink: avoids storing a binary in the repo, but creates an external runtime dependency that breaks if the branch/path changes and remains unoptimized.

### 2. Introduce the `AWS & IoT` topic separate from `IoT & Node-RED`
- **Decision**: Place the topic guide at `src/content/docs/topics/aws-iot/iot-core-vpc-telemetry.mdx` (route `/docs/aws-iot/iot-core-vpc-telemetry`) with `topic: "AWS & IoT"`, and tag the PoC with `topics: ["AWS & IoT", "Architecture"]`.
- **Rationale**: `IoT & Node-RED` currently clusters Raspberry Pi/I2C/Node-RED edge hardware work. Giving cloud-managed AWS IoT Core + Terraform + VPC architecture its own `AWS & IoT` topic keeps the Knowledge Map and Docs sidebar clear while connecting to the rest of the graph via the shared `Architecture` topic.
- **Alternatives considered**:
  - Reusing `IoT & Node-RED`: inaccurate since this PoC uses no Node-RED.
  - Renaming `IoT & Node-RED` to `IoT`: out of scope and would touch existing entries/docs unnecessarily.

### 3. Add `.prose-lab img` styling in `src/styles/global.css`
- **Decision**: Style `.prose-lab img` with `display: block; max-width: 100%; height: auto; margin: 1.5rem auto; border-radius: 0.75rem; border: 1px solid var(--lc-border); background: var(--lc-bg-elevated);`.
- **Rationale**: Matches `.mermaid-wrapper` visual tokens in both dark and light modes while ensuring high-contrast light-background diagrams look intentionally framed on the dark canvas.

### 4. English content framing with complementary visuals
- **Decision**: Author both MDX files in English (matching `lab-content-catalog` and all existing entries), embedding the repo's `diagrama_iot.jpeg` in the PoC entry and a theme-aware Mermaid network/security diagram in the topic guide.
- **Rationale**: Preserves language consistency across the site and Pagefind index, and gives each page a distinct visual purpose (overview architecture image in the PoC vs. VPC/security boundary flow in the Field Manual guide).

## Risks / Trade-offs

- **[Light-background JPEG on dark theme]** → Framing the image with rounded corners, `var(--lc-border)`, and subtle container contrast keeps it crisp without inverting colors or hurting diagram legibility.
- **[Upstream diagram drift]** → Since the JPEG is vendored locally in `src/assets/`, future diagram updates in `masalinas/poc-aws-iot-core` require copying the updated file into this repo. Acceptable trade-off for static self-containment and build-time optimization.
- **[Astro Sharp image optimization in CI]** → Astro 5 bundles Sharp as a transitive dependency; `npm run build` will validate end-to-end image optimization locally and in GitHub Actions before deployment.
