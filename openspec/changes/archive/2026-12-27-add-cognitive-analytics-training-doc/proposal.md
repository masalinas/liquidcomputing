# Proposal

## Why

The **`training-analisis-cognitivo`** repository contains a complete 15-hour specialization program in **Advanced Analytics & Cognitive Intelligence** — built as *Presentation as Code* (`pptxgenjs` + LibreOffice + OpenSpec) with a 41-slide technical deck, 5 hands-on Python labs (EDA/VIF/Isolation Forest, Semantic RAG with ChromaDB, Churn Modeling with XGBoost/Optuna/SHAP, Aspect-Based Sentiment Analysis with Hugging Face Transformers, and Executive Data Apps with Streamlit/Plotly), and an end-to-end EU AI Act capstone. Publishing it as a curated **Topic Field Manual** guide under **`Training & Cognitive Analytics`** (paralleling `Training & Kubernetes`, `Training & Docker`, and `Training & SQL Server`) with a locally hosted PDF deck makes the full curriculum directly browsable and downloadable on `liquidcomputing`.

## What Changes

- Copy the compiled 41-slide PDF deliverable (843 KB) from `/Users/miguel/git/training-analisis-cognitivo/Analitica_Avanzada_e_Inteligencia_Cognitiva.pdf` to `public/docs/cognitive-analytics/advanced-analytics-cognitive-ai-15h.pdf`.
- Add the standalone Topic Field Manual guide `src/content/docs/topics/training-cognitive-analytics/advanced-analytics-cognitive-ai.mdx` (`/docs/training-cognitive-analytics/advanced-analytics-cognitive-ai`) tagged with `topic: "Training & Cognitive Analytics"` and `topics: ["Training & Cognitive Analytics"]`, with `repoUrl: "https://github.com/masalinas/training-analisis-cognitivo"`, presenting:
  - A Mermaid 15-hour curriculum & capstone roadmap (Module 0 through Module 6)
  - The modular 15-hour breakdown table and Python hands-on stack (`pandas`, `ydata-profiling`, `scikit-learn`, `xgboost`, `optuna`, `shap`, `transformers`, `chromadb`, `sentence-transformers`, `streamlit`, `plotly`)
  - Detailed summaries of all 5 hands-on Python labs and the Proactive Customer Retention E2E Capstone (including Data/Concept Drift monitoring under the EU AI Act)
  - Overview of the *Presentation as Code* generator pipeline (`pptxgenjs`, `generate_guide.js`, LibreOffice Headless, OpenSpec)
  - Locally hosted PDF deliverable card with direct Open/Download actions and a lazy-loaded `<details>` + `<iframe>` preview.

## Capabilities

### New Capabilities
- *(None)*

### Modified Capabilities
- `lab-docs`: Extend `Locally hosted PDF deliverables in documentation guides` with a scenario covering the **Advanced Analytics & Cognitive Intelligence (15H) Training Guide** (`/docs/training-cognitive-analytics/advanced-analytics-cognitive-ai`), its backing `masalinas/training-analisis-cognitivo` repository link, and its locally hosted PDF deliverable under `/docs/cognitive-analytics/advanced-analytics-cognitive-ai-15h.pdf`.

## Impact

- **New static PDF asset:** 1 PDF under `public/docs/cognitive-analytics/advanced-analytics-cognitive-ai-15h.pdf` (843 KB).
- **New content file:** `src/content/docs/topics/training-cognitive-analytics/advanced-analytics-cognitive-ai.mdx`.
- **Automatic downstream integration:** Astro build adds the `"Training & Cognitive Analytics"` topic node in the Knowledge Map and updates `/docs`, the paginated Curated Catalog Overview, `/sitemap.xml`, `/llms.txt`, `/llms-full.txt`, `.md` mirror, JSON-LD, and Pagefind search without modifying any layout or component code.
