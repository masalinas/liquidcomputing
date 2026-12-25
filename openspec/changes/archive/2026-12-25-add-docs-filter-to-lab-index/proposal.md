# Proposal

## Why

The home page **Curated Catalog Overview** (`LabIndex`) currently displays and filters only catalog entries (`Vapor · Ideas`, `Liquid · PoCs`, and `Solid · Products`), omitting documentation pages entirely. Visitors browsing the index cannot filter for **Docs** or discover standalone technical guides (such as the *Spring Boot 3.5 Microservices Architecture Guide*) alongside projects and ideas.

## What Changes

- Pass `docs` and `parentEntryByProjectSlug` from `src/pages/index.astro` through `HomeLabExplorer` into `LabIndex`.
- Add a **`Docs`** filter pill (with its count) alongside `All`, `Vapor · Ideas`, `Liquid · PoCs`, and `Solid · Products` in `LabIndex` so visitors can filter exclusively for documentation or view all items (`entries` + `docs`) together with consistent totals (`All = Vapor + Liquid + Solid + Docs`).
- Render all documentation pages (both Topic Guides and Project Docs) as scannable rows in the `LabIndex` table with a `Doc` badge (`--lc-liquid-2`), topic chips (including inherited parent entry topics for project docs so Topic filtering works uniformly), summary, and action links (`Read →`, optional `GitHub ↗` for docs with `repoUrl`, or parent project link for project docs).
- Widen the filter state in `HomeLabExplorer` to `LabPhase | 'docs' | 'all'` while keeping `FluidCanvasHero` phase selection unaffected.
- Add pure filtering/projection helper coverage in `src/lib/catalog-core.ts` and `tests/catalog.test.mjs` to verify combined phase/docs + topic filtering.

## Capabilities

### New Capabilities

_(None — extends existing `fluid-canvas-experience` capability.)_

### Modified Capabilities

- `fluid-canvas-experience`: Extend the `Up-front scannable Lab Index and Project Summary` requirement so the Lab Index includes documentation entries and supports filtering by `Docs` in addition to `All`, `Vapor`, `Liquid`, and `Solid`, combinable with the technical topic filter.

## Impact

- **Home Page & Components:**
  - `src/pages/index.astro`
  - `src/components/HomeLabExplorer.tsx`
  - `src/components/LabIndex.tsx`
- **Core Helpers & Tests:**
  - `src/lib/catalog-core.ts` (unified filterable catalog item helper or doc topic resolution helper)
  - `tests/catalog.test.mjs` (unit tests for `All` / `Vapor` / `Liquid` / `Solid` / `Docs` + `Topic` filtering)
- **Specs:**
  - `openspec/specs/fluid-canvas-experience/spec.md` (via delta spec)
