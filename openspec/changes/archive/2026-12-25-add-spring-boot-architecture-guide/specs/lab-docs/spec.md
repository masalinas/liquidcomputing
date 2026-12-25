# Spec Delta

## ADDED Requirements

### Requirement: Optional source repository link for standalone topic guides
The system SHALL allow standalone topic documentation entries (`docKind: "topic"`) to declare an optional `repoUrl` pointing to a backing *Docs-as-Code* repository and SHALL display a safe external link (`target="_blank"`, `rel="noopener noreferrer"`) in the documentation header when present.

#### Scenario: Topic guide declares a backing repository URL
- **WHEN** a visitor opens a standalone topic documentation page whose frontmatter specifies a valid `repoUrl`
- **THEN** the documentation header displays a link to that repository opening safely in a new tab (`rel="noopener noreferrer"`)

#### Scenario: Topic guide omits repository URL
- **WHEN** a visitor opens a standalone topic documentation page without `repoUrl`
- **THEN** the documentation page renders normally without displaying a repository link in the header

### Requirement: Locally hosted PDF deliverables in documentation guides
The system SHALL serve compiled PDF deliverables referenced by documentation guides as static assets under `/docs/<filename>.pdf` so visitors can read them directly in the browser or download them from the site without relying on third-party raw file redirects.

#### Scenario: Visitor accesses the Spring Boot 3.5 Microservices Architecture Guide
- **WHEN** a visitor navigates to `/docs/architecture/spring-boot-microservices-guide`
- **THEN** the page displays the guide's hero image, direct read/download links to both the English edition (`/docs/guia-arquitectura-microservicios-springboot-3.5_en.pdf`) and Spanish edition (`/docs/guia-arquitectura-microservicios-springboot-3.5.pdf`), an expandable inline PDF preview, and a link to the `masalinas/doc-spring-software-architect` repository
