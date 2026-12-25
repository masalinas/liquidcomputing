# Proposal

## Why

The `masalinas/doc-spring-101-software-architect` repository publishes a bilingual (*English* and *Spanish*) **Technical Interview Guide: Spring Boot for Software Architects (101 Questions & Solutions)** — an A4 PDF workbook covering Spring Boot 3.x and Java 21+ across 10 architecture modules, with clickable internal TOC, 227 hierarchical sidebar bookmarks, bidirectional Q&A links, and preserved code indentation. Publishing it under `/docs/architecture/spring-boot-101-interview-workbook` using the same *Docs-as-Code* pattern established for `spring-boot-microservices-guide` makes both compiled PDF editions directly readable, downloadable, and discoverable across `/docs`, the Curated Catalog Overview (`Docs` filter), the Knowledge Map, and Pagefind search.

## What Changes

- Add a standalone topic documentation page at `src/content/docs/topics/architecture/spring-boot-101-interview-workbook.mdx` (`docKind: "topic"`, `topic: "Architecture"`, `repoUrl: "https://github.com/masalinas/doc-spring-101-software-architect"`, `order: 2`, routed at `/docs/architecture/spring-boot-101-interview-workbook`).
- Download the README cover image (`dist/linkedin-cover.png`) into `src/assets/docs/architecture/spring-boot-101-interview-workbook.png` so Astro optimizes it to WebP.
- Host both compiled PDF editions locally under `public/docs/`:
  - `public/docs/spring-boot-architect-interview-workbook_en.pdf` (English edition, 101 Q&A, 227 bookmarks, ~4.8 MB — primary CTA)
  - `public/docs/spring-boot-architect-interview-workbook.pdf` (Spanish edition, 101 Q&A, 227 bookmarks, ~4.9 MB — secondary CTA)
- Present a prominent PDF deliverable card with direct Open/Download actions for both editions, a lazy-loaded expandable `<details>` + `<iframe>` inline PDF preview, and structured sections summarizing the 10 modules (`Q01–Q101`), key PDF features, and Python/Chromium/`pypdf` regeneration pipeline.

## Capabilities

### New Capabilities

_(None — extends existing `lab-docs` capability.)_

### Modified Capabilities

- `lab-docs`: Extend the `Locally hosted PDF deliverables in documentation guides` requirement with a scenario covering `/docs/architecture/spring-boot-101-interview-workbook` and its English and Spanish compiled PDF workbooks.

## Impact

- **Content & Assets:**
  - `src/content/docs/topics/architecture/spring-boot-101-interview-workbook.mdx`
  - `src/assets/docs/architecture/spring-boot-101-interview-workbook.png`
  - `public/docs/spring-boot-architect-interview-workbook_en.pdf`
  - `public/docs/spring-boot-architect-interview-workbook.pdf`
- **Generated Projections:**
  - Automatically appears in `/docs` under **Topic Field Manual → Architecture**, in **Curated Catalog Overview (`LabIndex`)** under `All` / `Docs` / `Architecture`, in the **Knowledge Map** under `Architecture`, and in **Pagefind** search.
