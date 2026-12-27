# Proposal

## Why

The home page **Curated Catalog Overview** (`LabIndex`) currently renders every matching catalog entry and documentation page in a single unbounded table (~34+ rows), making the landing page excessively tall and pushing the Knowledge Map far below the fold. Paginating `LabIndex` to **5 items per page** keeps the overview compact and scannable while preserving full client-side phase and topic filtering.

## What Changes

- Add a pure `paginateItems(items, page, pageSize = 5)` helper in `src/lib/catalog-core.ts` (returning the current page slice, clamped page number, total pages, and 1-based start/end indices) with unit tests in `tests/catalog.test.mjs`.
- Update `src/components/LabIndex.tsx` to paginate filtered results to **5 items per page**, automatically resetting to page 1 whenever the selected phase or topic filter changes.
- Display a clean range summary (e.g., `Showing 1–5 of 34 items`) and an accessible `<nav aria-label="Catalog pagination">` bar with Previous/Next controls and page number buttons whenever `totalPages > 1` (hiding pagination controls when filtered results fit on a single page).

## Capabilities

### New Capabilities
- *(None)*

### Modified Capabilities
- `fluid-canvas-experience`: Extend `Up-front scannable Lab Index and Project Summary` to paginate displayed results at 5 items per page with page navigation controls and automatic reset to page 1 when filters change.

## Impact

- **Core helper & tests:** `src/lib/catalog-core.ts`, `tests/catalog.test.mjs`.
- **Home UI component:** `src/components/LabIndex.tsx`.
- **No content or SEO impact:** All phase listing pages (`/ideas`, `/pocs`, `/products`, `/docs`), `sitemap.xml`, `llms.txt`, and Pagefind search remain unaffected.
