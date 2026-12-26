# Spec Delta

## MODIFIED Requirements

### Requirement: Rich technical authoring primitives in docs
The system SHALL render syntax-highlighted code blocks, structured headings with anchor links, and Mermaid diagrams within documentation pages.

#### Scenario: Documentation page includes code and Mermaid diagrams
- **WHEN** a visitor opens a documentation page containing fenced code blocks and Mermaid diagrams
- **THEN** code blocks render with syntax highlighting and Mermaid blocks render as theme-compatible diagrams

#### Scenario: Visitor enlarges an image or Mermaid diagram inside documentation
- **WHEN** a visitor clicks an embedded image or rendered Mermaid diagram inside a documentation page
- **THEN** the system opens the accessible lightbox modal displaying the enlarged image or diagram with keyboard (`Escape`, `ArrowLeft`, `ArrowRight`) and backdrop dismissal support
