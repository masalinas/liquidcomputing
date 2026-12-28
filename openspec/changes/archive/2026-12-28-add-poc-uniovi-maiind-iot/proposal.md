# Proposal

## Why

The University of Oviedo **MAIIND** Master's program (*Máster en Automatización e Informática Industrial*, `https://maiind.dieecs.com/`) IoT Robotics Workshop consists of four coordinated repositories spanning embedded hardware telemetry through a containerized backend and live web dashboard:
- `masalinas/uniovi-robotics-workshop-deployment` (Docker Compose stack: Mosquitto MQTT/WS, Node-RED, LoopBack 4, MongoDB, Angular 19, Portainer)
- `masalinas/uniovi-robotics-workshop-arduino` (ESP32 WROOM-D & ESP8266 Wemos D1 R1 sketches with MPU6050 & ADXL345 IMUs)
- `masalinas/uniovi-robotics-workshop-backend` (LoopBack 4 REST API + MongoDB `Measure` persistence + OpenAPI Explorer)
- `masalinas/uniovi-robotics-workshop-frontend` (Angular 19 + PrimeNG v19 + Chart.js + `ngx-mqtt` real-time telemetry SPA)

Publishing this four-repository PoC under **`Training & IoT`** consolidates the complete hardware-to-cloud workshop into a single curated **Liquid PoC** catalog entry with all four repository links, optimized architecture/UI screenshots, and a reference link to the MAIIND Master's program.

## What Changes

- Copy six curated screenshots from `/Users/miguel/git/uniovi/robotics/` into `src/assets/pocs/uniovi-maiind-iot-robotics/`:
  - `iot-architecture.png` (from `uniovi-robotics-workshop-deployment/captures/iot_architecture.drawio.png`)
  - `esp32-adxl345-wiring.png` (from `uniovi-robotics-workshop-arduino/captures/ESP32_ADXL345_bb.png`)
  - `nodered-designer.png` (from `uniovi-robotics-workshop-deployment/captures/node-RED_designer.png`)
  - `loopback-openapi.png` (from `uniovi-robotics-workshop-deployment/captures/iot_swagger.png`)
  - `angular-realtime-dashboard.png` (from `uniovi-robotics-workshop-deployment/captures/iot_frontend.png`)
  - `iot-ai-future-architecture.png` (from `uniovi-robotics-workshop-deployment/captures/Iot_IA.png`)
- Add the multi-repo PoC entry `src/content/pocs/uniovi-maiind-iot-robotics.mdx` (`/pocs/uniovi-maiind-iot-robotics`) with:
  - `phase: "liquid"`, `status: "stable"`, `topics: ["Training & IoT"]`, `websiteUrl: "https://maiind.dieecs.com/"`, and all four module `repositories`
  - End-to-end Mermaid architecture diagram (`ESP32/ESP8266 + IMU` → `Mosquitto MQTT/WS` → `Node-RED` & `Angular 19 ngx-mqtt` → `LoopBack 4` → `MongoDB`)
  - Complete walkthrough of all four repositories, Docker Compose service topology, MQTT test commands, the 6 lightbox-zoomable screenshots, and the future IoT + AI (LLM + MCP + LM Studio) extension vision.

## Capabilities

### New Capabilities
- *(None)*

### Modified Capabilities
- *(None — standard multi-repo PoC catalog entry; `skip_specs: true`.)*

## Impact

- **New bundled image assets:** 6 PNG screenshots under `src/assets/pocs/uniovi-maiind-iot-robotics/` optimized to WebP by Astro at build time.
- **New content file:** `src/content/pocs/uniovi-maiind-iot-robotics.mdx`.
- **Automatic downstream integration:** Astro build adds the `"Training & IoT"` topic node in the Knowledge Map and updates `/pocs`, the paginated Curated Catalog Overview, `/sitemap.xml`, `/llms.txt`, `/llms-full.txt`, `.md` mirror, JSON-LD, and Pagefind search without modifying any layout or component code.
