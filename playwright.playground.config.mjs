import { defineConfig } from "@playwright/test";
import defaults from "./playwright.config.mjs";
const baseURL = process.env.PLAYGROUND_URL || "http://127.0.0.1:49165";
export default defineConfig({
  ...defaults,
  testMatch: ["**/playground.spec.js", "**/tabbar.spec.js"],
  use: { ...defaults.use, baseURL },
  webServer: process.env.PLAYGROUND_URL
    ? undefined
    : {
        command:
          "vite preview playground --host 127.0.0.1 --port 49165 --strictPort",
        url: baseURL,
      },
});
