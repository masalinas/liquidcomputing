# agent-readiness-seo Specification

## Purpose

Provides static machine-readable discovery, structured metadata, and AI-agent consumption endpoints for the Liquid Computing portal so search engines, social platforms, and LLM agents can index and read every catalog entry and documentation guide reliably on static hosting.

## Requirements

### Requirement: Crawler instructions with Content-Signal directives
The system SHALL publish a static `/robots.txt` file at the site root that permits crawling, references the canonical sitemap URL (`https://liquidcomputing.io/sitemap.xml`), and declares `Content-Signal` directives for search and AI agent usage.

#### Scenario: Crawler or agent fetches robots.txt
- **WHEN** a client requests `/robots.txt`
- **THEN** the response returns plain text declaring `User-agent: *`, `Allow: /`, a `Content-Signal` directive (`ai-train=yes, search=yes, ai-input=yes`), and `Sitemap: https://liquidcomputing.io/sitemap.xml`

### Requirement: Auto-generated XML sitemap
The system SHALL generate `/sitemap.xml` at build time containing canonical `https://liquidcomputing.io` URLs for every static HTML page in the portal, including the homepage, section hubs, legal page, Ideas, PoCs, Products, and Docs.

#### Scenario: Search engine fetches sitemap.xml
- **WHEN** a client requests `/sitemap.xml`
- **THEN** the response returns valid XML following the Sitemaps 0.9 namespace (`http://www.sitemaps.org/schemas/sitemap/0.9`) with `<loc>` entries for `/`, `/ideas`, `/pocs`, `/products`, `/docs`, `/legal`, and every published Idea, PoC, Product, and Documentation route

### Requirement: Agent-readable llms.txt index and full corpus
The system SHALL generate `/llms.txt` and `/llms-full.txt` at build time from the catalog and documentation collections so LLM agents can discover site structure, summaries, topics, repositories, and Markdown mirror URLs in one request.

#### Scenario: Agent fetches llms.txt
- **WHEN** an agent requests `/llms.txt`
- **THEN** the response returns structured Markdown summarizing Liquid Computing and listing all Ideas, PoCs, Products, and Documentation guides with titles, summaries, topics, and direct links to their Markdown mirrors and canonical HTML pages

#### Scenario: Agent fetches llms-full.txt
- **WHEN** an agent requests `/llms-full.txt`
- **THEN** the response returns a consolidated Markdown document containing the normalized Markdown content of all catalog entries and documentation guides separated by clear headings and source URLs

### Requirement: Schema.org JSON-LD structured data
The system SHALL embed valid `<script type="application/ld+json">` structured data in rendered HTML pages matching each page's semantic type.

#### Scenario: Visitor or crawler loads the homepage
- **WHEN** the homepage `/` is rendered
- **THEN** the HTML `<head>` includes a JSON-LD graph declaring `WebSite` for `https://liquidcomputing.io` and `Person` for Miguel Salinas Gancedo

#### Scenario: Visitor or crawler loads a Product or PoC detail page
- **WHEN** a `/products/<slug>` or `/pocs/<slug>` page is rendered
- **THEN** the HTML `<head>` includes valid JSON-LD declaring `SoftwareSourceCode` (with `name`, `description`, `url`, `keywords`, and `codeRepository` when repositories are defined) and a `BreadcrumbList`

#### Scenario: Visitor or crawler loads an Idea or Documentation page
- **WHEN** an `/ideas/<slug>` or `/docs/<path>` page is rendered
- **THEN** the HTML `<head>` includes valid JSON-LD declaring `TechArticle` (with `headline`, `description`, `url`, and `keywords`) and a `BreadcrumbList`

### Requirement: Complete Open Graph and Twitter Card metadata
The system SHALL emit complete Open Graph (`og:site_name`, `og:title`, `og:description`, `og:type`, `og:url`, `og:image`, `og:image:alt`) and Twitter Card (`twitter:card`, `twitter:title`, `twitter:description`, `twitter:image`) meta tags in the HTML `<head>` of every page, falling back to a default 1200x630 PNG social card when a page does not define a specific image.

#### Scenario: Social platform scrapes a page without a custom hero image
- **WHEN** a crawler inspects the HTML `<head>` of a page that has no page-specific hero image
- **THEN** the metadata includes `og:site_name` set to `Liquid Computing`, `og:image` pointing to `https://liquidcomputing.io/og-default.png`, and `twitter:card` set to `summary_large_image`

#### Scenario: Social platform scrapes a page with a custom hero image
- **WHEN** a crawler inspects the HTML `<head>` of a catalog entry or doc page that defines a hero image
- **THEN** `og:image` and `twitter:image` resolve to the absolute `https://liquidcomputing.io/...` URL of that page's hero image

### Requirement: Static Markdown mirrors and alternate link discovery
The system SHALL generate a static `.md` mirror for every published Idea, PoC, Product, and Documentation page at build time and SHALL advertise it via `<link rel="alternate" type="text/markdown" href="...">` in the corresponding HTML page `<head>`.

#### Scenario: Agent discovers and fetches a Markdown mirror
- **WHEN** an agent inspects a rendered detail or documentation page (such as `/products/docketeer` or `/docs/projects/docketeer/architecture-and-delivery`)
- **THEN** the HTML `<head>` contains `<link rel="alternate" type="text/markdown" href="https://liquidcomputing.io/...md" />` and requesting that `.md` URL returns clean Markdown containing the page title, metadata summary, repository links, and normalized body content without MDX JSX wrapper tags
