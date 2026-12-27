# Proposal

## Why

**HashiCorp Vault Secrets Management PoC (`poc-vault`)** demonstrates deploying a Raft-backed HashiCorp Vault Server in Docker and automating secret injection across three real-world Vault Agent + AppRole patterns: KV v2 templating, automated PostgreSQL Static Role password rotation (every 60s), and dynamic PKI-issued mTLS certificates for Nginx. Publishing it under **Liquid (PoCs)** in the **`IAM & Security`** topic makes this practical secrets-management reference discoverable alongside the existing Keycloak Token Exchange PoC.

## What Changes

- Copy three visual assets from `/Users/miguel/git/poc-vault/images/` into `src/assets/pocs/poc-vault/`:
  - `vault_architecture.drawio.png`
  - `docker_services.png`
  - `vault-portal.png`
- Add the Liquid (PoC) catalog entry `src/content/pocs/poc-vault.mdx` (`/pocs/poc-vault`) titled **`HashiCorp Vault — Agent Auto-Auth, DB Rotation & Dynamic mTLS PoC`**, tagged exclusively with `topics: ["IAM & Security"]`, linked to `https://github.com/masalinas/poc-vault`, documenting:
  - Vault Server setup (Docker Compose, Raft storage, Shamir unseal 3 shares / threshold 2, UI & CLI)
  - Use Case 1: KV v2 Secret Engine with Vault Agent AppRole + `.ctmpl` templating (`app.env`) and the KV polling vs. Database TTL refresh comparison
  - Use Case 2: PostgreSQL 16 Static Role password rotation (`rotation_period="60s"`) via Database Secrets Engine (`pg.env`)
  - Use Case 3: Dynamic mTLS via PKI Secrets Engine (internal Root CA, `nginx-mtls` role, Nginx `:8443` + `curl --cacert --cert --key` verification)
  - Embedded locally bundled images (automatically zoomable via the site lightbox) and local quickstart

## Capabilities

### New Capabilities
- *(None — pure content entry using existing `lab-content-catalog` capabilities; `skip_specs: true` is set in `.openspec.yaml`.)*

### Modified Capabilities
- *(None)*

## Impact

- **New bundled image assets:** Three PNGs under `src/assets/pocs/poc-vault/` optimized to WebP by Astro at build time.
- **New content file:** `src/content/pocs/poc-vault.mdx`.
- **Automatic downstream integration:** Astro build updates `/pocs`, Knowledge Map (`IAM & Security`), `/sitemap.xml`, `/llms.txt`, `/llms-full.txt`, `.md` mirror, JSON-LD, and Pagefind search without modifying any layout or component code.
