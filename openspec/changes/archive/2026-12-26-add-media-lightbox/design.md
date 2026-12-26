# Design

## Context

All curated entry detail pages (`src/components/CatalogDetailView.astro`) and documentation pages (`src/layouts/DocsLayout.astro`) render MDX body content inside `<div class="prose-lab">` within `src/layouts/BaseLayout.astro`. Mermaid diagrams are rendered client-side inside `.mermaid-wrapper .mermaid` by `renderMermaidDiagrams()` in `BaseLayout.astro` and re-rendered on theme changes via the `lc-theme-change` event (see `proposal.md` for motivation).

## Goals / Non-Goals

**Goals:**
- Provide a single, zero-dependency `<dialog>`-based lightbox mounted once in `BaseLayout.astro` that automatically works for every existing and future `.prose-lab` entry without editing any `.mdx` files.
- Support both raster images (`.prose-lab img`, skipping linked images inside `<a>` and elements marked `data-no-zoom`) and rendered Mermaid SVGs (`.prose-lab .mermaid-wrapper`) in unified document order.
- Ensure keyboard accessibility (`tabindex="0"`, `role="button"`, `Enter`/`Space` to open, `ArrowLeft`/`ArrowRight` to navigate, `Escape` to close, and focus restoration to the opener).
- Preserve full dark/light theme compatibility using existing `--lc-*` CSS custom properties and respect `prefers-reduced-motion`.

**Non-Goals:**
- Adding third-party lightbox npm packages (`medium-zoom`, `photoswipe`, etc.).
- Implementing custom pinch-to-zoom or pan-and-drag canvas gestures beyond native browser zoom.
- Modifying `.md` agent mirrors, `/llms.txt`, or Pagefind search indexing (`data-pagefind-ignore` on the dialog).

## Decisions

### 1. Native HTML `<dialog>` in a dedicated Astro component (`src/components/MediaLightbox.astro`)
- **Choice:** Create `src/components/MediaLightbox.astro` and render it once in `BaseLayout.astro` (marked with `data-pagefind-ignore`), paired with a pure TypeScript helper `src/lib/lightbox-core.ts` for gallery indexing, wrap-around navigation, and caption formatting.
- **Rationale:** Native `dialog.showModal()` provides top-layer stacking, built-in `Escape` handling, and inert background behavior with zero runtime dependencies. Separating pure index/navigation logic into `src/lib/lightbox-core.ts` keeps it directly unit-testable with `node --test`.
- **Alternative considered:** A React island (`client:idle`). Rejected to avoid hydrating React on every static article page when a small vanilla script + `<dialog>` handles DOM delegation cleanly.

### 2. Cloning rendered Mermaid SVGs and syncing on `lc-theme-change`
- **Choice:** When a visitor opens a `.mermaid-wrapper` item, clone the currently rendered `<svg>` into the lightbox stage and scale it to fit the viewport while preserving its `viewBox` (falling back to width/height attributes if needed). Dispatch a lightweight custom event (`lc-mermaid-rendered`) after `renderMermaidDiagrams()` finishes so the lightbox refreshes its media list and re-renders the active Mermaid item if the theme was toggled while open.
- **Rationale:** Avoids moving the live SVG out of the article DOM (preventing layout jumps) and keeps diagram colors synchronized across dark and light modes.

### 3. Opt-out & non-interference rules
- **Choice:** Collect zoomable items via a single ordered query `.prose-lab img, .prose-lab .mermaid-wrapper`, filtering out any `img` inside an `<a>` tag, inside `[data-no-zoom]`, or having `data-no-zoom`, and any `.mermaid-wrapper` without a rendered `<svg>`.
- **Rationale:** Prevents hijacking clickable badges/linked images while covering every architecture diagram, UI screenshot, and Mermaid block in exact reading order.

## Risks / Trade-offs

- **[Mermaid SVG lacking explicit `viewBox` or having fixed pixel `width`/`height`]** → On the cloned SVG inside the lightbox stage, strip rigid inline `max-width` constraints and ensure `width: 100%; height: auto; max-height: 80vh` (synthesizing a `viewBox` from `width`/`height` attributes if absent) so small diagrams scale up cleanly without clipping.
- **[Backdrop click detection on `<dialog>`]** → Compare `event.target === dialog` (and keep all inner content wrapped in an inner container element) so clicking anywhere outside the inner panel closes the modal without accidentally closing on clicks inside the stage or controls.
