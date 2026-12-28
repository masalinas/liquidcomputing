# Design

## Context

`public/favicon.svg` is the single source of truth for Liquid Computing's brand mark, referenced in `src/layouts/BaseLayout.astro` both as `<link rel="icon" type="image/svg+xml" href="/favicon.svg" />` and as `<img src="/favicon.svg" alt="" class="h-7 w-7 rounded-lg" />`.

## Decisions

- **Single unified geometric silhouette (`64×64` viewBox):** Use the **Phase Flask / Liquid Drop** motif so the mark stays sharp and legible at `16×16`, `28×28`, and larger sizes on both dark (`#060b14`) and light (`#f6f8fb`) themes.
- **Exact brand tokens:** Reuse `--lc-vapor` (`#38bdf8`), `--lc-liquid` (`#22d3ee`), and `--lc-solid` (`#34d399`) on a borderless `#070d19` squircle (`rx="16"`) so the droplet floats cleanly without an outer frame in the dark header.
- **Zero-dependency pure SVG:** No embedded rasters or external fonts; < 1.8 KB file size.
