# Proposal

## Why

Three complementary repositories showcase running **Antigravity CLI (`agy`)** safely and reproducibly across container sandboxes and CI/CD pipelines: `agy-sandbox` (a reusable hardened Docker image packaging `agy`), `poc-agy-sandbox` (a least-privilege PostgreSQL 16 sandbox demo built on top of `agy-sandbox`), and `poc-agy-jenkins` (a Jenkins Declarative Pipeline running `agy` as an automated code-review quality gate). Publishing them in their true maturity phases (**1 Solid Product + 2 Liquid PoCs**) grouped under `["Antigravity CLI", "AI & Agents"]` with explicit cross-links connects the reusable image to its practical demonstrations across the catalog, Knowledge Map, search, and agent endpoints.

## What Changes

- Add the Solid (Product) entry `src/content/products/agy-sandbox.mdx` (`/products/agy-sandbox`) linked to `https://github.com/masalinas/agy-sandbox`, documenting the hardened Ubuntu 24.04 Docker image (non-root UID 1000, `--cap-drop=ALL`, `no-new-privileges`), `entrypoint.sh` (`AGY_AUTOCONFIG=true`), interactive Google OAuth vs. auto-pilot `GEMINI_API_KEY` execution modes, FastAPI greeting generation walkthrough, and cross-links to `poc-agy-sandbox` and `poc-agy-jenkins`.
- Add the Liquid (PoC) entry `src/content/pocs/poc-agy-sandbox.mdx` (`/pocs/poc-agy-sandbox`) linked to `https://github.com/masalinas/poc-agy-sandbox`, documenting the Docker Compose topology pairing `agy-sandbox` with an unexposed PostgreSQL 16 instance (`backend` network only) using a read-only `agent_ro` role, and demonstrating the three defense-in-depth prompt tests (aggregate `SELECT` allowed, `DELETE` rejected with `permission denied`, `admin` escalation blocked).
- Add the Liquid (PoC) entry `src/content/pocs/poc-agy-jenkins.mdx` (`/pocs/poc-agy-jenkins`) linked to `https://github.com/masalinas/poc-agy-jenkins`, documenting the Jenkins Declarative Pipeline using `GEMINI_API_KEY` from Jenkins Credentials to audit a cloned repository against `spec.md` / `constitution.md` and gate downstream build/deploy stages on exit code `0` vs `1`.
- Tag all three entries consistently with `topics: ["Antigravity CLI", "AI & Agents"]` so they cluster together cleanly in the Knowledge Map and Curated Catalog Overview.

## Capabilities

### New Capabilities
- *(None — pure content additions using existing `lab-content-catalog` capabilities; `skip_specs: true` is set in `.openspec.yaml`.)*

### Modified Capabilities
- *(None)*

## Impact

- **New content files:** `src/content/products/agy-sandbox.mdx`, `src/content/pocs/poc-agy-sandbox.mdx`, `src/content/pocs/poc-agy-jenkins.mdx`.
- **Automatic downstream integration:** Astro build introduces the `"Antigravity CLI"` topic node alongside `"AI & Agents"` in the Knowledge Map and updates `/products`, `/pocs`, the paginated Curated Catalog Overview, `/sitemap.xml`, `/llms.txt`, `/llms-full.txt`, `.md` mirrors, JSON-LD, and Pagefind search without modifying any layout or component code.
