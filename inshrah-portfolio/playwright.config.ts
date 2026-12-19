import { defineConfig, devices } from "@playwright/test";

const PORT = Number(process.env.PORT ?? 3300);
const baseURL = process.env.PW_BASE_URL ?? `http://localhost:${PORT}`;

/**
 * Runs against a local server. By default it starts the production build
 * (`npm run build` first). Set PW_BASE_URL to test an already running dev server.
 * PW_CHROMIUM may point at a locally installed Chromium binary.
 */
export default defineConfig({
  testDir: "./tests",
  timeout: 60_000,
  expect: { timeout: 10_000 },
  fullyParallel: false,
  workers: 1,
  retries: 0,
  reporter: [["list"]],
  use: {
    baseURL,
    trace: "off",
    launchOptions: {
      executablePath: process.env.PW_CHROMIUM || undefined,
      args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
    },
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
    { name: "mobile", use: { ...devices["Pixel 7"], browserName: "chromium" } },
  ],
  webServer: process.env.PW_BASE_URL
    ? undefined
    : {
        command: `npx next start -p ${PORT}`,
        url: baseURL,
        reuseExistingServer: true,
        timeout: 120_000,
      },
});
