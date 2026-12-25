# Tasks

## 1. Filtering Helpers and Unit Tests

- [x] 1.1 Add `LabIndexFilter` (`LabPhase | 'docs' | 'all'`), `resolveDocTopics(doc, parentEntryByProjectSlug)`, and `filterLabIndexItems(entries, docs, parentEntryByProjectSlug, filter, topic)` to `src/lib/catalog-core.ts`, and verify with unit tests in `tests/catalog.test.mjs` (`npm test`) that `all`, `vapor`, `liquid`, `solid`, and `docs` filters combined with topic filters return exact matches and consistent totals.

## 2. Home Explorer and LabIndex UI

- [x] 2.1 Update `src/pages/index.astro` and `src/components/HomeLabExplorer.tsx` to pass `docs` and `parentEntryByProjectSlug` to `LabIndex` and widen filter state to `LabIndexFilter` while keeping `FluidCanvasHero` phase selection unaffected; verify zero type errors with `ASTRO_TELEMETRY_DISABLED=1 npm run check`.
- [x] 2.2 Update `src/components/LabIndex.tsx` to add the `Docs` filter pill (with count) styled with `--lc-liquid-2`, update total counts (`All = entries + docs`), and render documentation rows with a `Doc` badge, `Topic Guide` / `Project Doc` indicator, clickable topic chips, summary, and `Read →` / `GitHub ↗` / parent-project links; verify with `ASTRO_TELEMETRY_DISABLED=1 npm run check`.

## 3. End-to-End Verification

- [x] 3.1 Run `npm test`, `ASTRO_TELEMETRY_DISABLED=1 npm run check`, and `ASTRO_TELEMETRY_DISABLED=1 npm run build`, and verify the built home page (`dist/index.html`) includes the `Docs` filter button and documentation rows with zero errors or warnings.
