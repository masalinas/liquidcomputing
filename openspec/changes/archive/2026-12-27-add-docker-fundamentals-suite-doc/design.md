# Design

## Context

`liquidcomputing.io` already hosts the CKA Training & Labs Suite as a standalone Topic Field Manual guide under `"Training & Kubernetes"` with PDFs under `public/docs/cka/` and automatic lightbox enlargement for embedded images and Mermaid diagrams (see `proposal.md` for motivation).

## Goals / Non-Goals

**Goals:**
- Mirror the `"Training & Kubernetes"` pattern by publishing **Docker Fundamentals (20H) — Training & Labs Suite** under **`"Training & Docker"`** at `/docs/training-docker/docker-fundamentals-suite`.
- Host the two compiled course PDFs (`docker-fundamentals-20h.pdf` and `guia-del-docente.pdf`, ~1.5 MB total) cleanly under `public/docs/docker/` with Open/Download buttons and lazy-loaded `<details>` + `<iframe>` previews.
- Bundle all six multi-cloud deployment screenshots from `poc-docker-cloud/images/` under `src/assets/docs/training-docker/` for Astro WebP optimization and click-to-enlarge lightbox inspection.
- Document `poc-docker-remote` (SSH vs. TCP `:2375` vs. socket proxy container) and `poc-docker-cloud` (AWS ECS Express Gateway, Azure ACI/ACA, GCP Cloud Run) with sanitized CLI commands (no real account IDs or subscription UUIDs).

**Non-Goals:**
- Hosting the auxiliary 40 KB `doc/Dockers Fundamentals.pdf` brochure or the editable `.pptx` source deck (linked via GitHub).
- Creating separate PoC entries for `poc-docker-remote` or `poc-docker-cloud`; all three repositories are intentionally unified inside this single training suite guide.

## Decisions

### 1. Single Topic Field Manual hub under `"Training & Docker"`
- **Choice:** Author `src/content/docs/topics/training-docker/docker-fundamentals-suite.mdx` with `docKind: "topic"`, `topic: "Training & Docker"`, `topics: ["Training & Docker"]`, and `repoUrl: "https://github.com/masalinas/training-docker-fundamentals"`.
- **Rationale:** Gives the Docker Fundamentals course the same clean top-level visibility as the CKA suite while highlighting `training-docker-fundamentals` as the primary repository.

### 2. Local asset directories `public/docs/docker/` and `src/assets/docs/training-docker/`
- **Choice:** Place the 2 PDFs in `public/docs/docker/` and the 6 PNGs in `src/assets/docs/training-docker/`.
- **Rationale:** Matches `public/docs/cka/` and `src/assets/docs/architecture/`, keeps filenames lowercase kebab-case, and enables automatic Astro image optimization + lightbox zoom.

## Risks / Trade-offs

- **[Cloud account IDs / subscription UUIDs in source READMEs]** → Replace concrete AWS account numbers, Azure subscription UUIDs, and GCP project IDs in command snippets with neutral placeholders (`<AWS_EXEC_ROLE>`, `<SUBSCRIPTION_ID>`, etc.).
