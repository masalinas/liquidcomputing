# Proposal

## Why

Two complementary Microsoft SQL Server training repositories — **`training-sqlserver`** (the 20-hour SQL Server 2025 DBA course featuring an 82-slide technical deck, official syllabus, DMV cheat sheets, per-module `labs/`, and `us/` practical use cases) and **`training-sqlserver-warehouse`** (an agentic Spec-Driven Development lab pairing Antigravity CLI, OpenSpec, and `mssql_mcp_server` against a VirtualBox Windows 11 SQL Server instance over NAT port 1433) — form one cohesive database engineering curriculum. Grouping them under a single curated **Topic Field Manual** guide in **`Training & SQL Server`** (paralleling `Training & Kubernetes` and `Training & Docker`) with locally hosted PDFs, sanitized MCP configuration, and bundled screenshots makes the full curriculum discoverable as one unified learning hub.

## What Changes

- Copy five compiled PDF deliverables (~4.2 MB combined) from `/Users/miguel/git/training-sqlserver/` into `public/docs/sqlserver/` with clean kebab-case filenames:
  - `public/docs/sqlserver/sql-server-dba-20h.pdf` (from `curso_sql_server_dba_20h.pdf`, 82 slides, 1.4 MB)
  - `public/docs/sqlserver/sql-server-dba-syllabus.pdf` (from `temario_sql_server_database_admin.pdf`, 37 KB)
  - `public/docs/sqlserver/sql-server-dmvs-cheatsheet-summary.pdf` (from `labs/lab303-dmv-dmf/Cheat sheet DMVs SQL Server Resume.pdf`, 1.5 MB)
  - `public/docs/sqlserver/sql-server-dmvs-cheatsheet-detail.pdf` (from `labs/lab303-dmv-dmf/Cheat sheet DMVs SQL ServerDetail.pdf`, 331 KB)
  - `public/docs/sqlserver/sql-server-versions-overview.pdf` (from `docs/diapo_versiones_sql_server.pdf`, 1.0 MB)
  *(Excluding the QA render artifact `presentacion/qa/full_deck/curso_sql_server_dba_25h.pdf`; `GUIA_DEL_DOCENTE.pdf` is not present in the local repository and is omitted.)*
- Copy the VirtualBox NAT port-forwarding screenshot from `/Users/miguel/git/training-sqlserver-warehouse/images/regla-reenvio-virtualbox.png` into `src/assets/docs/training-sqlserver/virtualbox-nat-port-forwarding.png`.
- Add the standalone Topic Field Manual guide `src/content/docs/topics/training-sqlserver/sql-server-dba-suite.mdx` (`/docs/training-sqlserver/sql-server-dba-suite`) tagged with `topic: "Training & SQL Server"` and `topics: ["Training & SQL Server"]`, with `repoUrl: "https://github.com/masalinas/training-sqlserver"`, presenting:
  - A Mermaid curriculum & agentic lab learning-path diagram
  - Quick repository index linking both `masalinas/training-sqlserver` and `masalinas/training-sqlserver-warehouse`
  - 20-hour SQL Server 2025 DBA curriculum breakdown (Module 0 through Module 4, including native `VECTOR` tables/RAG, DMVs, Always On AG, backups/PITR, and SSIS) plus `labs/` and `us/` coverage
  - Locally hosted PDF deliverable cards with direct Open/Download actions and lazy-loaded `<details>` + `<iframe>` previews
  - Agentic SQL Server Warehouse Lab (`training-sqlserver-warehouse`) documenting the Host → VirtualBox NAT (`127.0.0.1:1433 -> 10.0.2.15:1433`) + Windows Firewall setup, lightbox-zoomable screenshot, sanitized `mcp_config.json` (placeholder password instead of hardcoded credentials), and the 6-change OpenSpec workflow (`model.sql`, `mocks.sql`, `queries.sql`, `results.md`).

## Capabilities

### New Capabilities
- *(None)*

### Modified Capabilities
- `lab-docs`: Extend `Locally hosted PDF deliverables in documentation guides` with a scenario covering the **Microsoft SQL Server DBA (20H) & Agentic MCP Lab Suite** (`/docs/training-sqlserver/sql-server-dba-suite`), its two repository references, and its five locally hosted PDF deliverables under `/docs/sqlserver/`.

## Impact

- **New static PDF assets:** 5 PDFs under `public/docs/sqlserver/` (~4.2 MB total).
- **New bundled image asset:** 1 PNG screenshot under `src/assets/docs/training-sqlserver/` optimized to WebP by Astro at build time.
- **New content file:** `src/content/docs/topics/training-sqlserver/sql-server-dba-suite.mdx`.
- **Automatic downstream integration:** Astro build adds the `"Training & SQL Server"` topic node in the Knowledge Map and updates `/docs`, the paginated Curated Catalog Overview, `/sitemap.xml`, `/llms.txt`, `/llms-full.txt`, `.md` mirror, JSON-LD, and Pagefind search without modifying any layout or component code.
