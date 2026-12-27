# Tasks

## 1. Pure Pagination Helper and Unit Tests

- [x] 1.1 Add `paginateItems<T>(items: T[], page: number, pageSize = 5)` to `src/lib/catalog-core.ts` returning `{ items, page, pageSize, totalItems, totalPages, startIndex, endIndex }` with safe boundary clamping, and add unit tests in `tests/catalog.test.mjs` covering multi-page slicing, last partial page, empty lists, and out-of-range clamping; verify `npm test` passes.

## 2. Paginated LabIndex UI

- [x] 2.1 Update `src/components/LabIndex.tsx` to paginate filtered items at 5 per page using `paginateItems`, reset `currentPage` to `1` whenever `selectedPhase` or `selectedTopic` changes, display the visible range count (e.g., `Showing 1–5 of N items`), and render an accessible `<nav aria-label="Catalog pagination">` bar with Previous/Next and page-number controls when `totalPages > 1`; verify zero diagnostics with `ASTRO_TELEMETRY_DISABLED=1 npm run check`.

## 3. End-to-End Integration Verification

- [x] 3.1 Run `npm test`, `ASTRO_TELEMETRY_DISABLED=1 npm run check`, and `ASTRO_TELEMETRY_DISABLED=1 npm run build`, and verify `dist/index.html` renders the initial 5 rows of `Curated Catalog Overview` alongside the `Catalog pagination` navigation controls cleanly.
