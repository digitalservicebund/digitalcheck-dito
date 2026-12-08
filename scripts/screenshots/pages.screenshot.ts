import { expect, test } from "@playwright/test";
import { globSync, readFileSync } from "node:fs";
import path from "node:path";

const rootDir = path.resolve(import.meta.dirname, "../..");
const year = new Date().getFullYear();

// Overridable for retired pages, see retired.sh
const distDir = process.env.SCREENSHOTS_DIST ?? path.join(rootDir, "dist");
const outDir = process.env.SCREENSHOTS_OUT ?? path.join(rootDir, "screenshots");
const excludeDirs = process.env.SCREENSHOTS_EXCLUDE?.split(":") ?? [];

// Every page of a build (incl. dynamic routes), minus redirect stubs
const listPages = (dir: string) =>
  globSync("**/index.html", { cwd: dir })
    .filter(
      (file) =>
        !readFileSync(path.join(dir, file), "utf8").includes(
          'http-equiv="refresh"',
        ),
    )
    .map((file) => `/${file.replace(/\/?index\.html$/, "")}`);

const excluded = new Set(excludeDirs.flatMap(listPages));
const paths = listPages(distDir)
  .filter((urlPath) => !excluded.has(urlPath))
  .toSorted();

for (const urlPath of paths) {
  test(urlPath, async ({ page }, testInfo) => {
    await page.goto(urlPath, { waitUntil: "networkidle" });

    // Pages needing client state (e.g. old wizard steps) redirect client-side
    const { pathname } = new URL(page.url());
    test.skip(
      pathname.replace(/(.)\/$/, "$1") !== urlPath,
      `redirects to ${pathname}`,
    );

    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

    // Full-page screenshots don't scroll, so lazy images would stay blank
    await page.evaluate(async () => {
      const images = [...document.images];
      images.forEach((img) => (img.loading = "eager"));
      await Promise.all(images.map((img) => img.decode().catch(() => {})));
    });

    const slug = urlPath.slice(1).replaceAll("/", "-") || "index";
    const variant = testInfo.project.name.startsWith("Mobile") ? "-mobile" : "";
    await page.screenshot({
      path: path.join(outDir, `${slug}-screenshot${variant}-${year}.png`),
      fullPage: true,
    });
  });
}
