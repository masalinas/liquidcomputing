# Spec Delta

## MODIFIED Requirements

### Requirement: Locally hosted PDF deliverables in documentation guides
The system SHALL serve compiled PDF deliverables referenced by documentation guides as static assets under `/docs/<filename>.pdf` so visitors can read them directly in the browser or download them from the site without relying on third-party raw file redirects.

#### Scenario: Visitor accesses the Spring Boot 3.5 Microservices Architecture Guide
- **WHEN** a visitor navigates to `/docs/architecture/spring-boot-microservices-guide`
- **THEN** the page displays the guide's hero image, direct read/download links to both the English edition (`/docs/guia-arquitectura-microservicios-springboot-3.5_en.pdf`) and Spanish edition (`/docs/guia-arquitectura-microservicios-springboot-3.5.pdf`), an expandable inline PDF preview, and a link to the `masalinas/doc-spring-software-architect` repository

#### Scenario: Visitor accesses the GPU Fleet SRE Agent Technical Specification
- **WHEN** a visitor navigates to `/docs/projects/poc-gpu-fleet-sre-agent/tech-spec`
- **THEN** the page links back to the parent PoC (`/pocs/poc-gpu-fleet-sre-agent`) and repository (`masalinas/poc-gpu-fleet-sre-agent`), and provides direct read/download links and an expandable inline preview for `/docs/poc-gpu-fleet-sre-agent-tech-spec.pdf`
