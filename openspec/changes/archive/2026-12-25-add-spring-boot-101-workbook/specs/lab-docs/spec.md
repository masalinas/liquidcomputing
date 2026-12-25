# Spec Delta

## MODIFIED Requirements

### Requirement: Locally hosted PDF deliverables in documentation guides
The system SHALL serve compiled PDF deliverables referenced by documentation guides as static assets under `/docs/<filename>.pdf` so visitors can read them directly in the browser or download them from the site without relying on third-party raw file redirects.

#### Scenario: Visitor accesses the Spring Boot 3.5 Microservices Architecture Guide
- **WHEN** a visitor navigates to `/docs/architecture/spring-boot-microservices-guide`
- **THEN** the page displays the guide's hero image, direct read/download links to both the English edition (`/docs/guia-arquitectura-microservicios-springboot-3.5_en.pdf`) and Spanish edition (`/docs/guia-arquitectura-microservicios-springboot-3.5.pdf`), an expandable inline PDF preview, and a link to the `masalinas/doc-spring-software-architect` repository

#### Scenario: Visitor accesses the Spring Boot Software Architect 101 Interview Workbook
- **WHEN** a visitor navigates to `/docs/architecture/spring-boot-101-interview-workbook`
- **THEN** the page displays the workbook's cover image, direct read/download links to both the English edition (`/docs/spring-boot-architect-interview-workbook_en.pdf`) and Spanish edition (`/docs/spring-boot-architect-interview-workbook.pdf`), an expandable inline PDF preview, and a link to the `masalinas/doc-spring-101-software-architect` repository
