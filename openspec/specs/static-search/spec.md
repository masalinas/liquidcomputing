# static-search Specification

## Purpose

Provides zero-backend static full-text search across all Liquid Computing ideas, PoCs, products, and documentation pages through an accessible keyboard-driven command palette.

## Requirements

### Requirement: Build-time static search indexing
The system SHALL generate a static full-text search index during the site build covering all published pages under `/ideas`, `/pocs`, `/products`, and `/docs`, without requiring any external search service or runtime server.

#### Scenario: Build generates search index assets
- **WHEN** the production site build completes
- **THEN** the static output directory contains the generated search index assets covering all catalog and documentation pages

### Requirement: Keyboard-accessible command-palette search modal
The system SHALL provide a search trigger in the global header and support opening the search modal via `Cmd+K` (macOS) or `Ctrl+K` (Linux/Windows) and closing it via `Escape` or clicking outside.

#### Scenario: Visitor searches for a technical keyword
- **WHEN** a visitor presses `Cmd+K` or `Ctrl+K` (or clicks the search button) and types a query such as `Keycloak` or `Node-RED`
- **THEN** the search modal displays matching catalog and documentation results with titles, snippets, and direct links to navigate to each result

#### Scenario: Search returns no matches
- **WHEN** a visitor enters a query that matches no indexed content
- **THEN** the search modal displays a clear "no results found" state without throwing client-side errors
