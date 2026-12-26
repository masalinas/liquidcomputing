# Proposal

## Why

**Store Platform (`poc-springboot-kafka`)** is a complete Contract-First and Spec-Driven Development (SDD) microservices Proof of Concept combining two Spring Boot 3.4 microservices (`store-product` and `store-stock`), Apache Kafka 3.9 KRaft asynchronous inventory processing, a React 19 operator portal (`store-portal`), and a centralized OpenSpec + OpenAPI/AsyncAPI specification store (`store-specs`). Publishing it under the **Liquid (PoCs)** phase under the dedicated **`Spring Boot & Kafka`** topic—alongside its locally bundled UI/API screenshots and 15-page Technical Architecture PDF—makes this reference architecture discoverable across the Liquid Computing catalog, Knowledge Map, search, and AI-agent endpoints.

## What Changes

- Add the Liquid (PoC) catalog entry `src/content/pocs/poc-springboot-kafka.mdx` (`/pocs/poc-springboot-kafka`) titled **`Store Platform — Spring Boot & Kafka Contract-First PoC`**, tagged exclusively with `topics: ["Spring Boot & Kafka"]`, declaring its four module `repositories` (`Store & Contracts`, `Product Service`, `Stock Service`, `Web Portal`) under `https://github.com/masalinas/poc-springboot-kafka/tree/master/<module>`, and documenting the system architecture, Contract-First OpenAPI/AsyncAPI pipeline, Kafka KRaft asynchronous stock consistency model, independent `api`/`worker` profile scaling, OpenSpec SDD workflow, quickstart, and embedded screenshots.
- Bundle the five UI/API screenshots from `/Users/miguel/git/poc-springboot-kafka/store-specs/docs/images/` into `src/assets/pocs/poc-springboot-kafka/`:
  - `store-portal.png`
  - `product-api-documentation.png`
  - `stock-api-documentation.png`
  - `stock-async-api-documentation.png`
  - `specs-management-ui.png`
- Copy the 15-page Technical Architecture PDF (`/Users/miguel/git/poc-springboot-kafka/store-specs/docs/doc-tech.pdf`) to `public/docs/poc-springboot-kafka-tech-doc.pdf`.
- Add the linked Project Documentation page `src/content/docs/projects/poc-springboot-kafka/technical-architecture.mdx` (`/docs/projects/poc-springboot-kafka/technical-architecture`) tagged exclusively with `topics: ["Spring Boot & Kafka"]`, hosting the locally served PDF with direct Open/Download links, a lazy-loaded expandable `<details>` + `<iframe>` inline preview, and an overview of the four-repository OpenSpec + Contract-First architecture.

## Capabilities

### New Capabilities
- *(None)*

### Modified Capabilities
- `lab-docs`: Extend the `Locally hosted PDF deliverables in documentation guides` requirement with a scenario covering the linked `poc-springboot-kafka` Technical Architecture Guide (`/docs/projects/poc-springboot-kafka/technical-architecture`), its four module repository links, and its locally hosted PDF deliverable (`/docs/poc-springboot-kafka-tech-doc.pdf`).

## Impact

- **New static PDF asset:** `public/docs/poc-springboot-kafka-tech-doc.pdf` (15-page A4 Spanish technical manual).
- **New bundled image assets:** Five PNG screenshots under `src/assets/pocs/poc-springboot-kafka/` optimized by Astro at build time.
- **New content files:** `src/content/pocs/poc-springboot-kafka.mdx`, `src/content/docs/projects/poc-springboot-kafka/technical-architecture.mdx`.
- **Automatic downstream integration:** Astro build automatically updates the Knowledge Map (adding the new `"Spring Boot & Kafka"` topic node), `/pocs`, `/docs`, `/sitemap.xml`, `/llms.txt`, `/llms-full.txt`, `.md` mirrors, JSON-LD, and Pagefind search index without modifying any layout or component code.
