# Design

## Context

See `proposal.md` for motivation and scope. On the home page (`src/pages/index.astro`), `getLabData()` already returns `{ entries, docs, topics, phaseCounts, graph, parentEntryByProjectSlug }`, yet only `entries`, `topics`, `phaseCounts`, and `graph` are passed into `HomeLabExplorer` and `LabIndex`.

`HomeLabExplorer` shares `selectedPhase` between `FluidCanvasHero` (3 phase cards: Vapor, Liquid, Solid) and `LabIndex` (Curated Catalog Overview).

## Goals / Non-Goals

**Goals:**
- Surface all published documentation pages (both Topic Guides and Project Docs) inside `LabIndex` with a dedicated `Docs` filter pill and consistent counts (`All = Vapor + Liquid + Solid + Docs`).
- Ensure topic filtering works uniformly across both catalog entries and documentation pages (including parent entry topics inherited by project docs).
- Preserve existing `FluidCanvasHero` phase selection behavior without visual regressions.

**Non-Goals:**
- Changing the `/docs` hub page or adding a 4th card to `FluidCanvasHero`.
- Changing the Knowledge Map or Pagefind search indexing.

## Decisions

1. **Introduce a typed `LabIndexFilter = LabPhase | 'docs' | 'all'` and pure filtering helper in `src/lib/catalog-core.ts`**
   - **Rationale:** Extracting `resolveDocTopics(doc, parentEntryByProjectSlug)` and `filterLabIndexItems(entries, docs, parentEntryByProjectSlug, filter, topic)` into `catalog-core.ts` keeps `LabIndex.tsx` simple and makes the combined `All` / `Vapor` / `Liquid` / `Solid` / `Docs` + `Topic` filtering directly unit-testable with `node --test`.
   - **Alternative considered:** Filtering inline inside `LabIndex.tsx`; rejected because React component logic is not exercised by `tests/catalog.test.mjs`.

2. **Include all documentation pages (Topic Guides + Project Docs) in both `All` and `Docs`**
   - **Rationale:** Matches user preference and guarantees exact arithmetic across filter pills (`All (total) === Vapor + Liquid + Solid + Docs`). Each doc row displays a `Doc` badge styled with `--lc-liquid-2` (matching the Knowledge Map and `/docs` palette) plus a subtle `Topic Guide` or `Project Doc` label so visitors can distinguish standalone guides from project attachments at a glance.

3. **Keep `FluidCanvasHero` decoupled from `'docs'`**
   - **Rationale:** `HomeLabExplorer` passes `activePhase={selectedFilter === 'docs' ? 'all' : selectedFilter}` (or widens `FluidCanvasHeroProps.activePhase` to `LabPhase | 'docs' | 'all'` where `'docs'` highlights none of the 3 phase cards). Clicking any phase card in the hero still switches the filter to that phase.

## Risks / Trade-offs

- **Slightly longer `All` table on the home page** → Mitigation: Keep `entries` ordered first (featured → solid → liquid → vapor) followed by `docs` (sorted by `order`, `title`) so flagship products/PoCs remain immediately visible above the fold while all docs are one click away via the `Docs` pill or `Topic` filter.
