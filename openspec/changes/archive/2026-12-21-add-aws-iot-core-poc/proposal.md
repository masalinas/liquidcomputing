# Proposal

## Why

The `masalinas/poc-aws-iot-core` repository demonstrates an end-to-end AWS IoT Core telemetry pipeline (MQTT over mTLS, dual IoT SQL rules, isolated private VPC without NAT Gateway, Secrets Manager VPC Endpoint, Lambda, DocumentDB, and SNS alerting provisioned via Terraform), but it is not yet documented in the `liquidcomputing.io` knowledge hub. Adding it alongside a reusable topic guide expands the portal's cloud IoT coverage and introduces first-class support for embedding optimized architecture images inside curated MDX entries.

## What Changes

- Add a curated **Liquid (PoC)** entry at `src/content/pocs/poc-aws-iot-core.mdx` (`/pocs/poc-aws-iot-core`) in English, tagged under `["AWS & IoT", "Architecture"]`, linking to `https://github.com/masalinas/poc-aws-iot-core`, documenting trade-offs, and cross-linking to the new topic guide.
- Copy the repository's architecture diagram (`images/diagrama_iot.jpeg`) into `src/assets/pocs/poc-aws-iot-core/diagrama_iot.jpeg` so Astro optimizes it at build time and renders it inside the PoC article.
- Add `.prose-lab img` styling in `src/styles/global.css` so embedded images inside MDX articles and docs render responsively with consistent borders, rounding, and spacing in both dark and light themes.
- Add a reusable **Topic Field Manual** guide at `src/content/docs/topics/aws-iot/iot-core-vpc-telemetry.mdx` (`/docs/aws-iot/iot-core-vpc-telemetry`) under the new `AWS & IoT` topic covering MQTT + mTLS device authentication, dual IoT SQL routing, NAT-less private VPC persistence with Secrets Manager Interface Endpoints, DocumentDB connectivity from Lambda, a Mermaid network/security diagram, and a production hardening checklist.

## Capabilities

### New Capabilities

_(None — all changes fit within existing portal capabilities.)_

### Modified Capabilities

- `lab-content-catalog`: Add support for rendering locally optimized, theme-framed raster/architecture images embedded within curated MDX entries, alongside the existing Mermaid diagram capability.

## Impact

- **Content**: New MDX files under `src/content/pocs/` and `src/content/docs/topics/aws-iot/`.
- **Assets**: New image asset under `src/assets/pocs/poc-aws-iot-core/diagrama_iot.jpeg` processed by Astro's built-in image pipeline.
- **Styling**: Minor CSS addition to `.prose-lab` in `src/styles/global.css`.
- **Generated projections**: Automatically updates the `/pocs` listing, `/docs` hub, Home Lab Index, Interactive Knowledge Map (introducing the `AWS & IoT` topic node), and Pagefind search index on build.
