# Tasks

## 1. Technical Manual PDF Asset

- [x] 1.1 Copy `/Users/miguel/git/docketeer/docketeer-store/docs/doc-technical.pdf` into `public/docs/docketeer-technical-manual.pdf` and verify it is a valid non-empty 20-page PDF (`file` and `ls -lh`).

## 2. docketeer Product Page and Linked Architecture & Delivery Guide

- [x] 2.1 Author `src/content/products/docketeer.mdx` (`title: "docketeer"`, `phase: "solid"`, `topics: ["AI & RAG", "Architecture", "Kubernetes & DevOps"]`, `repositories` listing `Backend`, `Frontend`, and `Store & Contracts`, `relatedDocs: ["/docs/projects/docketeer/architecture-and-delivery"]`) covering its evolution from [Veradoc](/products/veradoc), the ASCII architecture diagram, hexagonal ports/adapters, two independently scaled worker pools (`worker-parse` & `worker-embed`), the 3 zero-code-change deployment tiers (Dev CPU, On-Prem RTX 5090 GPU, AWS EKS/Bedrock), and cURL walkthrough; verify zero schema errors with `ASTRO_TELEMETRY_DISABLED=1 npm run check`.
- [x] 2.2 Author `src/content/docs/projects/docketeer/architecture-and-delivery.mdx` (`docKind: "project"`, `projectSlug: "docketeer"`, `topics: ["AI & RAG", "Architecture", "Kubernetes & DevOps"]`) presenting the downloadable 20-page Technical Manual PDF card (`/docs/docketeer-technical-manual.pdf`) with a lazy-loaded expandable `<details>` + `<iframe>` inline preview, plus the Helm v3 + KEDA Kubernetes delivery runbook (AWS EKS + IRSA + Bedrock and On-Premises NVIDIA GPU profiles); verify zero diagnostics with `ASTRO_TELEMETRY_DISABLED=1 npm run check`.

## 3. End-to-End Verification

- [x] 3.1 Run `npm test`, `ASTRO_TELEMETRY_DISABLED=1 npm run check`, and `ASTRO_TELEMETRY_DISABLED=1 npm run build`, and verify `/products/docketeer/index.html`, `/docs/projects/docketeer/architecture-and-delivery/index.html`, and `dist/docs/docketeer-technical-manual.pdf` are generated cleanly with all 3 repository links and appear in `/products`, `/docs`, `dist/index.html`, and Pagefind search.
