# Design

## Context

`src/components/LabIndex.tsx` is a React island inside `HomeLabExplorer.tsx` that filters `entries` and `docs` via `filterLabIndexItems(...)` from `src/lib/catalog-core.ts` and renders every matching row at once (see `proposal.md` for motivation).

## Goals / Non-Goals

**Goals:**
- Limit `LabIndex` to **5 rows per page** (`PAGE_SIZE = 5`) so the home page stays compact above the Knowledge Map.
- Extract pure pagination math into `src/lib/catalog-core.ts` so clamping, slicing, and range bounds are unit-tested via `npm test`.
- Keep pagination controls accessible (`<nav aria-label="Catalog pagination">`, `aria-current="page"`, disabled boundary buttons) and automatically reset to page 1 on any filter change.

**Non-Goals:**
- Persisting the page number in the URL query string or paginating dedicated `/ideas`, `/pocs`, `/products`, or `/docs` pages.
- Adding a configurable page-size dropdown (fixed at 5 items per page as requested).

## Decisions

### 1. Pure `paginateItems<T>(items, page, pageSize = 5)` in `src/lib/catalog-core.ts`
- **Choice:** Add `paginateItems` returning `{ items, page, pageSize, totalItems, totalPages, startIndex, endIndex }` (1-based `startIndex`/`endIndex`, `0` when empty; `page` clamped to `[1, totalPages]`).
- **Rationale:** Keeps React state rendering trivially deterministic and directly verifiable with `node --test tests/catalog.test.mjs`.

### 2. Local `currentPage` state with filter-change reset in `LabIndex.tsx`
- **Choice:** Track `currentPage` via `useState(1)` and reset to `1` in `useEffect` whenever `selectedPhase` or `selectedTopic` changes. Render compact page buttons (with ellipsis if `totalPages` ever grows large) inside the bottom bar of the table card only when `totalPages > 1`.
- **Rationale:** Avoids lifting transient pagination state into `HomeLabExplorer.tsx` while guaranteeing visitors never land on an out-of-range page after narrowing a filter.

## Risks / Trade-offs

- **[SSR / initial HTML only renders page 1]** → Acceptable because every entry and doc is already statically linked on `/ideas`, `/pocs`, `/products`, `/docs`, `/sitemap.xml`, and `/llms.txt`, so crawler and agent discovery is completely unaffected.
