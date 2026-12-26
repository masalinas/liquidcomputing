# Tasks

## 1. Pure Lightbox Navigation & Caption Helper

- [x] 1.1 Create `src/lib/lightbox-core.ts` implementing pure gallery index navigation (wrap-around next/previous), counter formatting (`"3 / 8"` or hidden when count <= 1), and caption fallback resolution (`alt` text for images, default `"Diagram"` label for Mermaid diagrams), plus `tests/lightbox.test.mjs` covering all cases; verify `npm test` passes.

## 2. Global Lightbox Component, Styling, and Mermaid Integration

- [x] 2.1 Add lightbox and zoomable-media styles to `src/styles/global.css` covering `.prose-lab img` and `.prose-lab .mermaid-wrapper` zoom affordances (`cursor: zoom-in`, hover border/shadow cue, opt-out for `a img` and `[data-no-zoom]`), `<dialog class="lc-lightbox">` dark/light theming via `--lc-*` tokens, responsive image/SVG stage sizing, and `prefers-reduced-motion` support; verify zero CSS/Astro diagnostics with `ASTRO_TELEMETRY_DISABLED=1 npm run check`.
- [x] 2.2 Create `src/components/MediaLightbox.astro` (`data-pagefind-ignore`) rendering the native `<dialog>` with Close button, Previous/Next buttons, item counter, stage container, and caption bar, plus its client script that binds `.prose-lab img` (excluding linked/opted-out images) and rendered `.prose-lab .mermaid-wrapper` SVGs in document order, supports `Enter`/`Space`/`ArrowLeft`/`ArrowRight`/`Escape` and backdrop dismissal, restores focus on close, and refreshes on `lc-mermaid-rendered`; mount it in `src/layouts/BaseLayout.astro` and dispatch `lc-mermaid-rendered` after `renderMermaidDiagrams()` completes; verify zero diagnostics with `ASTRO_TELEMETRY_DISABLED=1 npm run check`.

## 3. End-to-End Verification

- [x] 3.1 Run `npm test`, `ASTRO_TELEMETRY_DISABLED=1 npm run check`, and `ASTRO_TELEMETRY_DISABLED=1 npm run build`, and verify the compiled HTML for `/products/llamad`, `/pocs/poc-springboot-kafka`, `/pocs/poc-keycloak-token-exchange` (Mermaid), and `/docs/architecture/spring-boot-microservices-guide` includes the `<dialog class="lc-lightbox">` markup without affecting `.md` mirrors or Pagefind search.
