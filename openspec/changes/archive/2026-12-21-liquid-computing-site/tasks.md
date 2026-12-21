# Tasks

## 1. Project Scaffolding & Custom Domain Configuration

- [x] 1.1 Initialize the Astro static site (`package.json`, `tsconfig.json`, `astro.config.mjs`) configured with `site: 'https://liquidcomputing.io'`, `output: 'static'`, `@astrojs/mdx`, `@astrojs/react`, Tailwind CSS, `mermaid`, and `pagefind`, and verify `npm install` completes cleanly
- [x] 1.2 Add `public/CNAME` containing `liquidcomputing.io` and a custom Liquid Computing favicon/meta setup, and verify `astro build` emits `dist/CNAME` with `liquidcomputing.io`
- [x] 1.3 Configure global styles (`src/styles/global.css`) with dark-first CSS tokens, light-mode overrides, and distinct visual accent tokens for Vapor, Liquid, and Solid phases, plus a tiny pre-paint theme initialization script and theme toggle component (`src/components/ThemeToggle.tsx`) in `src/layouts/BaseLayout.astro`; verify dark mode loads by default and toggling to light persists across page reloads

## 2. Content Collections, Schemas & Mermaid Pipeline

- [x] 2.1 Define Zod-validated Astro content collections in `src/content.config.ts` for `ideas` (`vapor`), `pocs` (`liquid`), `products` (`solid`), and `docs` (`topic` | `project`), and verify invalid frontmatter causes `astro build` to fail with a clear schema error
- [x] 2.2 Implement a build-time catalog and graph projection utility (`src/lib/catalog.ts`) that unifies all catalog entries, resolves bidirectional project-to-docs links, and builds deterministic `KnowledgeGraphData` nodes and edges; verify via unit test (`node --test` or `vitest`) that phase counts, topic links, and project-doc cross-links resolve accurately
- [x] 2.3 Add a remark plugin (`src/lib/remark-mermaid.mjs`) that preserves fenced `mermaid` blocks as `<div class="mermaid">` elements alongside a lazy client-side Mermaid renderer that initializes only on pages with diagrams and re-renders on theme changes; verify diagrams render cleanly in both dark and light modes

## 3. Curated Starter Seed Content (Catalog & Docs)

- [x] 3.1 Author curated starter MDX entries in neutral open-lab voice (no personal bio/CV) across all three phases:
  - `src/content/ideas/` (at least 2 Vapor ideas, e.g., fluid integration patterns and agentic ops runbooks)
  - `src/content/pocs/` (`poc-keycloak-token-exchange`, `coin-machine`, `node-accelerometer-js`, `node-accelerometer-python`, each with `repoUrl` pointing to `https://github.com/masalinas/<repo>` and a Mermaid architecture diagram)
  - `src/content/products/` (`node-red-contrib-ccxt`, `node-red-contrib-chartjs`, each with `repoUrl` and usage summary)
  and verify `astro check` and `astro build` pass schema validation for every entry
- [x] 3.2 Author starter dual-mode documentation under `src/content/docs/`:
  - Standalone topic Field Manual guides under `src/content/docs/topics/` (e.g., IAM / OAuth2 Token Exchange guide, IoT & Node-RED integration guide)
  - Per-project documentation under `src/content/docs/projects/poc-keycloak-token-exchange/` and `src/content/docs/projects/node-red-contrib-ccxt/` cross-linked to their parent PoC/Product entries
  and verify all doc routes and cross-links build without broken paths

## 4. Catalog Pages & Dual-Mode Docs Views

- [x] 4.1 Build global header/footer layout (`src/layouts/BaseLayout.astro`) with neutral Liquid Computing branding and navigation (`Index`, `Ideas`, `PoCs`, `Products`, `Docs`, `Cmd+K` Search trigger, Theme toggle) — confirming no personal CV/bio links exist — and verify responsive rendering across mobile and desktop viewports
- [x] 4.2 Build phase listing pages (`/ideas`, `/pocs`, `/products`) and catalog detail pages (`/ideas/[slug]`, `/pocs/[slug]`, `/products/[slug]`) displaying phase badges, topics, stack tags, safe external GitHub repository links (`rel="noopener noreferrer"`), Mermaid diagrams, and related documentation links; verify all starter routes render cleanly in `dist/`
- [x] 4.3 Build the `/docs` hub page (`src/pages/docs/index.astro`), dynamic documentation route (`src/pages/docs/[...slug].astro`), and `src/layouts/DocsLayout.astro` with structured Topic + Project sidebar navigation, right-hand table of contents, syntax-highlighted code blocks, Mermaid diagrams, and parent PoC/Product back-link banner on project docs; verify both `/docs/<topic>/<slug>` and `/docs/projects/<slug>/<page>` routes render with working cross-links

## 5. Interactive Fluid Canvas Home Experience

- [x] 5.1 Build `src/components/FluidCanvasHero.tsx` rendering a lightweight 2D `<canvas>` fluid phase transition (`Vapor -> Liquid -> Solid`) that pauses automatically under `prefers-reduced-motion: reduce` and pauses off-screen via `IntersectionObserver`, with interactive phase buttons and CTAs to jump into the Lab Index and Docs; verify smooth rendering and reduced-motion behavior in local preview
- [x] 5.2 Build `src/components/LabIndex.tsx` directly below the hero on `src/pages/index.astro` displaying the scannable Project Summary / Index with live client-side filtering by Phase (`All`, `Vapor`, `Liquid`, `Solid`) and Topic, result count, and an empty-state reset button; verify filtering, phase sync from the hero, and empty-state reset work in local preview
- [x] 5.3 Build `src/components/KnowledgeMap.tsx` on `src/pages/index.astro` rendering an accessible, keyboard-navigable interactive SVG graph connecting Phases, Topics, Catalog Entries, and Docs so selecting a node highlights connected edges and surfaces direct links; verify mouse and keyboard interaction highlights the right connected items

## 6. Static Full-Text Search (Pagefind)

- [x] 6.1 Annotate catalog and documentation main content containers with `data-pagefind-body` and phase metadata attributes, and update `package.json` `build` script to run `astro build && pagefind --site dist`; verify `npm run build` outputs `dist/pagefind/pagefind.js` indexing all `/ideas`, `/pocs`, `/products`, and `/docs` pages
- [x] 6.2 Build `src/components/SearchModal.tsx` wired to the header trigger and `Cmd+K` / `Ctrl+K` keyboard shortcut (closing on `Escape` or backdrop click), lazy-loading `/pagefind/pagefind.js` with graceful no-results and dev-mode fallback states; verify searching for `Keycloak` and `Node-RED` returns accurate clickable links in `npm run preview`

## 7. GitHub Pages CI/CD & Integration Verification

- [x] 7.1 Add `.github/workflows/deploy.yml` configured to build the static site (Astro + Pagefind) and deploy `./dist` to GitHub Pages on pushes to `main` and `workflow_dispatch`, and document local authoring + `liquidcomputing.io` DNS/Pages setup in `README.md`; verify workflow YAML syntax and required Pages permissions
- [x] 7.2 Run end-to-end verification: execute unit tests, `astro check`, full `npm run build`, verify `dist/CNAME`, `dist/pagefind/`, and all generated catalog/docs HTML routes exist, and inspect the built site via `npm run preview` across dark/light themes, filters, Knowledge Map, Mermaid diagrams, and `Cmd+K` search
