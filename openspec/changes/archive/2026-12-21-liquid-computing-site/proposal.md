# Proposal

## Why

Decades of hands-on IT experience, architecture experiments, technical documentation, and GitHub proofs of concept are currently scattered across standalone repositories without a unified, navigable knowledge hub. **Liquid Computing** (`liquidcomputing.io`) solves this by organizing ideas, PoCs, products, and technical documentation into an independent, publicly useful engineering lab — focused strictly on reusable knowledge and working code rather than a personal CV or biography.

## What Changes

- Create a static-first web application for `https://liquidcomputing.io` built with Astro, Tailwind CSS, MDX, and React interactive islands.
- Introduce a **Phase-Transition Lab Model** organizing manually curated MDX content across three maturity states — **Vapor (Ideas)**, **Liquid (PoCs)**, and **Solid (Products)** — with direct links to source repositories on GitHub and embedded Mermaid diagrams.
- Add a dual-mode **Documentation** system supporting both standalone topic-based Field Manual guides and per-project deep documentation cross-linked to PoC and Product entries.
- Build an **Interactive Fluid Canvas** home experience featuring a fluid phase-transition hero, an up-front scannable **Lab Index / Project Summary** (filterable by phase and topic), and an **Interactive Knowledge Map** linking phases, topics, projects, and docs.
- Add dark-first theming with a persistent light/dark mode toggle and English default content.
- Add zero-backend static full-text search (`Cmd+K` / `Ctrl+K`) powered by Pagefind across all catalog items and docs.
- Seed the site with curated starter entries for real repositories (e.g., `poc-keycloak-token-exchange`, `node-red-contrib-ccxt`, `node-red-contrib-chartjs`, `coin-machine`, `node-accelerometer-js` / `node-accelerometer-python`) alongside sample Vapor ideas and topic/project docs ready for ongoing editorial refinement.
- Configure automated GitHub Actions build and GitHub Pages deployment targeting the custom domain `liquidcomputing.io`.

## Capabilities

### New Capabilities
- `lab-content-catalog`: Curated MDX content collections for Vapor (Ideas), Liquid (PoCs), and Solid (Products), frontmatter schema validation, detail views with Mermaid diagrams and GitHub repository links, neutral lab framing (no personal CV/bio), and starter seed content.
- `lab-docs`: Dual-mode technical documentation supporting topic-based guides (`/docs/<topic>/<slug>`) and per-project docs (`/docs/projects/<slug>/...`), sidebar navigation, Mermaid rendering, and bidirectional cross-linking with catalog entries.
- `fluid-canvas-experience`: Home page interactive Fluid Canvas hero (Vapor -> Liquid -> Solid), up-front scannable and filterable Lab Index / Project Summary, interactive Knowledge Map graph linking phases/topics/entries, and dark-first theme switching with persistence.
- `static-search`: Build-time indexed static full-text search (Pagefind) with keyboard-accessible (`Cmd+K` / `Ctrl+K`) search modal across ideas, PoCs, products, and documentation.
- `github-pages-deployment`: Static site build configuration for custom domain `https://liquidcomputing.io` (`public/CNAME`, root base path `/`) and GitHub Actions workflow deploying to GitHub Pages.

### Modified Capabilities
<!-- None: greenfield project with no pre-existing specs. -->

## Impact

- **Repository & Tooling**: Initializes an Astro + Tailwind CSS + MDX + React + Mermaid + Pagefind project at the repository root (`package.json`, `astro.config.mjs`, `tsconfig.json`, `src/`, `public/`).
- **Content Authoring**: Establishes `src/content/` collections (`ideas`, `pocs`, `products`, `docs`) as the single source of truth for manually curated lab entries and documentation.
- **CI/CD & Hosting**: Adds `.github/workflows/deploy.yml` and `public/CNAME` for automated static deployment to GitHub Pages at `https://liquidcomputing.io`.
- **External Dependencies**: Zero runtime backend or GitHub API token dependencies; all GitHub repository references are static curated links.
