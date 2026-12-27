# fluid-canvas-experience Specification

## Purpose

Delivers the interactive Liquid Computing home page and visual experience: a Fluid Canvas hero embodying the Vapor-to-Liquid-to-Solid phase model, an up-front filterable Lab Index summary, an interactive Knowledge Map, and dark-first theme switching.

## Requirements

### Requirement: Interactive Fluid Canvas phase-transition hero
The system SHALL display an interactive Fluid Canvas hero on the home page that visually represents the three maturity phases — **Vapor (Ideas)**, **Liquid (PoCs)**, and **Solid (Products)** — with smooth fluid motion that respects `prefers-reduced-motion` and provides quick navigation into the Lab Index and Docs.

#### Scenario: Visitor lands on the home page with standard motion preferences
- **WHEN** a visitor loads `/`
- **THEN** the hero renders the interactive Fluid Canvas visual, clearly presents the Vapor -> Liquid -> Solid phase model, and allows clicking a phase to filter or navigate to matching content

#### Scenario: Visitor prefers reduced motion
- **WHEN** a visitor loads `/` with OS/browser `prefers-reduced-motion: reduce` enabled
- **THEN** animated canvas motion is paused or reduced to a static visual state while keeping all interactive phase controls usable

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

### Requirement: Interactive Knowledge Map
The system SHALL provide an interactive Knowledge Map on the home page visualizing relationships across **Phases**, **Topics**, **Catalog Entries (Ideas/PoCs/Products)**, and **Docs**, allowing visitors to select a topic or phase node to highlight connected items and navigate directly to them.

#### Scenario: Visitor selects a topic node in the Knowledge Map
- **WHEN** a visitor clicks or focuses and activates a topic node (e.g., `IoT & Node-RED`) in the Knowledge Map
- **THEN** the map highlights all connected Ideas, PoCs, Products, and Docs for that topic and surfaces clickable links to open them

### Requirement: Dark-first theme with persistent light/dark toggle
The system SHALL default to a dark-first visual theme with distinct visual accents for Vapor, Liquid, and Solid states, provide an accessible toggle to switch between dark and light themes across all pages, and persist the user's explicit selection across reloads without jarring flash of wrong theme.

#### Scenario: First-time visitor loads the site
- **WHEN** a visitor with no stored theme preference opens any page
- **THEN** the page renders in the dark theme by default

#### Scenario: Visitor switches to light theme and reloads
- **WHEN** a visitor activates the theme toggle to switch to light mode and reloads or navigates to another page
- **THEN** the site persists the light theme preference and applies it before paint on subsequent loads
