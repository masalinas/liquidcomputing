# Design

## Context

See `proposal.md` for motivation and scope. `liquidcomputing` already supports multi-repository **Solid (Product)** entries under `src/content/products/`, linked per-project docs under `src/content/docs/projects/<slug>/`, and locally hosted PDF deliverables under `public/docs/`.

## Goals / Non-Goals

**Goals:**
- Publish **docketeer** at `/products/docketeer` as a flagship horizontally scalable Private RAG product, clearly contrasting its architecture with single-host [Veradoc](/products/veradoc).
- Expose all three module links (`Backend`, `Frontend`, `Store & Contracts`) cleanly via the `repositories` array.
- Host the 20-page compiled Technical Manual (`docketeer-store/docs/doc-technical.pdf`, 1.6 MB) at `/docs/docketeer-technical-manual.pdf` inside the linked Project Doc `/docs/projects/docketeer/architecture-and-delivery` alongside the Helm v3 + KEDA (AWS EKS / On-Prem GPU) delivery runbook.

**Non-Goals:**
- Modifying any existing Astro layouts, components, or schemas.
- Duplicating the full Helm templates or OpenAPI YAML in MDX (link directly to `docketeer-store`).

## Decisions

1. **Tag with `["AI & RAG", "Architecture", "Kubernetes & DevOps"]`**
   - **Rationale:** Connects `docketeer` in the Knowledge Map to the exact three clusters it bridges: Private RAG (alongside `Veradoc`), Architecture, and Kubernetes/KEDA operations (alongside `GPU Fleet SRE Agent`).

2. **Use a crisp ASCII architecture diagram matching the GitHub README style**
   - **Rationale:** Matches user preference for clean monospace diagrams that never break layout or syntax parsing on complex multi-pool architectures.

3. **Pair the product page with a Project Doc hosting `docketeer-technical-manual.pdf` + Helm/KEDA runbook**
   - **Rationale:** Keeps `/products/docketeer` focused on the evolution from Veradoc, hexagonal ports/adapters, 2-pool KEDA worker topology, and 3 zero-code-change deployment tiers, while `/docs/projects/docketeer/architecture-and-delivery` holds the 20-page Technical Manual PDF (with lazy `<details>` + `<iframe>` preview) and Kubernetes/EKS/On-Prem deployment commands.

## Risks / Trade-offs

- **Upstream Technical Manual PDF drift** → Mitigation: Link directly to `masalinas/docketeer/tree/master/docketeer-store` from both pages so readers can always inspect the latest specs, OpenAPI contract, and Helm charts.
