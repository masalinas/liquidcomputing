# Design

## Context

`liquidcomputing.io` already supports Liquid (PoC) catalog entries (`src/content/pocs/*.mdx`), linked project documentation (`src/content/docs/projects/<slug>/*.mdx`), locally hosted PDF assets under `public/docs/`, and automatic generation of sitemap, `llms.txt`, `.md` mirrors, JSON-LD, and Pagefind search (see `proposal.md` for motivation).

## Goals / Non-Goals

**Goals:**
- Publish `my-hackstem — HackSTEM AI Safety Assistant` cleanly as a content-only addition without modifying any Astro layouts, React components, or catalog schemas.
- Host all three compiled PDF deliverables (~148 KB combined) directly under `public/docs/` with lazy-loaded inline previews (`<details>` + `<iframe>`) so initial page load stays fast.
- Preserve the crisp ASCII architecture diagram from the source repo's technical specification.

**Non-Goals:**
- Hosting the original workshop briefing slides (`HackSTEM AI Safety Workshop.pptx.pdf`) which belong to the hackathon organizers rather than the PoC deliverable suite.
- Modifying Knowledge Map layout or adding new topics outside `AI & Agents` and `Architecture`.

## Decisions

### 1. Single consolidated Project Doc for all three PDF deliverables
- **Choice:** Create one linked project doc at `src/content/docs/projects/my-hackstem/documentation-and-pitch.mdx` presenting three structured PDF cards (Technical Analysis, Functional Manual, Pitch Presentation) plus a concise summary of the Pandoc + XeLaTeX + Beamer toolchain.
- **Rationale:** Matches the established 1-PoC-to-1-Doc pattern (`poc-gpu-fleet-sre-agent`, `docketeer`), keeps the Knowledge Map uncluttered, and lets visitors browse or preview all three hackathon artifacts from one hub.
- **Alternative considered:** Creating three separate `.mdx` docs. Rejected because it would add three separate doc nodes to the Knowledge Map for closely related deliverables of a single PoC.

### 2. Prefixed PDF filenames under `public/docs/`
- **Choice:** Copy PDFs to `public/docs/my-hackstem-technical-analysis.pdf`, `public/docs/my-hackstem-functional-manual.pdf`, and `public/docs/my-hackstem-pitch-presentation.pdf`.
- **Rationale:** Prevents filename collisions in the flat `public/docs/` directory while keeping URLs clear and self-describing.

## Risks / Trade-offs

- **[Three inline PDF iframes on one doc page]** → Wrapping each `<iframe>` inside a collapsed `<details>` element with `loading="lazy"` prevents eager PDF loading until the visitor expands a specific preview.
