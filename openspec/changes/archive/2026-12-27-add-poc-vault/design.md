# Design

## Context

`liquidcomputing.io` already supports Liquid (PoC) catalog entries (`src/content/pocs/*.mdx`), locally bundled Astro-optimized images (`src/assets/pocs/<slug>/`), and interactive click-to-enlarge lightbox viewing for embedded images and Mermaid diagrams (see `proposal.md` for motivation).

## Goals / Non-Goals

**Goals:**
- Publish `poc-vault` cleanly as a content-only Liquid PoC entry under the existing `"IAM & Security"` topic without changing any Astro layouts, React components, or catalog schemas.
- Bundle the three selected visuals (`vault_architecture.drawio.png`, `docker_services.png`, `vault-portal.png`) locally under `src/assets/pocs/poc-vault/` for build-time WebP optimization and lightbox enlargement.
- Present all three Vault Agent + AppRole patterns (KV v2, PostgreSQL Static Role rotation, PKI dynamic mTLS) concisely in English with copy-pasteable verification commands and the KV vs. Database refresh comparison table.

**Non-Goals:**
- Including `vault-login.png` (omitted to keep visuals focused on architecture, runtime stack, and Vault portal).
- Creating a separate Project Doc page under `/docs/projects/poc-vault/` (no compiled PDF or multi-page documentation suite exists in the source repo).

## Decisions

### 1. Single PoC page under `"IAM & Security"`
- **Choice:** Author `src/content/pocs/poc-vault.mdx` with `phase: "liquid"`, `topics: ["IAM & Security"]`, and `repoUrl: "https://github.com/masalinas/poc-vault"`.
- **Rationale:** Groups HashiCorp Vault naturally alongside `poc-keycloak-token-exchange` in the Knowledge Map without adding extra topics or redundant project docs.

### 2. Local image bundling in `src/assets/pocs/poc-vault/`
- **Choice:** Copy `vault_architecture.drawio.png`, `docker_services.png`, and `vault-portal.png` into `src/assets/pocs/poc-vault/` and reference them via relative Markdown paths (`../../assets/pocs/poc-vault/...`).
- **Rationale:** Satisfies `lab-content-catalog` (no external image hotlinking) and automatically enables Astro WebP optimization plus the global media lightbox.

## Risks / Trade-offs

- **[Sample root tokens / unseal keys in source README]** → Omit any concrete lab tokens or unseal keys from the curated PoC article, showing clean placeholder commands instead.
