# Tasks

## 1. Compiled PDF Deliverable Assets

- [x] 1.1 Copy `/Users/miguel/git/my-hackstem/docs/technical/technical-analysis.pdf`, `/Users/miguel/git/my-hackstem/docs/functional/functional-manual.pdf`, and `/Users/miguel/git/my-hackstem/docs/presentation/pitch-presentation.pdf` into `public/docs/my-hackstem-technical-analysis.pdf`, `public/docs/my-hackstem-functional-manual.pdf`, and `public/docs/my-hackstem-pitch-presentation.pdf`, and verify all three are valid non-empty PDFs (`file` and `ls -lh`).

## 2. my-hackstem PoC Entry and Linked Documentation & Pitch Pack

- [x] 2.1 Author `src/content/pocs/my-hackstem.mdx` (`title: "my-hackstem — HackSTEM AI Safety Assistant"`, `phase: "liquid"`, `topics: ["AI & Agents", "Architecture"]`, `repoUrl: "https://github.com/masalinas/my-hackstem"`, `relatedDocs: ["/docs/projects/my-hackstem/documentation-and-pitch"]`) documenting the hackSTEM hackathon context (with links to Omterra `https://www.omterra.com/global/en/home/events.html` and Solstic `https://www.solstic.io/events/event`), ASCII system architecture, deterministic Safety Rules Engine thresholds, LLM explainability + What-If explorer, offline-first React Native Expo mobile app (i18n EN/ES/DE), and Quick Start; verify zero schema errors with `ASTRO_TELEMETRY_DISABLED=1 npm run check`.
- [x] 2.2 Author `src/content/docs/projects/my-hackstem/documentation-and-pitch.mdx` (`docKind: "project"`, `projectSlug: "my-hackstem"`, `topics: ["AI & Agents", "Architecture"]`) presenting all three downloadable PDF deliverables (`/docs/my-hackstem-technical-analysis.pdf`, `/docs/my-hackstem-functional-manual.pdf`, `/docs/my-hackstem-pitch-presentation.pdf`) with lazy-loaded expandable `<details>` + `<iframe>` inline previews and the Pandoc + XeLaTeX + Beamer Docs-as-Code pipeline overview; verify zero diagnostics with `ASTRO_TELEMETRY_DISABLED=1 npm run check`.

## 3. End-to-End Verification

- [x] 3.1 Run `npm test`, `ASTRO_TELEMETRY_DISABLED=1 npm run check`, and `ASTRO_TELEMETRY_DISABLED=1 npm run build`, and verify `dist/pocs/my-hackstem/index.html`, `dist/pocs/my-hackstem.md`, `dist/docs/projects/my-hackstem/documentation-and-pitch/index.html`, `dist/docs/projects/my-hackstem/documentation-and-pitch.md`, and all three `dist/docs/my-hackstem-*.pdf` assets are generated cleanly and appear in `/pocs`, `/docs`, `dist/sitemap.xml`, `dist/llms.txt`, and Pagefind search.
