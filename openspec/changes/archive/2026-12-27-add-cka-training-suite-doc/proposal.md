# Proposal

## Why

Thirteen interrelated Kubernetes Administrator (CKA) training repositories — covering course slides and teaching guide, a full CKA reference textbook, a 48-exercise workbook, 214 rapid-response lab drills (across general, `kubeadm`, and `minikube` editions), a CKA mock exam with solutions, `kubeadm` cluster bootstrapping, observability, PostgreSQL/MongoDB StatefulSet clusters, supplemental exercises, and operational tools (`Headlamp`, `k9s`, `Popeye`) — are currently scattered across standalone GitHub repositories. Consolidating them into a single curated **Topic Field Manual** guide under **`Training & Kubernetes`** with locally hosted, directly downloadable PDFs makes the entire CKA curriculum discoverable as one cohesive learning hub without cluttering the Knowledge Map.

## What Changes

- Copy the 13 selected compiled PDF deliverables (~60.1 MB total) from the local CKA training repositories into `public/docs/cka/`:
  - `kubernetes-administracion-presentacion.pdf` (837 KB) & `guia-del-docente.pdf` (1.8 MB) from `training-kubernetes-admin`
  - `k8s-admin-notebook.pdf` (15 MB) from `poc-training-k8s-notebook`
  - `k8s-exercises-workbook.pdf` (1.4 MB) from `poc-training-k8s-workbook`
  - `kubernetes-administracion-laboratorios.pdf` (11 MB), `kubernetes-administracion-laboratorios-kubeadm.pdf` (11 MB), and `kubernetes-administracion-laboratorios-minikube.pdf` (11 MB) from `training-kubernetes-admin-labs`
  - `cka-exam-simulation.pdf` (582 KB) & `cka-exam-simulation-sol.pdf` (355 KB) from `poc-training-k8s-cka`
  - `k8s-cluster-kubeadm.pdf` (4.7 MB) from `poc-training-k8s-cluster-kubeadm`
  - `k8s-observabilidad.pdf` (845 KB) from `poc-training-k8s-observability`
  - `k8s-postgresql-statefulset.pdf` (482 KB) from `poc-training-k8s-cluster-postgresql`
  - `k8s-mongodb-statefulset.pdf` (1.0 MB) from `poc-training-k8s-cluster-mongo`
- Add the standalone Topic Field Manual guide `src/content/docs/topics/training-kubernetes/cka-training-suite.mdx` (`/docs/training-kubernetes/cka-training-suite`) tagged exclusively with `topic: "Training & Kubernetes"` and `topics: ["Training & Kubernetes"]`, linking `repoUrl` to `https://github.com/masalinas/training-kubernetes-admin`, presenting a Mermaid CKA learning-path diagram, and organizing all 13 GitHub repositories and 13 locally hosted PDFs across four progressive pillars (*Core Curriculum & Reference*, *Hands-On Practice & Exam Prep*, *Production Clusters & Observability*, and *Operations & Diagnostics Tooling*) with direct Open/Download actions and lazy-loaded inline `<details>` + `<iframe>` previews.

## Capabilities

### New Capabilities
- *(None)*

### Modified Capabilities
- `lab-docs`: Extend `Locally hosted PDF deliverables in documentation guides` with a scenario covering the **Kubernetes Administrator (CKA) Training & Labs Suite** (`/docs/training-kubernetes/cka-training-suite`), its 13 GitHub repository references, and its 13 locally hosted PDF deliverables under `/docs/cka/`.

## Impact

- **New static PDF assets:** 13 PDF files under `public/docs/cka/` (~60.1 MB total; largest single file 15 MB, well within Git and GitHub Pages limits).
- **New content file:** `src/content/docs/topics/training-kubernetes/cka-training-suite.mdx`.
- **Automatic downstream integration:** Astro build automatically creates the `"Training & Kubernetes"` topic node in the Knowledge Map, updates `/docs`, `/sitemap.xml`, `/llms.txt`, `/llms-full.txt`, `.md` mirrors, JSON-LD, and Pagefind search without modifying any layout or component code.
