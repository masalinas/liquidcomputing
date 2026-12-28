# Tasks

## 1. Visual Assets
- [x] 1.1 Copy the 6 approved screenshots from `/Users/miguel/git/uniovi/robotics/` to `src/assets/pocs/uniovi-maiind-iot-robotics/` (`iot-architecture.png`, `esp32-adxl345-wiring.png`, `nodered-designer.png`, `loopback-openapi.png`, `angular-realtime-dashboard.png`, `iot-ai-future-architecture.png`).

## 2. Multi-Repo PoC Catalog Entry
- [x] 2.1 Create `src/content/pocs/uniovi-maiind-iot-robotics.mdx` (`phase: "liquid"`, `status: "stable"`, `topics: ["Training & IoT"]`, `websiteUrl: "https://maiind.dieecs.com/"`, 4 module `repositories`) with Mermaid end-to-end architecture diagram, all 6 bundled screenshots, Docker Compose service topology, ESP32/ESP8266 IMU firmware summary, LoopBack 4 + Angular 19 stack details, sanitized MQTT/ngrok commands, and future IoT + AI (LLM + MCP + LM Studio) architecture section.

## 3. Verification
- [x] 3.1 Run `npm test`, `ASTRO_TELEMETRY_DISABLED=1 npm run check`, and `ASTRO_TELEMETRY_DISABLED=1 npm run build` and verify `/pocs/uniovi-maiind-iot-robotics/index.html` builds cleanly with all 6 WebP-optimized screenshots and zero errors.
