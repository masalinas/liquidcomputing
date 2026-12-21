# Tasks

## 1. Visual Asset & Image Framing

- [x] 1.1 Download `images/diagrama_iot.jpeg` from `https://github.com/masalinas/poc-aws-iot-core` (branch `master`) into `src/assets/pocs/poc-aws-iot-core/diagrama_iot.jpeg` and verify the file exists and is a valid JPEG image (`file src/assets/pocs/poc-aws-iot-core/diagrama_iot.jpeg`).
- [x] 1.2 Add `.prose-lab img` responsive framing styles (max-width, auto height, rounded corners, `var(--lc-border)`, `var(--lc-bg-elevated)`, centered vertical margin) to `src/styles/global.css` and verify `npm run check` passes cleanly.

## 2. Topic Field Manual Guide (`AWS & IoT`)

- [x] 2.1 Create `src/content/docs/topics/aws-iot/iot-core-vpc-telemetry.mdx` in English with valid frontmatter (`docKind: "topic"`, `topic: "AWS & IoT"`, `topics: ["AWS & IoT", "Architecture"]`, `order: 1`, `updatedAt`), covering MQTT + mTLS X.509 device authentication, dual IoT SQL rules, NAT-less private VPC persistence using a Secrets Manager VPC Interface Endpoint, Lambda warm-container DocumentDB connectivity (`tls=True`, `retryWrites=False`), a Mermaid network/security diagram, a production hardening checklist, and a reference link to `/pocs/poc-aws-iot-core`; verify frontmatter schema passes via `npm run check`.

## 3. Curated PoC Entry (`poc-aws-iot-core`)

- [x] 3.1 Create `src/content/pocs/poc-aws-iot-core.mdx` in English with valid frontmatter (`phase: "liquid"`, `topics: ["AWS & IoT", "Architecture"]`, `stack`, `repoUrl: "https://github.com/masalinas/poc-aws-iot-core"`, `status: "active"`, `relatedDocs: ["/docs/aws-iot/iot-core-vpc-telemetry"]`, `featured`, `updatedAt`), embedding `../../assets/pocs/poc-aws-iot-core/diagrama_iot.jpeg` with descriptive alt text, explaining the problem, Terraform-provisioned architecture, deployment/testing highlights, and key engineering trade-offs; verify frontmatter and asset resolution pass via `npm run check`.

## 4. End-to-End Integration Verification

- [x] 4.1 Run `npm test && npm run check && npm run build` and verify zero errors, that `dist/pocs/poc-aws-iot-core/index.html` renders a locally emitted optimized image under `/_astro/` (no raw GitHub image hotlink) with a link to `/docs/aws-iot/iot-core-vpc-telemetry`, and that `dist/docs/aws-iot/iot-core-vpc-telemetry/index.html` renders with the `AWS & IoT` topic sidebar and link back to `/pocs/poc-aws-iot-core`.
