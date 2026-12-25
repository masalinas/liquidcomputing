# Proposal

## Why

`my-hackstem` — the **HackSTEM AI Safety Assistant for Field Operations** built for the **hackSTEM** hackathon ([Omterra](https://www.omterra.com/global/en/home/events.html), organized by [Solstic](https://www.solstic.io/events/event)) — is a complete working Proof of Concept combining a deterministic meteorological Safety Rules Engine (FastAPI), LLM-powered risk explainability, an offline-first React Native (Expo) mobile app, and a Pandoc/XeLaTeX/Beamer Docs-as-Code deliverable suite. Publishing it under the **Liquid (PoCs)** phase with a linked documentation guide hosting its three compiled PDF deliverables makes the PoC and its hackathon artifacts directly discoverable across the Liquid Computing catalog, Knowledge Map, search, and AI-agent endpoints.

## What Changes

- Add the Liquid (PoC) catalog entry `src/content/pocs/my-hackstem.mdx` (`/pocs/my-hackstem`) titled **`my-hackstem — HackSTEM AI Safety Assistant`**, tagged with `["AI & Agents", "Architecture"]`, linked to `https://github.com/masalinas/my-hackstem`, documenting the hackSTEM hackathon context (with links to Omterra and Solstic), ASCII system architecture, deterministic Safety Rules Engine thresholds, offline-first mobile architecture (React Native Expo + SQLite/AsyncStorage + i18n EN/ES/DE), and quick start.
- Copy the three compiled PDF deliverables from `/Users/miguel/git/my-hackstem/docs/` into `public/docs/`:
  - `public/docs/my-hackstem-technical-analysis.pdf`
  - `public/docs/my-hackstem-functional-manual.pdf`
  - `public/docs/my-hackstem-pitch-presentation.pdf`
- Add the linked Project Documentation page `src/content/docs/projects/my-hackstem/documentation-and-pitch.mdx` (`/docs/projects/my-hackstem/documentation-and-pitch`) presenting all three PDF deliverables with direct Open/Download actions, lazy-loaded expandable `<details>` + `<iframe>` inline previews, and an overview of the Pandoc + XeLaTeX + Beamer Docs-as-Code pipeline.

## Capabilities

### New Capabilities
- *(None)*

### Modified Capabilities
- `lab-docs`: Extend the `Locally hosted PDF deliverables in documentation guides` requirement with a scenario covering the linked `my-hackstem` Documentation & Pitch Pack (`/docs/projects/my-hackstem/documentation-and-pitch`) and its three locally hosted PDF deliverables.

## Impact

- **New static PDF assets:** `public/docs/my-hackstem-technical-analysis.pdf` (~56 KB), `public/docs/my-hackstem-functional-manual.pdf` (~54 KB), `public/docs/my-hackstem-pitch-presentation.pdf` (~38 KB).
- **New content files:** `src/content/pocs/my-hackstem.mdx`, `src/content/docs/projects/my-hackstem/documentation-and-pitch.mdx`.
- **Automatic downstream integration:** Astro build automatically updates the Knowledge Map, `/pocs`, `/docs`, `/sitemap.xml`, `/llms.txt`, `/llms-full.txt`, `.md` mirrors, JSON-LD, and Pagefind search index without modifying any layout or component code.
