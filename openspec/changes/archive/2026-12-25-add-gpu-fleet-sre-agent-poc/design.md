# Design

## Context

See `proposal.md` for motivation and scope. `liquidcomputing` already supports **Liquid (PoC)** entries under `src/content/pocs/` bidirectionally linked to per-project documentation under `src/content/docs/projects/<slug>/` and locally hosted PDFs under `public/docs/`.

## Goals / Non-Goals

**Goals:**
- Publish `masalinas/poc-gpu-fleet-sre-agent` as a curated PoC at `/pocs/poc-gpu-fleet-sre-agent` under `AI & Agents` and `Kubernetes & DevOps`.
- Visualize the LangGraph safety workflow (`triage_llm → synthesize_report → policy_check → hitl_approval → execute_remediate → verify_cluster`) using a native theme-compatible Mermaid flowchart.
- Provide a linked project doc at `/docs/projects/poc-gpu-fleet-sre-agent/tech-spec` hosting `public/docs/poc-gpu-fleet-sre-agent-tech-spec.pdf` (~667 KB) with Open/Download actions and a lazy-loaded inline `<details>` + `<iframe>` preview.

**Non-Goals:**
- Hosting `docs/tech-spec.html` (the compiled PDF is the portable deliverable).
- Modifying any existing Astro layouts, components, or schemas.

## Decisions

1. **Introduce the `AI & Agents` topic paired with `Kubernetes & DevOps`**
   - **Rationale:** Matches the site's English topic taxonomy (`AI & Deep Learning`, `Kubernetes & DevOps`, etc.) and links the PoC into the existing `Kubernetes & DevOps` cluster in the Knowledge Map while carving out a dedicated `AI & Agents` domain.

2. **Pair the PoC entry with a linked `docKind: "project"` specification page**
   - **Rationale:** Keeps `/pocs/poc-gpu-fleet-sre-agent` focused on the engineering story, architecture diagram, and runnable scenarios, while `/docs/projects/poc-gpu-fleet-sre-agent/tech-spec` surfaces the full compiled technical specification PDF (`docs/tech-spec.pdf`) and production adapter checklist. In the Knowledge Map, the project doc connects cleanly via the dashed `Entry ↔ Doc` arc without redundant topic shortcuts.

## Risks / Trade-offs

- **Upstream PDF updates** → Mitigation: Link directly to `masalinas/poc-gpu-fleet-sre-agent` from both the PoC and project doc header so readers can always inspect the latest source and tests.
