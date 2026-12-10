import { defineConfig, devices } from "@playwright/test";
const baseURL = process.env.PREVIEW_URL || "http://127.0.0.1:3000";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: false,
  workers: 1,
  timeout: 45000,
  expect: { timeout: 10000 },
  use: {
    baseURL,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
        launchOptions: { args: ["--enable-unsafe-swiftshader"] },
      },
    },
  ],
  webServer: {
    command: `pnpm start --port ${Number(new URL(baseURL).port || 3000)}`,
    url: baseURL,
    reuseExistingServer: true,
    timeout: 120000,
  },
});
