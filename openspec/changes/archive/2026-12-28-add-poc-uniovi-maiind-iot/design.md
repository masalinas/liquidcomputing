# Design

## Context

`liquidcomputing` supports multi-repository **Liquid PoC** entries (`src/content/pocs/<slug>.mdx`) via the `repositories` frontmatter array (`{ label, url }[]`) plus an optional `websiteUrl`, rendering labeled external links for every repository in the PoC header.

## Decisions

- **Single multi-repo PoC under `Training & IoT`:**
  - File: `src/content/pocs/uniovi-maiind-iot-robotics.mdx` (`/pocs/uniovi-maiind-iot-robotics`)
  - `phase: "liquid"`, `status: "stable"`, `topics: ["Training & IoT"]`, `websiteUrl: "https://maiind.dieecs.com/"`
  - `repositories`:
    1. `Deployment & Stack` → `https://github.com/masalinas/uniovi-robotics-workshop-deployment`
    2. `ESP32 / ESP8266 Firmware` → `https://github.com/masalinas/uniovi-robotics-workshop-arduino`
    3. `Backend API (LoopBack 4)` → `https://github.com/masalinas/uniovi-robotics-workshop-backend`
    4. `Frontend Dashboard (Angular 19)` → `https://github.com/masalinas/uniovi-robotics-workshop-frontend`
- **Normalized image filenames:** Copy the 6 selected screenshots into `src/assets/pocs/uniovi-maiind-iot-robotics/` using clean kebab-case names so Astro compiles them to WebP and `MediaLightbox` enables click-to-zoom across all six figures.
- **Sanitized credentials:** Use placeholder credentials (`<MQTT_USER>`, `<MQTT_PASSWORD>`, `<NGROK_AUTHTOKEN>`) in CLI snippets instead of default lab passwords.
- **No spec delta (`skip_specs: true`):** Uses existing multi-repo PoC catalog schema with zero code changes.
