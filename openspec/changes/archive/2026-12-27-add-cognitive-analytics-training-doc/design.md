# Design

## Context

`liquidcomputing` organizes technical training curricula as standalone **Topic Field Manual** guides (`docKind: "topic"`) under `src/content/docs/topics/<topic-slug>/`, matching:
- `Training & Kubernetes` (`/docs/training-kubernetes/cka-training-suite`)
- `Training & Docker` (`/docs/training-docker/docker-fundamentals-suite`)
- `Training & SQL Server` (`/docs/training-sqlserver/sql-server-dba-suite`)

This change adds **`Training & Cognitive Analytics`** for `masalinas/training-analisis-cognitivo` with its 41-slide PDF deck hosted locally.

## Goals / Non-Goals

**Goals:**
- Publish one cohesive Field Manual page at `/docs/training-cognitive-analytics/advanced-analytics-cognitive-ai` under topic **`Training & Cognitive Analytics`**.
- Host the compiled 41-slide PDF deck at `public/docs/cognitive-analytics/advanced-analytics-cognitive-ai-15h.pdf` with direct Open/Download links and a lazy-loaded `<details>` + `<iframe>` preview.
- Document the 15-hour modular syllabus (Modules 0–6), Python hands-on stack, 5 practical labs, Proactive Customer Retention E2E Capstone (including EU AI Act governance), and the *Presentation as Code* generator pipeline.

**Non-Goals:**
- Generating or committing `GUIA_DEL_DOCENTE.md` or converting it to PDF.
- Creating a separate PoC or Product catalog entry.
- Modifying any Astro layouts, components, schemas, or client scripts.

## Decisions

1. **Topic Naming & File Path:**
   - File: `src/content/docs/topics/training-cognitive-analytics/advanced-analytics-cognitive-ai.mdx`
   - Frontmatter: `docKind: "topic"`, `topic: "Training & Cognitive Analytics"`, `topics: ["Training & Cognitive Analytics"]`, `repoUrl: "https://github.com/masalinas/training-analisis-cognitivo"`, `order: 1`.
2. **Static PDF Asset Path:**
   - Normalize `Analitica_Avanzada_e_Inteligencia_Cognitiva.pdf` (843 KB) to `public/docs/cognitive-analytics/advanced-analytics-cognitive-ai-15h.pdf` for clean, URL-safe routing.
3. **Mermaid Diagram Formatting:**
   - Use explicit module labels (`Module 0:`, `Module 1:`, ..., `Module 6:`) with no leading `1.`/`2.` numbered-list prefixes so Markdown/Mermaid parsers render cleanly.

## Risks / Trade-offs

- **Minimal size footprint (+843 KB):** Single compiled PDF is lightweight and fast to serve on GitHub Pages.
- **No external screenshots:** The source repository does not ship standalone image files; the Mermaid curriculum diagram and structured lab/stack tables carry visual clarity alongside the embedded PDF preview.
