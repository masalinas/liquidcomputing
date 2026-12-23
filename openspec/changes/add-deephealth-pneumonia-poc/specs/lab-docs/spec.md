# Spec Delta

## MODIFIED Requirements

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
