# Spec Delta

## MODIFIED Requirements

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
