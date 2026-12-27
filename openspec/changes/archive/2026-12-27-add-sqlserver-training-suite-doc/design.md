# Design

## Context

`liquidcomputing` organizes multi-repository training curricula as standalone **Topic Field Manual** guides (`docKind: "topic"`) under `src/content/docs/topics/<topic-slug>/`, as established by:
- `Training & Kubernetes` (`/docs/training-kubernetes/cka-training-suite`)
- `Training & Docker` (`/docs/training-docker/docker-fundamentals-suite`)

This change applies the exact same architecture to **`Training & SQL Server`** by grouping `masalinas/training-sqlserver` and `masalinas/training-sqlserver-warehouse` into a single, English-language Field Manual guide with locally hosted PDFs and bundled visuals.

## Goals / Non-Goals

**Goals:**
- Publish one cohesive Field Manual page at `/docs/training-sqlserver/sql-server-dba-suite` under topic **`Training & SQL Server`**.
- Host the 5 clean PDF deliverables from `training-sqlserver` under `public/docs/sqlserver/` with kebab-case filenames, direct Open/Download links, and lazy-loaded `<details>` + `<iframe>` previews.
- Bundle the VirtualBox NAT port-forwarding screenshot under `src/assets/docs/training-sqlserver/` so Astro optimizes it to WebP and `MediaLightbox` enables click-to-zoom automatically.
- Document both the 20-hour SQL Server 2025 DBA curriculum (Modules 0–4, `labs/`, `us/`) and the 6-change agentic OpenSpec + `mssql_mcp_server` workflow from `training-sqlserver-warehouse`.
- Sanitize all sensitive credentials (`<SQL_SERVER_SA_PASSWORD>`) and local user paths (`/path/to/mssql_mcp_server/...`) in `mcp_config.json`.

**Non-Goals:**
- Creating separate PoC or Product catalog entries for either repository.
- Hosting the QA render artifact (`curso_sql_server_dba_25h.pdf`) or fabricating the absent `GUIA_DEL_DOCENTE.pdf`.
- Modifying any Astro layouts, components, schemas, or client scripts.

## Decisions

1. **Single Topic Field Manual under `Training & SQL Server`:**
   - File: `src/content/docs/topics/training-sqlserver/sql-server-dba-suite.mdx`
   - Frontmatter: `docKind: "topic"`, `topic: "Training & SQL Server"`, `topics: ["Training & SQL Server"]`, `repoUrl: "https://github.com/masalinas/training-sqlserver"`, `order: 1`.
   - Keeps both repositories discoverable together under one Knowledge Map topic node while preserving the established `Training & <Technology>` naming pattern.

2. **Normalized Static PDF Asset Paths (`public/docs/sqlserver/`):**
   - Rename source PDFs with spaces/Spanish prefixes to URL-safe kebab-case filenames:
     - `sql-server-dba-20h.pdf`
     - `sql-server-dba-syllabus.pdf`
     - `sql-server-dmvs-cheatsheet-summary.pdf`
     - `sql-server-dmvs-cheatsheet-detail.pdf`
     - `sql-server-versions-overview.pdf`
   - Render each PDF with an action bar (`Open PDF` + `Download`) and a collapsed `<details>` containing `<iframe loading="lazy">` so initial page load remains lightweight.

3. **Mermaid Diagram Formatting:**
   - Avoid leading numbered-list prefixes (`1.`, `2.`) inside Mermaid node labels (use `Module 0:`, `Module 1:`, `Agentic Lab:` instead) so Markdown/Mermaid parsers never misinterpret labels.

4. **Credential Sanitization:**
   - Replace the hardcoded `sa` password (`!Thingtrack2010`) and `/home/miguel/...` path from `training-sqlserver-warehouse/README.md` with `<SQL_SERVER_SA_PASSWORD>` and `/path/to/mssql_mcp_server/.venv/bin/python`, explicitly noting least-privilege/secret-management best practices.

## Risks / Trade-offs

- **Repository size (+4.2 MB PDFs):** Five PDFs totaling ~4.2 MB is well within static GitHub Pages limits and lighter than the CKA suite (~19 MB).
- **Missing Instructor Guide PDF:** `GUIA_DEL_DOCENTE.pdf` is referenced in `training-sqlserver/README.md` but absent from the repository; the guide notes that the 82-slide deck contains full speaker notes and omits any broken link to `GUIA_DEL_DOCENTE.pdf`.
