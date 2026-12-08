import { defineConfig, devices } from "@playwright/test";
import path from "node:path";

// Expects a production build in dist/ (see `pnpm screenshots`), as the spec
// reads the pages to capture from it when collecting tests.
// `--ignore-lock` keeps `astro preview` in the foreground when run by agents.
export default defineConfig({
  testDir: ".",
  testMatch: "pages.screenshot.ts",
  fullyParallel: true,
  timeout: 30_000,
  reporter: "list",
  webServer: {
    command: `pnpm astro preview --port 5175 --ignore-lock --outDir ${process.env.SCREENSHOTS_DIST ?? "dist"}`,
    port: 5175,
    cwd: path.resolve(import.meta.dirname, "../.."),
  },
  use: { baseURL: "http://localhost:5175" },
  // Default viewports: full-page screenshots grow with the content anyway,
  // while taller viewports pad short pages with whitespace
  projects: [
    {
      name: "Desktop Chrome",
      use: { ...devices["Desktop Chrome"], channel: "chrome" },
    },
    { name: "Mobile Chrome", use: devices["Pixel 7"] },
  ],
});
