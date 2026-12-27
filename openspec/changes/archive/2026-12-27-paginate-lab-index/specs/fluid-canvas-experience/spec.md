# Spec Delta

## MODIFIED Requirements

### Requirement: Up-front scannable Lab Index and Project Summary
The system SHALL render a scannable Lab Index / Project Summary directly below the hero on the home page, displaying curated catalog entries (Ideas, PoCs, Products) and documentation pages (Topic Guides and Project Docs) with their phase or `Doc` badge, title, technical topics, stack or doc-kind metadata, and concise summary, filterable client-side by category (`All`, `Vapor`, `Liquid`, `Solid`, `Docs`) and technical topic, and paginated at 5 items per page.

#### Scenario: Visitor filters the Lab Index by phase and topic
- **WHEN** a visitor selects the `Liquid` phase filter and a specific topic (such as `IAM & Security`)
- **THEN** the Lab Index immediately updates in place to show only matching entries and displays the matching count

#### Scenario: Visitor filters the Lab Index by Docs and topic
- **WHEN** a visitor selects the `Docs` filter (optionally combined with a technical topic such as `Architecture`)
- **THEN** the Lab Index immediately updates in place to show only matching documentation pages with a `Doc` badge, direct `Read` link, and repository or parent-project link when applicable, and displays the matching count

#### Scenario: Filter yields no matching entries
- **WHEN** a visitor selects a category and topic combination with zero matching items
- **THEN** the Lab Index displays a clear empty-state message with a one-click control to reset filters

#### Scenario: Visitor paginates through more than 5 matching Lab Index items
- **WHEN** the active filter set matches more than 5 items in the Lab Index
- **THEN** the Lab Index renders 5 items per page, displays the visible item range and total count, provides accessible Previous/Next and page-number navigation controls, hides pagination controls when 5 or fewer items match, and automatically resets to page 1 whenever the phase or topic filter changes
