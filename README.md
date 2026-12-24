# Liquid Computing (`liquidcomputing.io`)

An open engineering lab organizing curated **Ideas (Vapor)**, **PoCs (Liquid)**, **Products (Solid)**, and **Technical Documentation** into a static-first, zero-backend knowledge hub.

![Overview LiquidComputing](./images/liquidcomputing-overview.jpg)

## Architecture

- **Framework:** Astro (static output) + Tailwind CSS + MDX + React interactive islands
- **Home Experience:** Interactive Fluid Canvas hero (`Vapor -> Liquid -> Solid`), scannable filterable Lab Index, and Interactive Knowledge Map
- **Documentation:** Dual-mode Field Manual (`src/content/docs/topics/`) and Per-Project Documentation (`src/content/docs/projects/`) with bidirectional catalog cross-links
- **Diagrams:** Fenced `mermaid` blocks rendered cleanly in dark and light modes
- **Search:** Build-time static full-text indexing with Pagefind (`Cmd+K` / `Ctrl+K`)
- **Hosting:** GitHub Pages with custom domain `liquidcomputing.io` (`public/CNAME`)

## Local Development 

```bash
npm install
npm run dev
```

Run tests, static type checking, and the full production build (including Pagefind indexing):

```bash
npm test
npm run check
npm run build
npm run preview
```

## Authoring Content

Drop a new `.mdx` file into the appropriate folder under `src/content/`:

| Folder | Phase / Type | Published Route |
| --- | --- | --- |
| `src/content/ideas/<slug>.mdx` | Vapor (`phase: "vapor"`) | `/ideas/<slug>` |
| `src/content/pocs/<slug>.mdx` | Liquid (`phase: "liquid"`) | `/pocs/<slug>` |
| `src/content/products/<slug>.mdx` | Solid (`phase: "solid"`) | `/products/<slug>` |
| `src/content/docs/topics/<topic>/<slug>.mdx` | Topic Doc (`docKind: "topic"`) | `/docs/<topic>/<slug>` |
| `src/content/docs/projects/<project-slug>/<page>.mdx` | Project Doc (`docKind: "project"`) | `/docs/projects/<project-slug>/<page>` |

New entries automatically appear in the Lab Index, phase listings, Interactive Knowledge Map, and Pagefind search index on build.

## Deploying to `liquidcomputing.io` (GitHub Pages)

1. Push the repository to GitHub with default branch `main`.
2. In GitHub **Settings -> Pages**, set **Source** to **GitHub Actions** and **Custom domain** to `liquidcomputing.io` (matching `public/CNAME`).
3. At your DNS registrar for `liquidcomputing.io`, configure GitHub Pages `A` records for the apex domain:
   - `185.199.108.153`
   - `185.199.109.153`
   - `185.199.110.153`
   - `185.199.111.153`
   *(Optional `CNAME` for `www` -> `<owner>.github.io`.)*
4. Enable **Enforce HTTPS** once DNS propagation completes.
