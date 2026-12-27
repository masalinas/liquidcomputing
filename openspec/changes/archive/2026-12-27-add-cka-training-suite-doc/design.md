# Design

## Context

`liquidcomputing.io` supports standalone Topic Field Manual documentation pages under `src/content/docs/topics/<topic-slug>/<page>.mdx` with optional `repoUrl`, dynamic topic projection into the Knowledge Map, Mermaid diagram rendering (now with click-to-enlarge lightbox support), and locally hosted PDFs under `public/docs/` (see `proposal.md` for motivation).

## Goals / Non-Goals

**Goals:**
- Publish all 13 CKA training repositories and their 13 selected compiled PDFs (~60.1 MB total) inside a single, well-organized Topic Field Manual guide at `/docs/training-kubernetes/cka-training-suite`.
- Introduce the dedicated `"Training & Kubernetes"` topic cleanly without modifying any Astro layouts, React components, or content schemas.
- Keep `public/docs/` tidy by placing all 13 CKA PDFs under `public/docs/cka/` with clean lowercase kebab-case filenames.
- Ensure zero initial page-load overhead by using collapsed `<details>` + `<iframe loading="lazy">` previews alongside direct Open and Download buttons.

**Non-Goals:**
- Hosting `training-kubernetes-admin/doc/KUBERNETES ADMINISTRACIÓN (CLUSTERS, SEGURIDAD, OBSERVABILIDAD) (2).pdf` (excluded as an internal duplicate/brochure).
- Creating 13 separate PoC entries or duplicating repository Markdown content into `liquidcomputing`.

## Decisions

### 1. Single Topic Field Manual hub (`docKind: "topic"`) under `"Training & Kubernetes"`
- **Choice:** Author `src/content/docs/topics/training-kubernetes/cka-training-suite.mdx` with `topic: "Training & Kubernetes"`, `topics: ["Training & Kubernetes"]`, and `repoUrl: "https://github.com/masalinas/training-kubernetes-admin"`.
- **Rationale:** Keeps all 13 repositories grouped under one cohesive curriculum document, keeps the Knowledge Map uncluttered (one doc node under `"Training & Kubernetes"`), and mirrors the Spring Boot reference guides under `/docs/architecture/`.

### 2. Dedicated `public/docs/cka/` subdirectory for the 13 PDF deliverables
- **Choice:** Store all 13 PDFs under `public/docs/cka/` (including all three lab editions: general, `kubeadm`, and `minikube`), normalizing `GUIA_DEL_DOCENTE.pdf` to `guia-del-docente.pdf`.
- **Rationale:** Prevents cluttering the top-level `public/docs/` directory, produces clean URLs (`/docs/cka/<filename>.pdf`), and stays comfortably within Git (max file 15 MB vs. 50 MB warning) and GitHub Pages (total site ~84 MB vs. 1 GB limit).

### 3. Four-pillar pedagogical organization + Mermaid learning path
- **Choice:** Organize the document into four sections (*1. Core Curriculum & Reference*, *2. Hands-On Practice & Exam Prep*, *3. Production Clusters & Observability*, *4. Operations & Diagnostics Tooling*) preceded by a Mermaid flowchart illustrating the recommended CKA study progression.
- **Rationale:** Turns 13 repositories into an actionable study roadmap rather than a flat link dump, and naturally leverages the site's interactive Mermaid lightbox.

## Risks / Trade-offs

- **[13 PDFs (~60.1 MB) in Git history]** → All individual files are <= 15 MB and total published site size stays ~84 MB (< 9% of GitHub Pages' 1 GB limit). Future PDF updates should replace files in-place cleanly.
- **[Multiple inline PDF previews on one page]** → Every `<iframe>` is placed inside a collapsed `<details>` element with `loading="lazy"`, so zero PDF bytes are fetched until a visitor explicitly opens a preview.
