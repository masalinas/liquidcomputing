# Tasks

## 1. Technical Specification PDF Asset

- [x] 1.1 Download `docs/tech-spec.pdf` from `https://raw.githubusercontent.com/masalinas/poc-gpu-fleet-sre-agent/master/docs/tech-spec.pdf` into `public/docs/poc-gpu-fleet-sre-agent-tech-spec.pdf` and verify it is a valid non-empty PDF (`file` and size check).

## 2. PoC Entry and Linked Project Documentation

- [x] 2.1 Author `src/content/pocs/poc-gpu-fleet-sre-agent.mdx` (`phase: "liquid"`, `topics: ["AI & Agents", "Kubernetes & DevOps"]`, `repoUrl: "https://github.com/masalinas/poc-gpu-fleet-sre-agent"`, `relatedDocs: ["/docs/projects/poc-gpu-fleet-sre-agent/tech-spec"]`) with the LangGraph safety workflow Mermaid diagram, structural safety invariants, 3 reproducible scenarios (`xid-79`, `oom-killed`, `gpu-fragmentation`), Quick Start with `uv`, and production path; verify zero schema errors with `ASTRO_TELEMETRY_DISABLED=1 npm run check`.
- [x] 2.2 Author `src/content/docs/projects/poc-gpu-fleet-sre-agent/tech-spec.mdx` (`docKind: "project"`, `projectSlug: "poc-gpu-fleet-sre-agent"`, `topics: ["AI & Agents", "Kubernetes & DevOps"]`) presenting the downloadable PDF card for `/docs/poc-gpu-fleet-sre-agent-tech-spec.pdf`, a lazy-loaded expandable `<details>` + `<iframe>` inline preview, and the production Kubernetes + NVIDIA DCGM + `AsyncPostgresSaver` integration guide; verify zero diagnostics with `ASTRO_TELEMETRY_DISABLED=1 npm run check`.

## 3. End-to-End Verification

- [x] 3.1 Run `npm test`, `ASTRO_TELEMETRY_DISABLED=1 npm run check`, and `ASTRO_TELEMETRY_DISABLED=1 npm run build`, and verify `/pocs/poc-gpu-fleet-sre-agent/index.html`, `/docs/projects/poc-gpu-fleet-sre-agent/tech-spec/index.html`, and `dist/docs/poc-gpu-fleet-sre-agent-tech-spec.pdf` are generated cleanly and appear in `/pocs`, `/docs`, `dist/index.html`, and the Pagefind index.
