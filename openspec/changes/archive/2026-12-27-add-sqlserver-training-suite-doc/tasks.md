# Tasks

## 1. Static PDF & Image Assets
- [x] 1.1 Copy the 5 approved PDF deliverables from `/Users/miguel/git/training-sqlserver/` to `public/docs/sqlserver/` (`sql-server-dba-20h.pdf`, `sql-server-dba-syllabus.pdf`, `sql-server-dmvs-cheatsheet-summary.pdf`, `sql-server-dmvs-cheatsheet-detail.pdf`, `sql-server-versions-overview.pdf`).
- [x] 1.2 Copy `/Users/miguel/git/training-sqlserver-warehouse/images/regla-reenvio-virtualbox.png` to `src/assets/docs/training-sqlserver/virtualbox-nat-port-forwarding.png`.

## 2. Topic Field Manual Guide Authoring
- [x] 2.1 Create `src/content/docs/topics/training-sqlserver/sql-server-dba-suite.mdx` with `docKind: "topic"`, `topic: "Training & SQL Server"`, `topics: ["Training & SQL Server"]`, `repoUrl: "https://github.com/masalinas/training-sqlserver"`, and complete English documentation covering:
  - Mermaid learning-path diagram and quick repository index (`training-sqlserver` and `training-sqlserver-warehouse`)
  - 20-hour SQL Server 2025 DBA curriculum (Modules 0–4, `labs/`, `us/`) and locally hosted PDF deliverable cards (Open, Download, lazy `<details>` + `<iframe>` previews)
  - Agentic SQL Server Warehouse Lab (`training-sqlserver-warehouse`) with VirtualBox NAT port-forwarding architecture, lightbox-zoomable screenshot, sanitized `mcp_config.json`, and 6-change OpenSpec workflow

## 3. Verification
- [x] 3.1 Run `npm test`, `ASTRO_TELEMETRY_DISABLED=1 npm run check`, and `ASTRO_TELEMETRY_DISABLED=1 npm run build` and verify zero errors, valid `/docs/training-sqlserver/sql-server-dba-suite/` output, all 5 PDFs copied to `dist/docs/sqlserver/`, and no leaked credentials.
