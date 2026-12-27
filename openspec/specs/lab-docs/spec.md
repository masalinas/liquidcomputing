# lab-docs Specification

## Purpose

Provides dual-mode technical documentation under `/docs` supporting both standalone topic-based Field Manual guides and per-project deep documentation cross-linked with Liquid Computing PoC and Product entries.

## Requirements

### Requirement: Dual-mode documentation hierarchy
The system SHALL support two documentation modes under `/docs`:
1. **Topic guides** at `/docs/<topic>/<slug>` for reusable, cross-cutting engineering knowledge (e.g., IAM & Security, Kubernetes & DevOps, IoT & Node-RED, Architecture).
2. **Per-project documentation** at `/docs/projects/<project-slug>/<page>` for multi-page technical references belonging to a specific PoC or Product.

#### Scenario: Visitor browses the documentation hub
- **WHEN** a visitor navigates to `/docs`
- **THEN** the system displays clearly separated sections for Topic Field Manual guides and Project Documentation with links to available articles

#### Scenario: Visitor reads a topic guide or project doc page
- **WHEN** a visitor navigates to `/docs/<topic>/<slug>` or `/docs/projects/<project-slug>/<page>`
- **THEN** the system renders the formatted documentation page alongside a structured sidebar reflecting its section and a table of contents for in-page headings

### Requirement: Bidirectional cross-linking between catalog and documentation
The system SHALL link PoC and Product entries to their associated documentation pages, and link per-project documentation pages back to their parent PoC or Product overview and associated source repository or repositories.

#### Scenario: Catalog entry has associated project or topic docs
- **WHEN** a PoC or Product entry references related documentation paths or has matching pages under `/docs/projects/<slug>/`
- **THEN** the catalog detail page displays direct links to those documentation pages

#### Scenario: Visitor reads per-project documentation
- **WHEN** a visitor views a page under `/docs/projects/<project-slug>/<page>`
- **THEN** the page provides a direct navigation link back to the corresponding PoC or Product entry in the catalog

#### Scenario: Parent catalog entry declares multiple source repositories
- **WHEN** a visitor views a page under `/docs/projects/<project-slug>/<page>` whose parent PoC or Product defines a non-empty `repositories` list
- **THEN** the project documentation header displays labeled external links to every repository declared by the parent entry opening safely in a new tab (`rel="noopener noreferrer"`)

### Requirement: Rich technical authoring primitives in docs
The system SHALL render syntax-highlighted code blocks, structured headings with anchor links, and Mermaid diagrams within documentation pages.

#### Scenario: Documentation page includes code and Mermaid diagrams
- **WHEN** a visitor opens a documentation page containing fenced code blocks and Mermaid diagrams
- **THEN** code blocks render with syntax highlighting and Mermaid blocks render as theme-compatible diagrams

#### Scenario: Visitor enlarges an image or Mermaid diagram inside documentation
- **WHEN** a visitor clicks an embedded image or rendered Mermaid diagram inside a documentation page
- **THEN** the system opens the accessible lightbox modal displaying the enlarged image or diagram with keyboard (`Escape`, `ArrowLeft`, `ArrowRight`) and backdrop dismissal support

### Requirement: Starter documentation seed set
The system SHALL include initial starter documentation covering at least one standalone topic guide and at least one per-project documentation set linked to a starter catalog entry.

#### Scenario: Initial docs navigation is populated
- **WHEN** the site is built from the initial repository state
- **THEN** `/docs` lists both starter topic guides and starter project documentation with valid, working routes and cross-links

### Requirement: Optional source repository link for standalone topic guides
The system SHALL allow standalone topic documentation entries (`docKind: "topic"`) to declare an optional `repoUrl` pointing to a backing *Docs-as-Code* repository and SHALL display a safe external link (`target="_blank"`, `rel="noopener noreferrer"`) in the documentation header when present.

#### Scenario: Topic guide declares a backing repository URL
- **WHEN** a visitor opens a standalone topic documentation page whose frontmatter specifies a valid `repoUrl`
- **THEN** the documentation header displays a link to that repository opening safely in a new tab (`rel="noopener noreferrer"`)

#### Scenario: Topic guide omits repository URL
- **WHEN** a visitor opens a standalone topic documentation page without `repoUrl`
- **THEN** the documentation page renders normally without displaying a repository link in the header

### Requirement: Locally hosted PDF deliverables in documentation guides
The system SHALL serve compiled PDF deliverables referenced by documentation guides as static assets under `/docs/<filename>.pdf` (or `/docs/<subdir>/<filename>.pdf`) so visitors can read them directly in the browser or download them from the site without relying on third-party raw file redirects.

#### Scenario: Visitor accesses the Spring Boot 3.5 Microservices Architecture Guide
- **WHEN** a visitor navigates to `/docs/architecture/spring-boot-microservices-guide`
- **THEN** the page displays the guide's hero image, direct read/download links to both the English edition (`/docs/guia-arquitectura-microservicios-springboot-3.5_en.pdf`) and Spanish edition (`/docs/guia-arquitectura-microservicios-springboot-3.5.pdf`), an expandable inline PDF preview, and a link to the `masalinas/doc-spring-software-architect` repository

#### Scenario: Visitor accesses the Spring Boot Software Architect 101 Interview Workbook
- **WHEN** a visitor navigates to `/docs/architecture/spring-boot-101-interview-workbook`
- **THEN** the page displays the workbook's cover image, direct read/download links to both the English edition (`/docs/spring-boot-architect-interview-workbook_en.pdf`) and Spanish edition (`/docs/spring-boot-architect-interview-workbook.pdf`), an expandable inline PDF preview, and a link to the `masalinas/doc-spring-101-software-architect` repository

#### Scenario: Visitor accesses the GPU Fleet SRE Agent Technical Specification
- **WHEN** a visitor navigates to `/docs/projects/poc-gpu-fleet-sre-agent/tech-spec`
- **THEN** the page links back to the parent PoC (`/pocs/poc-gpu-fleet-sre-agent`) and repository (`masalinas/poc-gpu-fleet-sre-agent`), and provides direct read/download links and an expandable inline preview for `/docs/poc-gpu-fleet-sre-agent-tech-spec.pdf`

#### Scenario: Visitor accesses the docketeer Architecture & Delivery Guide
- **WHEN** a visitor navigates to `/docs/projects/docketeer/architecture-and-delivery`
- **THEN** the page links back to the parent Product (`/products/docketeer`) and its three module repositories (`Backend`, `Frontend`, `Store & Contracts`), and provides direct read/download links and an expandable inline preview for `/docs/docketeer-technical-manual.pdf`

#### Scenario: Visitor accesses the my-hackstem Documentation & Pitch Pack
- **WHEN** a visitor navigates to `/docs/projects/my-hackstem/documentation-and-pitch`
- **THEN** the page links back to the parent PoC (`/pocs/my-hackstem`) and repository (`masalinas/my-hackstem`), and provides direct read/download links and expandable inline previews for `/docs/my-hackstem-technical-analysis.pdf`, `/docs/my-hackstem-functional-manual.pdf`, and `/docs/my-hackstem-pitch-presentation.pdf`

#### Scenario: Visitor accesses the Store Platform (poc-springboot-kafka) Technical Architecture Guide
- **WHEN** a visitor navigates to `/docs/projects/poc-springboot-kafka/technical-architecture`
- **THEN** the page links back to the parent PoC (`/pocs/poc-springboot-kafka`) and its four module repositories (`Store & Contracts`, `Product Service`, `Stock Service`, `Web Portal`), and provides direct read/download links and an expandable inline preview for `/docs/poc-springboot-kafka-tech-doc.pdf`

#### Scenario: Visitor accesses the Kubernetes Administrator (CKA) Training & Labs Suite
- **WHEN** a visitor navigates to `/docs/training-kubernetes/cka-training-suite`
- **THEN** the page groups all 13 CKA training repositories across four learning pillars with safe external GitHub links (`rel="noopener noreferrer"`), includes a Mermaid learning-path diagram, and provides direct read/download links and lazy-loaded inline previews for all 13 locally hosted PDF deliverables under `/docs/cka/`

#### Scenario: Visitor accesses the Docker Fundamentals (20H) Training & Labs Suite
- **WHEN** a visitor navigates to `/docs/training-docker/docker-fundamentals-suite`
- **THEN** the page links to `masalinas/training-docker-fundamentals` as the primary course repository alongside `masalinas/poc-docker-cloud` and `masalinas/poc-docker-remote`, provides direct read/download links and lazy-loaded inline previews for `/docs/docker/docker-fundamentals-20h.pdf` and `/docs/docker/guia-del-docente.pdf`, and renders locally bundled multi-cloud deployment screenshots

#### Scenario: Visitor accesses the Microsoft SQL Server DBA (20H) & Agentic MCP Lab Suite
- **WHEN** a visitor navigates to `/docs/training-sqlserver/sql-server-dba-suite`
- **THEN** the page links to `masalinas/training-sqlserver` as the primary course repository alongside `masalinas/training-sqlserver-warehouse`, provides direct read/download links and lazy-loaded inline previews for all five locally hosted PDF deliverables under `/docs/sqlserver/` (`/docs/sqlserver/sql-server-dba-20h.pdf`, `/docs/sqlserver/sql-server-dba-syllabus.pdf`, `/docs/sqlserver/sql-server-dmvs-cheatsheet-summary.pdf`, `/docs/sqlserver/sql-server-dmvs-cheatsheet-detail.pdf`, and `/docs/sqlserver/sql-server-versions-overview.pdf`), renders the locally bundled VirtualBox NAT port-forwarding screenshot, and sanitizes all SQL Server credentials in configuration snippets

#### Scenario: Visitor accesses the Advanced Analytics & Cognitive Intelligence (15H) Training Guide
- **WHEN** a visitor navigates to `/docs/training-cognitive-analytics/advanced-analytics-cognitive-ai`
- **THEN** the page links to `masalinas/training-analisis-cognitivo` as the backing course repository, renders a Mermaid 15-hour curriculum roadmap across Modules 0–6, details the five hands-on Python labs and EU AI Act capstone, and provides direct read/download links and a lazy-loaded inline preview for `/docs/cognitive-analytics/advanced-analytics-cognitive-ai-15h.pdf`
