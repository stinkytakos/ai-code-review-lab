import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "test",
  testMatch: "*.spec.js",
  use: { baseURL: "http://localhost:3000" },
  webServer: { command: "node src/server.js", url: "http://localhost:3000", reuseExistingServer: !process.env.CI },
});
