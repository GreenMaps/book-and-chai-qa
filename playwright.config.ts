import { defineConfig, devices } from "@playwright/test";
import { defineBddConfig } from "playwright-bdd";

// Which site to test. BASE_URL wins; otherwise TARGET picks one of the known sites.
//   TARGET=test  (default) https://test.bookandchai.com  — test data, safe to write
//   TARGET=prod            https://bookandchai.com       — real members: only @prod-safe scenarios
//   TARGET=local           http://localhost:4173         — `npm run build:test && npx vite preview` in the dev repo
const SITES = {
  test: "https://test.bookandchai.com",
  prod: "https://bookandchai.com",
  local: "http://localhost:4173"
} as const;
const target = (process.env.TARGET ?? "test") as keyof typeof SITES;
const baseURL = process.env.BASE_URL ?? SITES[target] ?? SITES.test;

// Production only ever runs read-only scenarios.
const grep = target === "prod" && !process.env.BASE_URL ? /@prod-safe/ : undefined;

const testDir = defineBddConfig({
  features: "features/**/*.feature",
  steps: ["steps/**/*.ts", "support/**/*.ts"]
});

const ci = !!process.env.CI;
// A browser already installed on this machine (optional), e.g. /opt/pw-browsers/chromium.
const executablePath = process.env.CHROMIUM_PATH || undefined;

export default defineConfig({
  testDir,
  grep,
  fullyParallel: true,
  forbidOnly: ci,
  retries: ci ? 1 : 0,
  workers: ci ? 2 : undefined,
  timeout: 45_000,
  expect: { timeout: 10_000 },
  reporter: [
    ["list"],
    ["html", { outputFolder: "reports/html", open: "never" }],
    ["junit", { outputFile: "reports/junit.xml" }],
    ["json", { outputFile: "reports/results.json" }]
  ],
  use: {
    baseURL,
    locale: "en-GB",
    timezoneId: "Asia/Tokyo",
    trace: "on-first-retry",
    screenshot: "only-on-failure",
    // NO_VIDEO=1 where ffmpeg is missing (a locally installed browser).
    video: process.env.NO_VIDEO ? "off" : "retain-on-failure"
  },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"], launchOptions: { executablePath } } },
    { name: "pixel-7", use: { ...devices["Pixel 7"], launchOptions: { executablePath } } },
    { name: "iphone-15", use: { ...devices["iPhone 15"] } }
  ]
});
