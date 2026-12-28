# Proposal

## Why

The current `public/favicon.svg` brand mark combines five small disconnected shapes that lose clarity at `16×16` (browser tab favicon) and `28×28` (navigation header). Replacing it with the **Phase Flask / Liquid Drop** icon gives Liquid Computing a single, unmistakable geometric silhouette that represents both a *Think Tank & Engineering Lab* and the brand's three matter phases (**Vapor `#38bdf8` → Liquid `#22d3ee` → Solid `#34d399`**).

## What Changes

- Replace `public/favicon.svg` with the approved **Option A — Phase Flask / Liquid Drop** vector SVG:
  - Dark squircle container (`#070d19`, `rx="16"`) with subtle luminous gradient border (`#38bdf8` → `#22d3ee` → `#34d399`).
  - Unified teardrop/flask outer stroke encapsulating a clipped liquid wave meniscus (`#22d3ee` → `#34d399`), a top **Vapor** spark (`#38bdf8`), and a bottom **Solid** crystal core (`#34d399`).

## Capabilities

### New Capabilities
- *(None)*

### Modified Capabilities
- *(None — purely visual brand asset refresh; `skip_specs: true`.)*

## Impact

- **Modified static asset:** `public/favicon.svg` (automatically propagates to both `<link rel="icon">` and the header brand mark in `src/layouts/BaseLayout.astro`).
- **No code or layout changes required.**
