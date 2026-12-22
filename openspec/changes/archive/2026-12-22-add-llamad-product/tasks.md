# Tasks

## 1. Visual Assets

- [x] 1.1 Download `llamad-store/images/llamad-overview.png` and all 7 UI screenshots from `llamad-portal/images/` (`cluster_nodes.png`, `node_form.png`, `models.png`, `deployment_form.png`, `deployments.png`, `presets.png`, `ollama_web_cli.png`) from `https://github.com/masalinas/llamad` into `src/assets/products/llamad/` and verify all 8 files are valid PNG images (`file src/assets/products/llamad/*.png`).

## 2. Curated Product Entry (`llamad`)

- [x] 2.1 Create `src/content/products/llamad.mdx` in English with valid frontmatter (`phase: "solid"`, `topics: ["AI & Deep Learning", "Architecture"]`, `stack`, `repoUrl: "https://github.com/masalinas/llamad"`, `status: "stable"`, `relatedDocs: ["/docs/projects/llamad/deployment"]`, `featured: true`, `updatedAt`), embedding `llamad-overview.png`, a Mermaid control-plane diagram, key capabilities, the 7-screen interface walkthrough, and a quick Docker Compose overview; verify frontmatter and assets pass `npm run check`.

## 3. Per-Project Deployment Guide

- [x] 3.1 Create `src/content/docs/projects/llamad/deployment.mdx` in English with valid frontmatter (`docKind: "project"`, `projectSlug: "llamad"`, `topics: ["AI & Deep Learning", "Architecture"]`, `order: 1`, `updatedAt`), documenting CUDA driver compatibility (`cuda12.8` vs. `cuda12.4`), host-networked deployment topology (Mermaid), `.env` configuration, Docker Compose profiles (`coordinator` and `agent`), custom image publishing (`publish.sh` and GitHub Actions), bare-metal setup, and operational security notes; verify frontmatter passes `npm run check`.

## 4. End-to-End Integration Verification

- [x] 4.1 Run `npm test && npm run check && npm run build` and verify zero errors, that `dist/products/llamad/index.html` renders all 8 locally emitted WebP images under `/_astro/` with a link to `/docs/projects/llamad/deployment` and GitHub, and that `dist/docs/projects/llamad/deployment/index.html` renders the parent back-link banner to `/products/llamad` and GitHub.
