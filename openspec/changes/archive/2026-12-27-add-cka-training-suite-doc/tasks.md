# Tasks

## 1. Local CKA PDF Deliverables

- [x] 1.1 Copy the 13 selected PDF deliverables into `public/docs/cka/` (`kubernetes-administracion-presentacion.pdf`, `guia-del-docente.pdf`, `k8s-admin-notebook.pdf`, `k8s-exercises-workbook.pdf`, `kubernetes-administracion-laboratorios.pdf`, `kubernetes-administracion-laboratorios-kubeadm.pdf`, `kubernetes-administracion-laboratorios-minikube.pdf`, `cka-exam-simulation.pdf`, `cka-exam-simulation-sol.pdf`, `k8s-cluster-kubeadm.pdf`, `k8s-observabilidad.pdf`, `k8s-postgresql-statefulset.pdf`, `k8s-mongodb-statefulset.pdf`), excluding `doc/KUBERNETES ADMINISTRACIÓN (CLUSTERS, SEGURIDAD, OBSERVABILIDAD) (2).pdf`, and verify all 13 files are valid non-empty PDFs (`file` and `ls -lh`).

## 2. CKA Training Suite Topic Documentation Guide

- [x] 2.1 Author `src/content/docs/topics/training-kubernetes/cka-training-suite.mdx` (`docKind: "topic"`, `topic: "Training & Kubernetes"`, `topics: ["Training & Kubernetes"]`, `repoUrl: "https://github.com/masalinas/training-kubernetes-admin"`) presenting a Mermaid CKA learning-path diagram, all 13 GitHub repositories organized into four progressive sections (*Core Curriculum & Reference*, *Hands-On Practice & Exam Prep*, *Production Clusters & Observability*, *Operations & Diagnostics Tooling*) with safe external links, and direct Open/Download actions plus lazy-loaded expandable `<details>` + `<iframe>` previews for all 13 PDFs under `/docs/cka/`; verify zero schema or type errors with `ASTRO_TELEMETRY_DISABLED=1 npm run check`.

## 3. End-to-End Integration Verification

- [x] 3.1 Run `npm test`, `ASTRO_TELEMETRY_DISABLED=1 npm run check`, and `ASTRO_TELEMETRY_DISABLED=1 npm run build`, and verify `dist/docs/training-kubernetes/cka-training-suite/index.html`, `dist/docs/training-kubernetes/cka-training-suite.md`, and all 13 `dist/docs/cka/*.pdf` assets are generated cleanly and appear in `/docs`, `dist/sitemap.xml`, `dist/llms.txt`, and Pagefind search under the `"Training & Kubernetes"` topic.
