# Tasks

## 1. Visual Assets
- [x] 1.1 Copy all 9 walkthrough screenshots from `/Users/miguel/git/poc-agentic-jira/docs/images/` to `src/assets/pocs/poc-agentic-jira/` (`01-mcp-init.png` through `09-openspecui-tasks.png`).

## 2. PoC Catalog Entry
- [x] 2.1 Create `src/content/pocs/poc-agentic-jira.mdx` (`phase: "liquid"`, `status: "stable"`, `topics: ["Agents & Jira", "Antigravity CLI", "AI & Agents"]`, `repoUrl: "https://github.com/masalinas/poc-agentic-jira"`) with Mermaid workflow diagram, Atlassian MCP config, OpenSpec Jira conventions, `KAN-4` FastAPI summary, OpenSpecUI commands, and the complete 9-step screenshot walkthrough.

## 3. Verification
- [x] 3.1 Run `npm test`, `ASTRO_TELEMETRY_DISABLED=1 npm run check`, and `ASTRO_TELEMETRY_DISABLED=1 npm run build` and verify `/pocs/poc-agentic-jira/index.html` builds cleanly with all 9 WebP-optimized screenshots and zero errors.
