# Proposal

## Why

**`poc-agentic-jira`** (`https://github.com/masalinas/poc-agentic-jira`) demonstrates a complete **agentic Spec-Driven Development (SDD)** lifecycle connecting **OpenSpec**, **Antigravity CLI (`agy`)**, **Atlassian MCP** (`https://mcp.atlassian.com/v2/mcp` via `mcp-remote`), and **OpenSpecUI** so Jira stays automatically synchronized across `Explore → Propose → Apply → Archive` — illustrated end-to-end with a 9-screenshot walkthrough creating and tracking ticket `KAN-4` (`kan-4-fastapi-hello-world`).

Publishing it as a **Liquid PoC** under **`Agents & Jira`**, **`Antigravity CLI`**, and **`AI & Agents`** links it directly to the Antigravity CLI ecosystem in the Knowledge Map while introducing a dedicated `Agents & Jira` topic.

## What Changes

- Copy all 9 walkthrough screenshots from `/Users/miguel/git/poc-agentic-jira/docs/images/` into `src/assets/pocs/poc-agentic-jira/` with clean normalized names (`01-mcp-init.png` through `09-openspecui-tasks.png`) so Astro optimizes them to WebP and `MediaLightbox` enables click-to-zoom across the entire gallery.
- Add the PoC catalog entry `src/content/pocs/poc-agentic-jira.mdx` (`/pocs/poc-agentic-jira`) with:
  - `phase: "liquid"`, `status: "stable"`, `topics: ["Agents & Jira", "Antigravity CLI", "AI & Agents"]`, `repoUrl: "https://github.com/masalinas/poc-agentic-jira"`
  - Mermaid agentic lifecycle diagram (`Explore → Propose & Jira Task → Apply → Archive & Jira Review`)
  - Atlassian MCP configuration (`.agents/mcp_config.json`), `openspec/config.yaml` Jira conventions, `KAN-4` FastAPI Hello World endpoint summary, OpenSpecUI usage, and the full 9-step visual walkthrough with all 9 lightbox-zoomable screenshots.

## Capabilities

### New Capabilities
- *(None)*

### Modified Capabilities
- *(None — standard PoC catalog entry; `skip_specs: true`.)*

## Impact

- **New bundled image assets:** 9 PNG screenshots under `src/assets/pocs/poc-agentic-jira/` optimized to WebP at build time.
- **New content file:** `src/content/pocs/poc-agentic-jira.mdx`.
- **Automatic downstream integration:** Astro build adds the `"Agents & Jira"` topic node in the Knowledge Map, links `"Antigravity CLI"` and `"AI & Agents"`, and updates `/pocs`, the paginated Curated Catalog Overview, `/sitemap.xml`, `/llms.txt`, `/llms-full.txt`, `.md` mirror, JSON-LD, and Pagefind search without modifying any layout or component code.
