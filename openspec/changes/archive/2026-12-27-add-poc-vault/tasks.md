# Tasks

## 1. Local Image Assets

- [x] 1.1 Copy `vault_architecture.drawio.png`, `docker_services.png`, and `vault-portal.png` from `/Users/miguel/git/poc-vault/images/` into `src/assets/pocs/poc-vault/` and verify all three files are valid non-empty PNGs (`file` and `ls -lh`).

## 2. HashiCorp Vault PoC Entry

- [x] 2.1 Author `src/content/pocs/poc-vault.mdx` (`title: "HashiCorp Vault — Agent Auto-Auth, DB Rotation & Dynamic mTLS PoC"`, `phase: "liquid"`, `topics: ["IAM & Security"]`, `repoUrl: "https://github.com/masalinas/poc-vault"`) documenting the Raft-backed Vault Server setup (Docker Compose, Shamir 3/2 unseal), all three Vault Agent + AppRole patterns (KV v2 templating + KV vs. Database Static Role refresh comparison, PostgreSQL 16 60-second password rotation, and PKI internal Root CA dynamic mTLS with Nginx `:8443` + `curl` verification), embedded local images from `../../assets/pocs/poc-vault/`, and quickstart; verify zero schema or type errors with `ASTRO_TELEMETRY_DISABLED=1 npm run check`.

## 3. End-to-End Integration Verification

- [x] 3.1 Run `npm test`, `ASTRO_TELEMETRY_DISABLED=1 npm run check`, and `ASTRO_TELEMETRY_DISABLED=1 npm run build`, and verify `dist/pocs/poc-vault/index.html`, `dist/pocs/poc-vault.md`, and the three Astro-optimized WebP assets are generated cleanly and appear in `/pocs`, `dist/sitemap.xml`, `dist/llms.txt`, and Pagefind search under `"IAM & Security"`.
