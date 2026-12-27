# Tasks

## 1. Local PDF and Multi-Cloud Screenshot Assets

- [x] 1.1 Copy `/Users/miguel/git/training-docker-fundamentals/Docker_Fundamentals_20H.pdf` and `/Users/miguel/git/training-docker-fundamentals/GUIA_DEL_DOCENTE.pdf` into `public/docs/docker/docker-fundamentals-20h.pdf` and `public/docs/docker/guia-del-docente.pdf`, and verify both are valid non-empty PDFs (`file` and `ls -lh`).
- [x] 1.2 Copy the six screenshots from `/Users/miguel/git/poc-docker-cloud/images/` (`aws-container.png`, `aws-portal-container.png`, `azure-resource-group.png`, `azure-app-container.png`, `gcloud-container.png`, `gcloud-portal-container.png`) into `src/assets/docs/training-docker/` and verify all six are valid non-empty PNGs (`file` and `ls -lh`).

## 2. Docker Fundamentals Training Suite Topic Guide

- [x] 2.1 Author `src/content/docs/topics/training-docker/docker-fundamentals-suite.mdx` (`docKind: "topic"`, `topic: "Training & Docker"`, `topics: ["Training & Docker"]`, `repoUrl: "https://github.com/masalinas/training-docker-fundamentals"`) presenting a Mermaid 4-day curriculum & labs roadmap, quick index of all three repositories (`training-docker-fundamentals`, `poc-docker-cloud`, `poc-docker-remote`), Open/Download actions and lazy-loaded `<details>` + `<iframe>` previews for both PDFs under `/docs/docker/`, multi-cloud container deployment guides (AWS ECS Express Gateway, Azure ACI/ACA, GCP Cloud Run) with sanitized CLI snippets and the six embedded screenshots from `../../../../assets/docs/training-docker/`, and remote Docker Host administration (`poc-docker-remote`) comparing SSH, direct TCP `:2375`, and socket proxy container with TLS cautions; verify zero schema errors with `ASTRO_TELEMETRY_DISABLED=1 npm run check`.

## 3. End-to-End Integration Verification

- [x] 3.1 Run `npm test`, `ASTRO_TELEMETRY_DISABLED=1 npm run check`, and `ASTRO_TELEMETRY_DISABLED=1 npm run build`, and verify `dist/docs/training-docker/docker-fundamentals-suite/index.html`, `dist/docs/training-docker/docker-fundamentals-suite.md`, both `dist/docs/docker/*.pdf` assets, and all six WebP-optimized images are generated cleanly and appear in `/docs`, `dist/sitemap.xml`, `dist/llms.txt`, and Pagefind search under `"Training & Docker"`.
