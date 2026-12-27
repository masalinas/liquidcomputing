# Proposal

## Why

Three related Docker training repositories — **`training-docker-fundamentals`** (the flagship 20-hour course deck of 81 slides + 41-page instructor teaching guide), **`poc-docker-cloud`** (deploying containers across AWS ECS Express Gateway, Azure ACI/Container Apps, and Google Cloud Run), and **`poc-docker-remote`** (remote Docker Host management via SSH, TCP `:2375`, and socket proxy container) — form one unified curriculum. Grouping them under a single curated **Topic Field Manual** guide in **`Training & Docker`** (paralleling `Training & Kubernetes`) with locally hosted PDFs and optimized multi-cloud screenshots makes the full course discoverable as one cohesive learning hub.

## What Changes

- Copy the two compiled PDF deliverables (~1.5 MB combined) from `/Users/miguel/git/training-docker-fundamentals/` into `public/docs/docker/`:
  - `public/docs/docker/docker-fundamentals-20h.pdf` (81 slides, 1.1 MB)
  - `public/docs/docker/guia-del-docente.pdf` (41 pages, 384 KB)
  *(Excluding the auxiliary 40 KB `doc/Dockers Fundamentals.pdf` brochure.)*
- Copy the six multi-cloud deployment screenshots from `/Users/miguel/git/poc-docker-cloud/images/` into `src/assets/docs/training-docker/`:
  - `aws-container.png`, `aws-portal-container.png`
  - `azure-resource-group.png`, `azure-app-container.png`
  - `gcloud-container.png`, `gcloud-portal-container.png`
- Add the standalone Topic Field Manual guide `src/content/docs/topics/training-docker/docker-fundamentals-suite.mdx` (`/docs/training-docker/docker-fundamentals-suite`) tagged exclusively with `topic: "Training & Docker"` and `topics: ["Training & Docker"]`, with `repoUrl: "https://github.com/masalinas/training-docker-fundamentals"`, presenting:
  - A Mermaid 4-day course & labs roadmap diagram
  - Course presentation & teaching guide PDF cards with direct Open/Download actions and lazy-loaded expandable `<details>` + `<iframe>` previews
  - Multi-Cloud Container Deployments (`poc-docker-cloud`) covering AWS, Azure, and GCP with sanitized CLI commands and lightbox-zoomable local screenshots
  - Remote Docker Host CLI Administration (`poc-docker-remote`) comparing SSH, direct TCP `:2375` daemon, and socket proxy container with TLS security caveats

## Capabilities

### New Capabilities
- *(None)*

### Modified Capabilities
- `lab-docs`: Extend `Locally hosted PDF deliverables in documentation guides` with a scenario covering the **Docker Fundamentals (20H) — Training & Labs Suite** (`/docs/training-docker/docker-fundamentals-suite`), its three repository references, and its two locally hosted PDF deliverables under `/docs/docker/`.

## Impact

- **New static PDF assets:** 2 PDFs under `public/docs/docker/` (~1.5 MB total).
- **New bundled image assets:** 6 PNG screenshots under `src/assets/docs/training-docker/` optimized to WebP by Astro at build time.
- **New content file:** `src/content/docs/topics/training-docker/docker-fundamentals-suite.mdx`.
- **Automatic downstream integration:** Astro build adds the `"Training & Docker"` topic node in the Knowledge Map and updates `/docs`, the paginated Curated Catalog Overview, `/sitemap.xml`, `/llms.txt`, `/llms-full.txt`, `.md` mirror, JSON-LD, and Pagefind search without modifying any layout or component code.
