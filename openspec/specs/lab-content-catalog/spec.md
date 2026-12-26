# lab-content-catalog Specification

## Purpose

Manages manually curated Liquid Computing lab entries organized by maturity phase (Vapor ideas, Liquid PoCs, Solid products) with validated metadata, repository source links, diagrams, and neutral knowledge-focused presentation.

## Requirements

### Requirement: Phase-organized curated catalog collections
The system SHALL organize manually authored lab entries into three distinct maturity collections — **Vapor (Ideas)** at `/ideas`, **Liquid (PoCs)** at `/pocs`, and **Solid (Products)** at `/products` — each rendered in English by default with a listing page and individual detail pages.

#### Scenario: Visitor browses a maturity phase listing
- **WHEN** a visitor navigates to `/ideas`, `/pocs`, or `/products`
- **THEN** the system displays only entries belonging to that maturity phase with their title, phase badge, technical topics, technology stack tags, and concise problem-solving summary

#### Scenario: Visitor opens an entry detail page
- **WHEN** a visitor opens `/ideas/<slug>`, `/pocs/<slug>`, or `/products/<slug>`
- **THEN** the system renders the full curated article, metadata header (phase, topics, stack, status), and navigation back to the catalog

### Requirement: Frontmatter schema validation at build time
The system SHALL validate every curated entry's metadata at build time, requiring at minimum `title`, `summary`, `phase` (`vapor` | `liquid` | `solid`), `topics` (non-empty list), and `stack` (list), and supporting optional `repoUrl`, `repositories` (list of `{ label, url, role? }` objects with non-empty `label` and valid URL `url`), `websiteUrl` (valid URL), `status`, `relatedDocs`, and `featured` fields.

#### Scenario: Entry fails metadata validation
- **WHEN** a curated entry is missing a required metadata field, specifies an invalid phase value, specifies an invalid `websiteUrl`, or includes a `repositories` item missing a valid `label` or `url`
- **THEN** the static site build fails with a clear validation error identifying the offending entry

#### Scenario: Entry includes a GitHub repository reference
- **WHEN** a PoC or Product entry defines a valid `repoUrl` (and no `repositories` list)
- **THEN** the detail page displays a prominent external link to that repository opening safely in a new tab (`rel="noopener noreferrer"`)

#### Scenario: Entry includes multiple source repositories
- **WHEN** a PoC or Product entry defines a non-empty `repositories` list
- **THEN** the detail page header displays labeled external links to every declared repository opening safely in a new tab (`rel="noopener noreferrer"`), and the home Lab Index displays a compact repository indicator linking to the entry or primary repository without breaking row layout

#### Scenario: Entry declares an official website URL
- **WHEN** a curated entry defines a valid `websiteUrl` (such as `https://veradoc.ai`)
- **THEN** the detail page header displays a prominent external link to that website opening safely in a new tab (`rel="noopener noreferrer"`) alongside any declared source repository links

### Requirement: Embedded technical diagrams in curated entries
The system SHALL render fenced Mermaid diagram blocks inside curated entries as readable visual diagrams in both dark and light themes.

#### Scenario: Entry contains a Mermaid architecture diagram
- **WHEN** a visitor views an entry containing a fenced `mermaid` code block
- **THEN** the page displays the rendered diagram legible against the active theme instead of raw Mermaid source text

### Requirement: Embedded architecture images in curated entries
The system SHALL render locally bundled raster or architecture images referenced inside curated entries as responsive, build-optimized images with consistent visual framing in both dark and light themes, without relying on external third-party image hosts at runtime.

#### Scenario: Curated entry includes an embedded architecture image
- **WHEN** a visitor views a curated entry that embeds a local architecture image
- **THEN** the page displays the image scaled within the article column without horizontal overflow, with descriptive alternative text and theme-compatible border and spacing

#### Scenario: Static build optimizes bundled entry images
- **WHEN** the static site is built with a locally bundled image referenced by a curated entry
- **THEN** the generated static output serves the processed image asset from the site itself rather than hotlinking to an external repository URL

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

### Requirement: Neutral open-lab editorial framing
The system SHALL present all catalog content in the neutral voice of an independent open computing lab and SHALL NOT display personal biography, resume, CV, or personal career-timeline pages.

#### Scenario: Visitor inspects site navigation and entry pages
- **WHEN** a visitor explores the global navigation, home page, and catalog pages
- **THEN** no personal CV, personal bio, or career history sections are shown, and all repository links point to specific technical project repositories as code references

### Requirement: Starter seed catalog content
The system SHALL ship with curated draft starter entries spanning all three phases, including PoC and Product entries referencing real starter repositories (`poc-keycloak-token-exchange`, `node-red-contrib-ccxt`, `node-red-contrib-chartjs`, `coin-machine`, `node-accelerometer-js`, `node-accelerometer-python`) and sample Vapor ideas, so the catalog is immediately functional and editable.

#### Scenario: Site builds with initial starter catalog
- **WHEN** the site is built from the initial repository state
- **THEN** `/ideas`, `/pocs`, and `/products` each contain at least one published starter entry with valid metadata and working detail routes
