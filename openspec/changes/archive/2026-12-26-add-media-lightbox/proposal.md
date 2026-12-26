# Proposal

## Why

Detailed screenshots and architecture diagrams in curated catalog entries (such as `/products/llamad`, `/pocs/poc-springboot-kafka`, `/pocs/poc-aws-iot-core`, and `/products/veradoc`) and documentation guides are constrained to the article column width and cannot be enlarged when clicked. Adding a zero-dependency native lightbox across all `.prose-lab` content lets visitors inspect both raster images and rendered Mermaid diagrams at full viewport scale and step through multi-figure articles seamlessly without modifying any `.mdx` entry.

## What Changes

- Add a global, accessible, zero-dependency media lightbox component (`<dialog>`-based) integrated via `src/layouts/BaseLayout.astro` (or a dedicated Astro component mounted in `BaseLayout.astro`) that automatically activates on all `.prose-lab` content across `/ideas/*`, `/pocs/*`, `/products/*`, and `/docs/*`.
- Support click and keyboard (`Enter`/`Space`) enlargement for:
  - Raster images (`.prose-lab img`, excluding images wrapped inside `<a>` links or opted out via `data-no-zoom`), displaying the image at full viewport fit with its `alt` text as caption.
  - Rendered Mermaid diagrams (`.prose-lab .mermaid-wrapper` containing a rendered `<svg>`), cloning the SVG cleanly into the lightbox stage with theme-aware contrast and re-syncing on theme toggles (`lc-theme-change`).
- Support unified gallery navigation in document order with Previous / Next buttons, keyboard shortcuts (`ArrowLeft`, `ArrowRight`, `Escape`), backdrop click dismissal, focus restoration to the triggering element, and an item counter (e.g., `3 / 8`) when a page has more than one zoomable item.
- Add lightbox visual cues (`cursor: zoom-in`, hover affordance) and dark/light theme styling using existing `--lc-*` CSS custom properties in `src/styles/global.css`.
- Add unit tests covering the lightbox navigation/index/eligibility helper logic.

## Capabilities

### New Capabilities
- *(None)*

### Modified Capabilities
- `lab-content-catalog`: Add a requirement for interactive click-to-enlarge lightbox inspection of embedded images and rendered Mermaid diagrams across all curated entries (Ideas, PoCs, Products) with gallery navigation and keyboard dismissal.
- `lab-docs`: Extend `Rich technical authoring primitives in docs` with a scenario covering interactive lightbox enlargement of embedded images and Mermaid diagrams within documentation pages.

## Impact

- **Layout & UI:** `src/layouts/BaseLayout.astro` (mounts lightbox dialog and client script), `src/styles/global.css` (zoom cursor, hover cue, `<dialog>` backdrop and controls styling in dark/light themes).
- **Helper & Tests:** Small pure TypeScript helper (e.g., `src/lib/lightbox-core.ts`) for gallery indexing/navigation/wrap-around and `tests/lightbox.test.mjs` executed by `npm test`.
- **Zero content changes:** No `.mdx` files, frontmatter schemas, `/llms.txt`, `.md` mirrors, or Pagefind search output need to change; every existing and future entry with images or Mermaid diagrams automatically gains lightbox support.
