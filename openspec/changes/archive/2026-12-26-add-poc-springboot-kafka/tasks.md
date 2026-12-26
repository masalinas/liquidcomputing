# Tasks

## 1. Local Image and PDF Deliverable Assets

- [x] 1.1 Copy the five screenshots from `/Users/miguel/git/poc-springboot-kafka/store-specs/docs/images/` (`store-portal.png`, `product-api-documentation.png`, `stock-api-documentation.png`, `stock-async-api-documentation.png`, `specs-management-ui.png`) into `src/assets/pocs/poc-springboot-kafka/` and verify all five files exist as valid non-empty PNGs (`file` and `ls -lh`).
- [x] 1.2 Copy `/Users/miguel/git/poc-springboot-kafka/store-specs/docs/doc-tech.pdf` into `public/docs/poc-springboot-kafka-tech-doc.pdf` and verify it is a valid non-empty PDF (`file` and `ls -lh`).

## 2. Store Platform PoC Entry and Linked Project Documentation

- [x] 2.1 Author `src/content/pocs/poc-springboot-kafka.mdx` (`title: "Store Platform — Spring Boot & Kafka Contract-First PoC"`, `phase: "liquid"`, `topics: ["Spring Boot & Kafka"]`, `repositories` listing `Store & Contracts`, `Product Service`, `Stock Service`, and `Web Portal` under `https://github.com/masalinas/poc-springboot-kafka/tree/master/<module>`, `relatedDocs: ["/docs/projects/poc-springboot-kafka/technical-architecture"]`) documenting the four-repository Contract-First (OpenAPI 3.0.3 / AsyncAPI 2.6.0) + OpenSpec SDD architecture, ASCII system diagram, Kafka KRaft asynchronous stock consistency (`UNIQUE NULLS NOT DISTINCT`, `NUMERIC(18,4)`/`BigDecimal`, `PENDING` idempotency, DLT separation), independent `api`/`worker` profile scaling, tech stack, local quickstart, and embedded screenshots from `../../assets/pocs/poc-springboot-kafka/`; verify zero schema or type errors with `ASTRO_TELEMETRY_DISABLED=1 npm run check`.
- [x] 2.2 Author `src/content/docs/projects/poc-springboot-kafka/technical-architecture.mdx` (`docKind: "project"`, `projectSlug: "poc-springboot-kafka"`, `topics: ["Spring Boot & Kafka"]`) presenting the locally hosted 15-page Spanish Technical Architecture PDF (`/docs/poc-springboot-kafka-tech-doc.pdf`) with direct Open/Download links, a lazy-loaded expandable `<details>` + `<iframe>` inline preview, and a concise breakdown of the four-repository OpenSpec governance model and contract-generation pipeline; verify zero diagnostics with `ASTRO_TELEMETRY_DISABLED=1 npm run check`.

## 3. End-to-End Integration Verification

- [x] 3.1 Run `npm test`, `ASTRO_TELEMETRY_DISABLED=1 npm run check`, and `ASTRO_TELEMETRY_DISABLED=1 npm run build`, and verify `dist/pocs/poc-springboot-kafka/index.html`, `dist/pocs/poc-springboot-kafka.md`, `dist/docs/projects/poc-springboot-kafka/technical-architecture/index.html`, `dist/docs/projects/poc-springboot-kafka/technical-architecture.md`, and `dist/docs/poc-springboot-kafka-tech-doc.pdf` are generated cleanly and appear in `/pocs`, `/docs`, `dist/sitemap.xml`, `dist/llms.txt`, and Pagefind search with `"Spring Boot & Kafka"` as the sole topic.
