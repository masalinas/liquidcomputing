# Tasks

## 1. Docs Schema, Catalog Projection, and Header Repo Link

- [x] 1.1 Add optional `repoUrl` (`z.string().url().optional()`) to the `docs` collection schema in `src/content.config.ts`, propagate `repoUrl?: string` on `DocSummary` in `src/lib/catalog-core.ts` and `src/lib/catalog.ts`, and verify with unit tests in `tests/catalog.test.mjs` (`npm test`) that standalone topic docs preserve `repoUrl` and connect to their topic node in the Knowledge Map.
- [x] 1.2 Update `src/layouts/DocsLayout.astro` to display a safe external `GitHub Repo ↗` link (`target="_blank"`, `rel="noopener noreferrer"`) in the doc header when a standalone topic doc specifies `repoUrl`, and verify zero diagnostics with `ASTRO_TELEMETRY_DISABLED=1 npm run check`.

## 2. Assets and PDF Deliverables

- [x] 2.1 Download the README hero image from `https://raw.githubusercontent.com/masalinas/doc-spring-software-architect/master/dist/linkedin-header_en.png` to `src/assets/docs/architecture/spring-boot-microservices-guide.png` and verify the file is a valid non-empty PNG.
- [x] 2.2 Download both compiled PDF deliverables from `masalinas/doc-spring-software-architect` (`dist/guia-arquitectura-microservicios-springboot-3.5_en.pdf` and `dist/guia-arquitectura-microservicios-springboot-3.5.pdf`) into `public/docs/` and verify both files are valid PDFs (`%PDF-` header, expected sizes).

## 3. Spring Boot 3.5 Microservices Architecture Guide Page

- [x] 3.1 Author `src/content/docs/topics/architecture/spring-boot-microservices-guide.mdx` (`docKind: "topic"`, `topic: "Architecture"`, `repoUrl: "https://github.com/masalinas/doc-spring-software-architect"`) featuring the Astro-optimized hero image, a prominent PDF deliverable card with primary English and secondary Spanish Open/Download links, an expandable `<details>` + `<iframe>` PDF preview, and structured sections summarizing the 12 guide modules, 6 vector diagrams, Spring Boot 3.5 / Java 21 stack, and Typst/Graphviz *Docs-as-Code* pipeline; verify the route `/docs/architecture/spring-boot-microservices-guide/index.html` and both PDFs in `dist/docs/` are generated cleanly by `ASTRO_TELEMETRY_DISABLED=1 npm run build`.

## 4. End-to-End Verification

- [x] 4.1 Run `npm test`, `ASTRO_TELEMETRY_DISABLED=1 npm run check`, and `ASTRO_TELEMETRY_DISABLED=1 npm run build`, and verify the guide appears in `/docs`, the Pagefind search index, and the Knowledge Map under `Architecture` with zero errors or warnings.
