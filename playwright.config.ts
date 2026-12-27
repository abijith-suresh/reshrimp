import { defineConfig, devices } from "@playwright/test";

const port = Number(process.env.PLAYWRIGHT_PORT ?? 4322);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("PLAYWRIGHT_PORT must be an integer from 1 to 65535");
}
const baseURL = `http://127.0.0.1:${port}`;

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  workers: 2,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [
    {
      name: "chromium",
      testMatch: [
        "**/image-workflow.spec.ts",
        "**/background-removal.spec.ts",
        "**/codec-compatibility.spec.ts",
        "**/marketing-layout.spec.ts",
      ],
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "firefox",
      testMatch: [
        "**/image-workflow.spec.ts",
        "**/codec-compatibility.spec.ts",
        "**/marketing-layout.spec.ts",
      ],
      use: { ...devices["Desktop Firefox"] },
    },
    {
      name: "webkit",
      testMatch: [
        "**/image-workflow.spec.ts",
        "**/codec-compatibility.spec.ts",
        "**/marketing-layout.spec.ts",
      ],
      use: { ...devices["Desktop Safari"] },
    },
    {
      name: "mobile-chromium",
      testMatch: [
        "**/image-workflow.spec.ts",
        "**/mobile-controls.spec.ts",
        "**/marketing-interactions.spec.ts",
        "**/marketing-layout.spec.ts",
      ],
      use: { ...devices["Pixel 7"] },
    },
  ],
  webServer: {
    command: `bun run preview --host 127.0.0.1 --port ${port} --ignore-lock`,
    url: `${baseURL}/app`,
    reuseExistingServer: false,
  },
});
