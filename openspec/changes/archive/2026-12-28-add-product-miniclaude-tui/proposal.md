# Proposal

## Why

**`miniclaude-tui`** (`https://github.com/masalinas/miniclaude-tui`, v1.1.0) is a full-screen Python terminal chat agent TUI styled after Claude Code — combining `prompt_toolkit`, `litellm`, `python-dotenv`, and `pyperclip` for streaming multi-provider LLM sessions with live spinners, persistent history, token-aware `/context` tracking, and an extensible `@register` slash-command registry. Publishing it as a **Solid Product** under **`AI & Agents`** completes the terminal-agent tooling ecosystem alongside `agy-sandbox`, `llamad`, and `veradoc`.

## What Changes

- Copy `/Users/miguel/git/miniclaude-tui/images/tui.png` (124 KB) into `src/assets/products/miniclaude-tui/tui.png` so Astro optimizes it to WebP and `MediaLightbox` enables click-to-zoom automatically.
- Add the Product catalog entry `src/content/products/miniclaude-tui.mdx` (`/products/miniclaude-tui`) with:
  - `phase: "solid"`, `status: "stable"`, `topics: ["AI & Agents"]`, `repoUrl: "https://github.com/masalinas/miniclaude-tui"`
  - Architecture Mermaid diagram (`prompt_toolkit TUI` → `@register Command Registry` / `StreamRenderer` → `LiteLLM` → Anthropic / OpenRouter / LiteLLM Proxy / Ollama)
  - Bundled TUI screenshot (`tui.png`)
  - Quickstart installation, `.env` configuration & provider examples (sanitized placeholders only), built-in slash commands & keyboard shortcuts, and custom `@register` command extensibility.

## Capabilities

### New Capabilities
- *(None)*

### Modified Capabilities
- *(None — standard Product catalog entry; `skip_specs: true`.)*

## Impact

- **New bundled image asset:** `src/assets/products/miniclaude-tui/tui.png` (optimized to WebP at build time).
- **New content file:** `src/content/products/miniclaude-tui.mdx`.
- **Automatic downstream integration:** Astro build updates `/products`, the paginated Curated Catalog Overview, the Knowledge Map (`AI & Agents` node), `/sitemap.xml`, `/llms.txt`, `/llms-full.txt`, `.md` mirror, JSON-LD, and Pagefind search without modifying any layout or component code.
