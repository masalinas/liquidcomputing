# Design

## Context

See `proposal.md` for motivation and scope. The site's `/docs` hub (`src/content/docs/`) already supports standalone topic guides (`docKind: "topic"`) and per-project docs (`docKind: "project"`), routed by `src/pages/docs/[...slug].astro` and rendered with `src/layouts/DocsLayout.astro`.

Currently:
- Only `project` docs surface repository links in `DocsLayout.astro` (inherited from their `parentEntry`).
- No documentation page hosts downloadable PDF deliverables yet; static files placed in `public/docs/` are served directly at `/docs/<file>.pdf` by Astro and GitHub Pages.
- Standalone topic docs (with no parent catalog entry) automatically connect to their `topic` node in the home page Knowledge Map via `buildCatalogProjection` in `src/lib/catalog-core.ts`.

## Goals / Non-Goals

**Goals:**
- Publish `masalinas/doc-spring-software-architect` cleanly under `/docs/architecture/spring-boot-microservices-guide` as a first-class Architecture Topic Guide.
- Make the compiled PDFs (`guia-arquitectura-microservicios-springboot-3.5_en.pdf` and `guia-arquitectura-microservicios-springboot-3.5.pdf`) effortless to read in-browser, preview inline, or download directly from `liquidcomputing.io`.
- Optimize the README banner image (`linkedin-header_en.png`) through Astro's asset pipeline (`src/assets/docs/architecture/`).
- Keep the `docs` collection schema backward-compatible by adding `repoUrl` as an optional field.

**Non-Goals:**
- Reproducing the full 43-page PDF prose as MDX (the compiled Typst PDFs are the canonical full-text deliverables; the MDX page provides a structured executive overview, module index, stack summary, and direct PDF access).
- Automating cross-repository PDF synchronization via CI webhooks or submodules.
- Creating a fake PoC or Product catalog entry for a pure *Docs-as-Code* repository.

## Decisions

1. **Model as `docKind: "topic"` under `Architecture` rather than `docKind: "project"`**
   - **Rationale:** `doc-spring-software-architect` is a standalone reference guide rather than an executable PoC or software product. Modeling it as `docKind: "topic"` under `src/content/docs/topics/architecture/spring-boot-microservices-guide.mdx` places it in the Topic Field Manual, keeps `/products` and `/pocs` focused on runnable software, and connects it cleanly to `Architecture` in the Knowledge Map.
   - **Alternative considered:** Creating a Solid product entry + project doc; rejected because the deliverable is a technical guide, not a deployable tool or package.

2. **Host both PDF editions in `public/docs/` alongside an expandable `<details>` + `<iframe>` preview**
   - **Rationale:** Both PDFs together are ~900 KB (~442 KB EN + ~457 KB ES), negligible for GitHub Pages. Serving from `public/docs/` enables reliable `Content-Type: application/pdf` inline viewing and direct `download` links without GitHub `blob`/`raw` friction. Placing the `<iframe>` inside a `<details>` element avoids heavy mobile layout shifts or eager PDF downloads until the reader opts in, while prominent top-level buttons let readers open or download immediately.
   - **Alternative considered:** Linking directly to GitHub raw/blob URLs; rejected because GitHub's UI adds friction and raw URLs force downloads rather than inline reading.

3. **Store hero image in `src/assets/docs/architecture/spring-boot-microservices-guide.png`**
   - **Rationale:** Local Astro image imports automatically convert the ~534 KB PNG to optimized WebP with width/height attributes, matching existing `llamad` and `deephealth-*` conventions.

4. **Add optional `repoUrl` to `docs` schema and `DocsLayout.astro`**
   - **Rationale:** Allows any standalone *Docs-as-Code* topic guide to display a consistent `GitHub Repo ↗` link in the doc header without coupling it to a catalog `parentEntry`.

## Risks / Trade-offs

- **PDF drift with upstream repo** → Mitigation: Document the upstream repository link (`masalinas/doc-spring-software-architect`) and version (`v1.2`) clearly on the page so future updates only require replacing the two files in `public/docs/`.
- **Mobile browser `<iframe>` PDF rendering limitations** → Mitigation: Keep the `<iframe>` inside an optional `<details>` preview and provide primary direct "Open PDF" and "Download PDF" links right above it so mobile readers always have a seamless native fallback.
