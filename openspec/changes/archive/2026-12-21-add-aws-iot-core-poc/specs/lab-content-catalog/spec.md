# Spec Delta

## ADDED Requirements

### Requirement: Embedded architecture images in curated entries
The system SHALL render locally bundled raster or architecture images referenced inside curated entries as responsive, build-optimized images with consistent visual framing in both dark and light themes, without relying on external third-party image hosts at runtime.

#### Scenario: Curated entry includes an embedded architecture image
- **WHEN** a visitor views a curated entry that embeds a local architecture image
- **THEN** the page displays the image scaled within the article column without horizontal overflow, with descriptive alternative text and theme-compatible border and spacing

#### Scenario: Static build optimizes bundled entry images
- **WHEN** the static site is built with a locally bundled image referenced by a curated entry
- **THEN** the generated static output serves the processed image asset from the site itself rather than hotlinking to an external repository URL
