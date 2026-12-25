# Spec Delta

## MODIFIED Requirements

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
