import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests",
  testMatch: "**/controls.spec.js",
  workers: 1,
  use: {
    baseURL: "http://127.0.0.1:49163",
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
  },
  webServer: {
    command: "npm run demo -- --host 127.0.0.1 --port 49163 --strictPort",
    url: "http://127.0.0.1:49163",
  },
});
