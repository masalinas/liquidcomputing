# Proposal

## Why

The `masalinas/poc-gpu-fleet-sre-agent` repository delivers a reference **GPU Fleet SRE Agent** built in strict async Python 3.12+ with LangGraph, LangChain, and Pydantic v2, demonstrating structurally safe operational AI agents for Kubernetes GPU clusters (separating read-only diagnostic triage from policy-checked, Human-in-the-Loop gated mutations) along with a compiled technical specification PDF (`docs/tech-spec.pdf`). Publishing it as a **Liquid (PoC)** entry under **`AI & Agents`** and **`Kubernetes & DevOps`** with its linked project documentation brings agentic SRE operations into the Liquid Computing catalog and Knowledge Map.

## What Changes

- Add a new **Liquid (PoC)** catalog entry at `src/content/pocs/poc-gpu-fleet-sre-agent.mdx` (`/pocs/poc-gpu-fleet-sre-agent`) with `phase: "liquid"`, `topics: ["AI & Agents", "Kubernetes & DevOps"]`, `repoUrl: "https://github.com/masalinas/poc-gpu-fleet-sre-agent"`, and `relatedDocs: ["/docs/projects/poc-gpu-fleet-sre-agent/tech-spec"]`.
- Download `docs/tech-spec.pdf` (~667 KB) from `masalinas/poc-gpu-fleet-sre-agent` into `public/docs/poc-gpu-fleet-sre-agent-tech-spec.pdf`.
- Add a linked **Project Doc** at `src/content/docs/projects/poc-gpu-fleet-sre-agent/tech-spec.mdx` (`/docs/projects/poc-gpu-fleet-sre-agent/tech-spec`, `docKind: "project"`, `projectSlug: "poc-gpu-fleet-sre-agent"`) presenting the downloadable PDF deliverable, lazy-loaded inline `<details>` + `<iframe>` preview, architectural invariants, and production deployment roadmap (Kubernetes + NVIDIA DCGM + `AsyncPostgresSaver`).

## Capabilities

### New Capabilities

_(None — extends existing `lab-docs` capability.)_

### Modified Capabilities

- `lab-docs`: Extend `Locally hosted PDF deliverables in documentation guides` to cover the per-project technical specification PDF deliverable for `poc-gpu-fleet-sre-agent` at `/docs/projects/poc-gpu-fleet-sre-agent/tech-spec`.

## Impact

- **Content & Assets:**
  - `src/content/pocs/poc-gpu-fleet-sre-agent.mdx`
  - `src/content/docs/projects/poc-gpu-fleet-sre-agent/tech-spec.mdx`
  - `public/docs/poc-gpu-fleet-sre-agent-tech-spec.pdf`
- **Generated Projections:**
  - Automatically updates `/pocs`, `/docs` (Project Documentation), the Home **Curated Catalog Overview (`LabIndex`)** under `Liquid · PoCs`, `Docs`, `AI & Agents`, and `Kubernetes & DevOps`, the **Knowledge Map** (bidirectional `GPU Fleet SRE Agent` ⇢ `Tech Spec` under `AI & Agents` and `Kubernetes & DevOps`), and **Pagefind** search.
