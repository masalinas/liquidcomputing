# Design

## Context

See `proposal.md` for motivation and scope. The site already supports standalone topic documentation pages with optional `repoUrl` in `src/content.config.ts` / `DocsLayout.astro`, Astro-optimized images under `src/assets/docs/`, locally hosted PDF deliverables under `public/docs/`, and automatic surfacing in `/docs`, `LabIndex` (`Docs` filter), the Knowledge Map, and Pagefind search.

## Goals / Non-Goals

**Goals:**
- Publish `masalinas/doc-spring-101-software-architect` at `/docs/architecture/spring-boot-101-interview-workbook` following the exact layout, UX, and asset conventions of `spring-boot-microservices-guide`.
- Serve both compiled PDF editions (`spring-boot-architect-interview-workbook_en.pdf` and `spring-boot-architect-interview-workbook.pdf`) directly from `public/docs/` with primary English and secondary Spanish Open/Download CTAs plus a lazy-loaded inline `<details>` + `<iframe>` preview.
- Optimize the cover image (`dist/linkedin-cover.png`) to WebP via Astro's asset pipeline.

**Non-Goals:**
- Duplicating the 101 Q&A workbook content in MDX (the compiled PDFs are the canonical deliverables).
- Hosting the intermediate HTML5 build outputs (`*.html`) in `public/docs/`.
- Modifying any existing schema, layout, or catalog code (all required infrastructure is already in place).

## Decisions

1. **Reuse the established Architecture Topic Guide pattern (`order: 2`)**
   - **Rationale:** Placing `spring-boot-101-interview-workbook.mdx` under `src/content/docs/topics/architecture/` with `docKind: "topic"`, `topic: "Architecture"`, and `order: 2` groups it directly beneath `spring-boot-microservices-guide` (`order: 1`) in `/docs`, the docs sidebar, and `LabIndex`.

2. **Host both PDFs in `public/docs/` with lazy inline preview**
   - **Rationale:** Each PDF is ~4.8–4.9 MB (~9.7 MB combined, well within GitHub Pages limits). Keeping the `<iframe>` inside `<details>` with `loading="lazy"` ensures zero eager PDF bandwidth on page load while giving desktop readers instant inline browsing when expanded.

## Risks / Trade-offs

- **Larger PDF size (~4.8 MB each) vs. lightweight guide (~440 KB)** → Mitigation: Display exact file sizes on the download cards and keep the `<iframe>` collapsed by default inside `<details>` so visitors only load the PDF when they explicitly open, download, or expand the preview.
