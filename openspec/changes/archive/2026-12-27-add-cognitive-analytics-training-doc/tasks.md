# Tasks

## 1. Static PDF Asset
- [x] 1.1 Copy `/Users/miguel/git/training-analisis-cognitivo/Analitica_Avanzada_e_Inteligencia_Cognitiva.pdf` to `public/docs/cognitive-analytics/advanced-analytics-cognitive-ai-15h.pdf`.

## 2. Topic Field Manual Guide Authoring
- [x] 2.1 Create `src/content/docs/topics/training-cognitive-analytics/advanced-analytics-cognitive-ai.mdx` with `docKind: "topic"`, `topic: "Training & Cognitive Analytics"`, `topics: ["Training & Cognitive Analytics"]`, `repoUrl: "https://github.com/masalinas/training-analisis-cognitivo"`, and complete English documentation covering:
  - Mermaid 15-hour curriculum roadmap (Modules 0–6)
  - Modular 15-hour breakdown table and Python hands-on stack
  - Locally hosted PDF deliverable card (Open, Download, lazy `<details>` + `<iframe>` preview)
  - Five hands-on Python labs, Proactive Customer Retention E2E Capstone (with Drift & EU AI Act governance), and the *Presentation as Code* generator pipeline

## 3. Verification
- [x] 3.1 Run `npm test`, `ASTRO_TELEMETRY_DISABLED=1 npm run check`, and `ASTRO_TELEMETRY_DISABLED=1 npm run build` and verify zero errors, valid `/docs/training-cognitive-analytics/advanced-analytics-cognitive-ai/` output, and `/docs/cognitive-analytics/advanced-analytics-cognitive-ai-15h.pdf` copied to `dist/`.
