# Tasks

## 1. Visual Asset
- [x] 1.1 Copy `/Users/miguel/git/miniclaude-tui/images/tui.png` to `src/assets/products/miniclaude-tui/tui.png`.

## 2. Product Catalog Entry
- [x] 2.1 Create `src/content/products/miniclaude-tui.mdx` (`phase: "solid"`, `status: "stable"`, `topics: ["AI & Agents"]`, `repoUrl: "https://github.com/masalinas/miniclaude-tui"`) with Mermaid architecture diagram, bundled `tui.png` screenshot, quickstart & `.env` provider examples, slash commands/shortcuts tables, and `@register` extensibility example.

## 3. Verification
- [x] 3.1 Run `npm test`, `ASTRO_TELEMETRY_DISABLED=1 npm run check`, and `ASTRO_TELEMETRY_DISABLED=1 npm run build` and confirm `/products/miniclaude-tui/index.html` builds cleanly with optimized WebP screenshot and zero errors.
