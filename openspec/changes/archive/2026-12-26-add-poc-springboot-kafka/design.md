# Design

## Context

`liquidcomputing.io` already supports Liquid (PoC) catalog entries (`src/content/pocs/*.mdx`), multi-module `repositories` declarations in frontmatter, locally bundled Astro-optimized images under `src/assets/pocs/<slug>/`, linked project documentation (`src/content/docs/projects/<slug>/*.mdx`), and locally hosted PDF deliverables under `public/docs/` (see `proposal.md` for motivation). Topics are derived dynamically from frontmatter in `src/lib/catalog-core.ts`, so introducing `"Spring Boot & Kafka"` requires no schema or UI component changes.

## Goals / Non-Goals

**Goals:**
- Publish **Store Platform (`poc-springboot-kafka`)** as a content-only Liquid PoC entry plus a linked Project Documentation guide without modifying any Astro layouts, React components, or content schemas.
- Expose all four logical repositories (`store-specs`, `store-product`, `store-stock`, `store-portal`) via the `repositories` frontmatter array pointing to `/tree/master/<module>` under `https://github.com/masalinas/poc-springboot-kafka`.
- Tag both the PoC entry and its linked Project Documentation exclusively with the single topic `"Spring Boot & Kafka"`.
- Bundle all five UI/API screenshots locally under `src/assets/pocs/poc-springboot-kafka/` so Astro optimizes them at build time without third-party hotlinking.
- Host the 15-page Spanish Technical Architecture PDF locally at `public/docs/poc-springboot-kafka-tech-doc.pdf` with a lazy-loaded expandable `<details>` + `<iframe>` inline preview.

**Non-Goals:**
- Translating the 15-page Spanish PDF (`doc-tech.pdf`) into English; the MDX pages are written in English and explicitly label the downloadable PDF as a Spanish technical architecture manual.
- Adding secondary topics (e.g., `"Architecture"`) to this entry; the entry is intentionally scoped to `"Spring Boot & Kafka"` only.
- Modifying any site layouts, Knowledge Map styling, or catalog projection logic.

## Decisions

### 1. Multi-module `repositories` array over single `repoUrl`
- **Choice:** Declare `repositories` with four labeled entries (`Store & Contracts`, `Product Service`, `Stock Service`, `Web Portal`) linking to `https://github.com/masalinas/poc-springboot-kafka/tree/master/{store-specs,store-product,store-stock,store-portal}`.
- **Rationale:** Mirrors the `docketeer` pattern and immediately communicates the 4-repository separation (centralized OpenSpec/contracts store vs. spec-free backend/frontend services) in both the PoC header and the linked Project Doc header.
- **Alternative considered:** Using a single `repoUrl`. Rejected because it hides the 4-module architectural boundary that defines the PoC.

### 2. Single dedicated topic `"Spring Boot & Kafka"`
- **Choice:** Use Title Case `"Spring Boot & Kafka"` as the sole topic on both `poc-springboot-kafka.mdx` and `technical-architecture.mdx`.
- **Rationale:** Matches existing catalog topic naming conventions (`"AWS & IoT"`, `"IAM & Security"`, `"IoT & Node-RED"`, `"AI & Agents"`) while keeping the Knowledge Map node cleanly scoped as requested.

### 3. Local asset placement for screenshots and PDF
- **Choice:** Place screenshots in `src/assets/pocs/poc-springboot-kafka/*.png` (referenced via relative Markdown paths `../../assets/pocs/poc-springboot-kafka/...`) and the compiled PDF in `public/docs/poc-springboot-kafka-tech-doc.pdf`.
- **Rationale:** Satisfies `lab-content-catalog` (Astro build-optimized local images) and `lab-docs` (direct `/docs/<filename>.pdf` serving with collision-free prefixed filename).

## Risks / Trade-offs

- **[Five PNG screenshots on the PoC page]** → Astro's image pipeline automatically optimizes and resizes bundled assets under `src/assets/`, preventing layout shift or oversized payloads.
- **[15-page PDF inline preview payload]** → Wrapping the `<iframe>` inside a collapsed `<details>` element with `loading="lazy"` avoids downloading the PDF until the visitor explicitly expands the preview.
