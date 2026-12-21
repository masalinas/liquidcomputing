# Design

## Context

This is a greenfield repository for **Liquid Computing** (`https://liquidcomputing.io`), an independent, open engineering lab hosting curated ideas, GitHub PoC stories, products, and technical documentation (see `proposal.md` for motivation and capability boundaries).

Key constraints shaping the architecture:
- **Zero-backend static hosting** on GitHub Pages with custom domain `liquidcomputing.io`.
- **Manual curated authoring** via local Markdown/MDX files — no GitHub API sync or build-time tokens.
- **Interactive home experience** (Fluid Canvas hero, filterable Lab Index, interactive Knowledge Map) paired with fast, ultra-readable static documentation and articles.
- **Neutral open-lab identity** — no personal CV, biography, or career timeline.

## Goals / Non-Goals

**Goals:**
- Deliver near-zero-JS static HTML for reading/documentation pages while hydrating lightweight interactive React islands only where needed (Fluid Canvas, Lab Index filters, Knowledge Map, `Cmd+K` search modal).
- Make authoring a new lab entry or documentation guide frictionless: adding one MDX file with validated frontmatter automatically updates listings, the home Lab Index, the Knowledge Map, and the static search index.
- Support both standalone topic documentation and per-project documentation under `/docs` with clean cross-linking to PoCs and Products.
- Render Mermaid diagrams seamlessly in both dark-first and light themes.
- Automate reproducible builds and GitHub Pages deployment via GitHub Actions.

**Non-Goals:**
- Runtime backend servers, databases, user accounts, or comments.
- Automated GitHub API scraping/synchronization of repositories.
- Personal portfolio, biography, resume/CV, or career-timeline sections.
- Multi-language i18n routing in v1 (English is the sole default language; structure remains cleanly extensible later).
- Live hosted sandboxes/containers for running PoC backends.

## Decisions

### 1. Framework & Island Architecture: Astro + Tailwind CSS + MDX + React Islands
- **Decision:** Use **Astro** (static output mode) with `@astrojs/mdx`, `@astrojs/react`, and **Tailwind CSS v4** (via `@tailwindcss/vite` or `@astrojs/tailwind` depending on current Astro v5 compatibility).
- **Rationale:** Astro provides first-class Content Collections with Zod schema validation, zero-JS static output for docs/articles, and selective client hydration (`client:visible` / `client:idle`) for interactive components.
- **Alternatives considered:**
  - *Next.js static export*: Heavier client JS bundle for content-heavy docs and extra boilerplate for content collections.
  - *Docusaurus / VitePress*: Great for pure docs, but rigid when building a custom interactive Fluid Canvas hero and phase-transition catalog home page.

### 2. Content Collections & Data Model (`src/content.config.ts`)
- **Decision:** Use Astro Content Collections with strict Zod schemas across four collections:
  - `ideas` (`src/content/ideas/*.mdx`) — phase fixed/validated as `vapor`
  - `pocs` (`src/content/pocs/*.mdx`) — phase fixed/validated as `liquid`, supports `repoUrl`, `relatedDocs`
  - `products` (`src/content/products/*.mdx`) — phase fixed/validated as `solid`, supports `repoUrl`, `relatedDocs`
  - `docs` (`src/content/docs/topics/**/*.mdx` and `src/content/docs/projects/**/*.mdx`) — tagged with `docKind` (`topic` | `project`), `topic` or `projectSlug`, `order`, `title`, `summary`.
- **Unified Catalog Projection:** A build-time helper (`src/lib/catalog.ts`) merges `ideas`, `pocs`, and `products` into a typed `LabEntry[]` array and constructs a precomputed `KnowledgeGraphData` JSON payload (nodes for phases, topics, entries, and docs + edges) passed directly to the home page React islands as props — zero runtime fetching.
- **Alternatives considered:** Single monolithic `entries` folder vs. separate phase folders. Separate folders make authoring intuitive (`ideas/`, `pocs/`, `products/`) while still projecting cleanly into one unified index.

### 3. Visual System: Dark-First Fluid Phase Aesthetic
- **Decision:** Define CSS custom properties in `src/styles/global.css` for dark-first (`:root` / `html.dark`) and light (`html.light`) modes, plus a tiny inline `<script is:inline>` in `<head>` reading `localStorage.getItem('lc-theme')` (defaulting to `'dark'`) before first paint to prevent theme flash.
- **Phase Visual Tokens:**
  - **Vapor (Ideas):** Soft mist cyan/slate (`#38bdf8` / translucent dashed borders, diffused glow)
  - **Liquid (PoCs):** Luminous electric blue/teal (`#22d3ee` -> `#3b82f6` fluid gradients, smooth curves)
  - **Solid (Products):** Crisp crystalline emerald/indigo (`#34d399` / `#818cf8`, sharp structured borders)
- **Fluid Canvas Hero (`src/components/FluidCanvasHero.tsx`):** Lightweight HTML5 `<canvas>` 2D particle/metaball-style flow field transitioning subtly across three horizontal zones (dispersed Vapor particles -> flowing Liquid streams -> structured Solid lattice). Automatically pauses animation when `window.matchMedia('(prefers-reduced-motion: reduce)').matches` is true, and exposes accessible HTML buttons for Vapor / Liquid / Solid phase selection that smoothly scroll to and filter the Lab Index below.
- **Alternatives considered:** Heavy WebGL/Three.js shaders. Rejected for v1 to keep bundle size tiny, battery usage low, and compatibility universal across mobile and desktop browsers.

### 4. Interactive Lab Index & Knowledge Map Coupling
- **Decision:** Build the Home Lab Experience (`src/components/HomeLabExplorer.tsx` or coordinated islands via URL hash/custom event) so clicking a phase in the **Fluid Canvas Hero** or clicking a topic/phase in the **Knowledge Map** can seamlessly filter or highlight entries in the **Lab Index**.
- **Knowledge Map (`src/components/KnowledgeMap.tsx`):** Clean SVG-based interactive relational graph (no heavy D3 physics jitter on load — deterministic layered radial or 3-column layout: `Phases <-> Topics <-> Entries & Docs`) where selecting any Phase or Topic node highlights its connected edges and populates a focused detail drawer/panel with clickable links. Fully keyboard-navigable via `<button>`/`<g role="button" tabindex="0">`.

### 5. Mermaid Diagrams: Build-Time or Theme-Aware Rendering
- **Decision:** Use a remark/rehype plugin or lightweight client-side Mermaid renderer configured with theme reactivity.
  - Preferred clean approach for static GitHub Pages without Puppeteer/Chromium CI bloat: preserve fenced ` ```mermaid ` blocks as `<div class="mermaid">` (via a tiny remark plugin so Shiki doesn't swallow them as plain code) and dynamically import `mermaid` client-side only on pages containing `.mermaid` elements, re-rendering cleanly when the dark/light theme toggles.
- **Rationale:** Avoids headless Chromium dependencies in GitHub Actions while guaranteeing crisp dark/light theme switching on diagrams.
- **Alternatives considered:** `rehype-mermaid` with Playwright at build time (slow CI, single static color theme unless rendering dual light/dark SVGs).

### 6. Static Full-Text Search: Pagefind
- **Decision:** Run `npx pagefind --site dist` as a post-build step (`npm run build` = `astro build && pagefind --site dist`). Mark main content containers with `data-pagefind-body` and attach `data-pagefind-filter="phase:..."` / `data-pagefind-meta` so search results display phase badges and clean excerpts.
- **Search Modal (`src/components/SearchModal.tsx`):** Global header trigger + `Cmd+K` / `Ctrl+K` listener lazy-loading `/pagefind/pagefind.js` on first open (with graceful dev-mode hint if `/pagefind/pagefind.js` hasn't been built yet).

### 7. Dual-Mode Documentation Routing
- **Decision:**
  - `/docs` (`src/pages/docs/index.astro`): Documentation hub grouping Topic Field Manual guides and Project Documentation sets.
  - `/docs/[...slug]` (`src/pages/docs/[...slug].astro`): Dynamic static route mapping:
    - `src/content/docs/topics/<topic>/<slug>.mdx` --> `/docs/<topic>/<slug>`
    - `src/content/docs/projects/<project-slug>/<page>.mdx` --> `/docs/projects/<project-slug>/<page>`
  - Shared `DocsLayout.astro` renders a left sidebar scoped to Topic Guides + Project Docs, main MDX body with `data-pagefind-body`, right-hand Table of Contents, and (for project docs) a top banner linking back to the parent PoC/Product entry and its GitHub repository.

### 8. Custom Domain & GitHub Pages Deployment
- **Decision:**
  - `astro.config.mjs`: `site: 'https://liquidcomputing.io'`, `output: 'static'`.
  - `public/CNAME`: contains `liquidcomputing.io`.
  - `.github/workflows/deploy.yml`: Uses `actions/checkout@v4`, `actions/setup-node@v4` (Node 20+), `npm ci`, `npm run build` (which runs Astro + Pagefind), `actions/configure-pages@v5`, `actions/upload-pages-artifact@v3` (`path: ./dist`), and `actions/deploy-pages@v4`.

## Risks / Trade-offs

- **Canvas performance on low-power devices** → Keep particle count modest (~60–90 particles), throttle via `requestAnimationFrame` only while hero is visible (`IntersectionObserver`), cap `devicePixelRatio` at `2`, and honor `prefers-reduced-motion`.
- **Pagefind unavailable during `astro dev`** → Lazy-load `/pagefind/pagefind.js` inside a try/catch; in dev mode, display a friendly fallback notice ("Run `npm run build && npm run preview` to test Pagefind search") so dev UX never crashes.
- **Mermaid client bundle size** → Dynamically load `mermaid` only when the current page contains at least one `.mermaid` node, keeping pages without diagrams completely free of Mermaid JS.
- **Starter seed content accuracy** → Draft starter stories for real `masalinas` repos (`poc-keycloak-token-exchange`, `node-red-contrib-ccxt`, `node-red-contrib-chartjs`, `coin-machine`, `node-accelerometer-js`, `node-accelerometer-python`) will be concise, technically accurate summaries clearly structured in MDX so they can be expanded or edited easily without touching code.
- **Custom domain DNS propagation** → GitHub Pages requires `A`/`AAAA` or `CNAME` DNS records at the domain registrar plus enabling GitHub Pages (Source: GitHub Actions) in repository settings; document exact DNS/Pages setup steps in `README.md`.

## Migration Plan

1. Initialize Astro project and core dependencies in the repository root.
2. Build layout, theme system, content collections, Fluid Canvas hero, Lab Index, Knowledge Map, Docs system, Mermaid integration, and Pagefind search.
3. Populate starter seed MDX entries and starter docs.
4. Verify full production build (`npm run build`), Pagefind index output, `dist/CNAME`, and local preview (`npm run preview`).
5. Push to `main` and configure GitHub Pages (Source: GitHub Actions, Custom Domain: `liquidcomputing.io`) with DNS pointing to GitHub Pages.
