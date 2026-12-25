# Proposal

## Why

The `masalinas/doc-spring-software-architect` repository publishes a complete bilingual (*English* and *Spanish*, v1.2) *Docs-as-Code* reference guide on designing and governing microservices with **Java 21 LTS** and **Spring Boot 3.5** (comparing horizontal layered, vertical slice, and hexagonal architectures around `order-service`), including two compiled PDF deliverables (`dist/guia-arquitectura-microservicios-springboot-3.5_en.pdf` and `dist/guia-arquitectura-microservicios-springboot-3.5.pdf`) and a README hero banner. Bringing this guide into the Liquid Computing `/docs` Field Manual under **Architecture** makes the reference and its PDF editions directly readable, downloadable, and discoverable via `/docs`, the Knowledge Map, and Pagefind search.

## What Changes

- Add a new standalone topic documentation page at `src/content/docs/topics/architecture/spring-boot-microservices-guide.mdx` (`docKind: "topic"`, `topic: "Architecture"`, routed at `/docs/architecture/spring-boot-microservices-guide`).
- Download the README hero image (`dist/linkedin-header_en.png`) into `src/assets/docs/architecture/spring-boot-microservices-guide.png` so Astro optimizes it to WebP.
- Host both compiled PDF editions locally under `public/docs/`:
  - `public/docs/guia-arquitectura-microservicios-springboot-3.5_en.pdf` (English edition v1.2, primary CTA)
  - `public/docs/guia-arquitectura-microservicios-springboot-3.5.pdf` (Spanish edition v1.2, secondary CTA)
- Present a prominent PDF deliverable section on the guide page with direct read/download actions for both editions, an expandable inline PDF preview (`<details>` + `<iframe>`), and a structured overview of the 12 guide modules, 6 vector diagrams, covered Spring Boot 3.5 stack, and Typst/Graphviz *Docs-as-Code* pipeline.
- Extend the `docs` content collection schema (`src/content.config.ts`), `DocSummary` (`src/lib/catalog-core.ts` / `src/lib/catalog.ts`), and `DocsLayout.astro` with an optional `repoUrl` field so standalone topic guides backed by a *Docs-as-Code* repository display a safe external GitHub repository link in the documentation header.

## Capabilities

### New Capabilities

_(None — extends existing `lab-docs` capability.)_

### Modified Capabilities

- `lab-docs`: Extend standalone topic documentation pages to support an optional `repoUrl` source repository link in the documentation header and publish the Spring Boot 3.5 Microservices Architecture Guide with locally hosted PDF deliverables under `/docs/architecture/spring-boot-microservices-guide`.

## Impact

- **Content & Assets:**
  - `src/content/docs/topics/architecture/spring-boot-microservices-guide.mdx`
  - `src/assets/docs/architecture/spring-boot-microservices-guide.png`
  - `public/docs/guia-arquitectura-microservicios-springboot-3.5_en.pdf`
  - `public/docs/guia-arquitectura-microservicios-springboot-3.5.pdf`
- **Schema, Catalog & Layout:**
  - `src/content.config.ts` (optional `repoUrl` field on `docs` collection)
  - `src/lib/catalog-core.ts` and `src/lib/catalog.ts` (propagate optional `repoUrl` on `DocSummary`)
  - `src/layouts/DocsLayout.astro` (render GitHub repo link in header when a topic doc declares `repoUrl`)
- **Generated Projections & Tests:**
  - Automatically appears in `/docs` under **Topic Field Manual → Architecture**, the docs sidebar, the home **Knowledge Map** (connected to `Architecture`), and the **Pagefind** search index.
  - Add unit test coverage in `tests/catalog.test.mjs` for standalone topic docs with `repoUrl` and their Knowledge Map connection.
