# Proposal

## Why

**docketeer** (`https://github.com/masalinas/docketeer`) is a private, horizontally scalable RAG platform representing the production-scale evolution of **Veradoc**: contract-first across three modules (`docketeer-backend`, `docketeer-frontend`, and `docketeer-store`), featuring PostgreSQL 16 metadata + SHA-256 deduplication, Valkey/Redis 7 Streams with two independently KEDA-autoscaled worker pools (`worker-parse` with Docling/OCR and `worker-embed` with Qdrant hybrid dense+BM25), zero-code-change multi-tier inference adapters (Ollama CPU, On-Prem RTX 5090 vLLM + Infinity, and AWS EKS + Bedrock + IRSA), a React 19 streaming SSE workspace with verifiable `SourceCitation` cards, and a 20-page compiled Technical Manual (`docketeer-store/docs/doc-technical.pdf`). Publishing `docketeer` as a **Solid (Product)** alongside its linked architecture & Kubernetes/KEDA delivery documentation completes the Private RAG progression in Liquid Computing from single-host [Veradoc](/products/veradoc) to horizontally scalable cluster deployment.

## What Changes

- Add a new **Solid (Product)** catalog entry at `src/content/products/docketeer.mdx` (`/products/docketeer`) with `title: "docketeer"`, `phase: "solid"`, `topics: ["AI & RAG", "Architecture", "Kubernetes & DevOps"]`, `repositories` listing all 3 modules (`Backend`, `Frontend`, `Store & Contracts`), and `relatedDocs: ["/docs/projects/docketeer/architecture-and-delivery"]`.
- Copy `docketeer-store/docs/doc-technical.pdf` (20 pages, 1.6 MB) from `/Users/miguel/git/docketeer/` into `public/docs/docketeer-technical-manual.pdf`.
- Add a linked **Project Doc** at `src/content/docs/projects/docketeer/architecture-and-delivery.mdx` (`/docs/projects/docketeer/architecture-and-delivery`, `docKind: "project"`, `projectSlug: "docketeer"`) presenting the downloadable 20-page Technical Manual PDF card + lazy-loaded `<details>` + `<iframe>` inline preview, plus the Kubernetes Helm v3 + KEDA delivery runbook (AWS EKS + Bedrock + IRSA and On-Premises NVIDIA GPU profiles).

## Capabilities

### New Capabilities

_(None — extends existing `lab-docs` capability.)_

### Modified Capabilities

- `lab-docs`: Extend `Locally hosted PDF deliverables in documentation guides` to cover the per-project 20-page Technical Manual PDF deliverable for `docketeer` at `/docs/projects/docketeer/architecture-and-delivery`.

## Impact

- **Content & Assets:**
  - `src/content/products/docketeer.mdx`
  - `src/content/docs/projects/docketeer/architecture-and-delivery.mdx`
  - `public/docs/docketeer-technical-manual.pdf`
- **Generated Projections:**
  - Automatically updates `/products`, `/docs` (Project Documentation), Home **Curated Catalog Overview (`LabIndex`)** under `Solid · Products`, `Docs`, `AI & RAG`, `Architecture`, and `Kubernetes & DevOps`, the **Knowledge Map**, and **Pagefind** search.
