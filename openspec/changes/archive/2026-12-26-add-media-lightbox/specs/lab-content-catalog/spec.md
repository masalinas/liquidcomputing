# Spec Delta

## ADDED Requirements

### Requirement: Interactive media lightbox for images and diagrams
The system SHALL allow visitors to enlarge embedded images and rendered Mermaid diagrams inside curated entry detail pages via an accessible modal lightbox supporting keyboard dismissal, backdrop dismissal, and gallery navigation across all zoomable media on the page.

#### Scenario: Visitor clicks an embedded image in a curated entry
- **WHEN** a visitor clicks a non-linked image inside a curated entry (such as `/products/llamad` or `/pocs/poc-springboot-kafka`)
- **THEN** the system opens an enlarged lightbox modal displaying the full-resolution image fitted to the viewport, its descriptive `alt` text as caption, and a close control

#### Scenario: Visitor clicks a rendered Mermaid diagram in a curated entry
- **WHEN** a visitor clicks a rendered Mermaid diagram inside a curated entry
- **THEN** the system opens the lightbox modal displaying an enlarged, theme-compatible view of the rendered diagram SVG

#### Scenario: Visitor navigates between multiple media items on the same page
- **WHEN** a curated entry contains multiple zoomable images or Mermaid diagrams and the lightbox is open
- **THEN** the visitor can step forward and backward in document order using Previous/Next controls or `ArrowLeft`/`ArrowRight` keys with a visible item counter, and close the modal with `Escape`, the close button, or clicking the backdrop while restoring focus to the triggering element
