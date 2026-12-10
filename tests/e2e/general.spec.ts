import { type APIRequestContext, expect, test } from "@playwright/test";
import { JSDOM } from "jsdom";

import {
  allRoutes,
  assistent,
  assistent_dokumentation,
  assistent_erarbeitung,
  assistent_vorpruefung,
  barrierefreiheit,
  datenschutz,
  home,
  impressum,
  type Route,
} from "@/config/routes";

async function getTitle(request: APIRequestContext, path: string) {
  const html = await (await request.get(path)).text();
  return new JSDOM(html).window.document.title;
}

function getExpectedTitle(route: Route) {
  if (route.path === home.path)
    return "Digitalcheck: Digitaltaugliche Regelungen erarbeiten";
  // section-prefixed titles, e.g. "Vorprüfung: IT-System – Digitalcheck"
  const section = (
    [
      [assistent_dokumentation, "Dokumentation"],
      [assistent_erarbeitung, "Erarbeitung"],
      [assistent_vorpruefung, "Vorprüfung"],
    ] as const
  ).find(([parent]) => route.path.startsWith(`${parent.path}/`))?.[1];
  return `${section ? `${section}: ` : ""}${route.title} — Digitalcheck`;
}

test.describe("page titles", () => {
  allRoutes
    .filter((route) => !route.isStagingOnly)
    .forEach((route) => {
      test(`${route.path} has correct title`, async ({ request }) => {
        expect(await getTitle(request, route.path)).toBe(
          getExpectedTitle(route),
        );
      });
    });

  test("error page title is correct", async ({ request }) => {
    expect(await getTitle(request, "/does-not-exist")).toBe(
      "Fehler — Digitalcheck",
    );
  });
});

test.describe("landing page", () => {
  test("landing is reachable and has h1", async ({ page }) => {
    await page.goto("/");
    // noinspection CssInvalidPseudoSelector
    await expect(
      page.locator("h1:has-text('Digitaltaugliche Regelungen erarbeiten')"),
    ).toBeVisible();
  });

  test("CTA on landing works", async ({ page }) => {
    await page.goto(home.path);
    await page
      .getByRole("link", { name: "Digitalcheck durchführen" })
      .first()
      .click();
    await expect(page).toHaveURL(assistent.path);
  });
});

test("footer is displayed", async ({ page }) => {
  await page.goto(home.path);
  const footerEl = page.getByRole("contentinfo", { name: "Seitenfußbereich" });
  await expect(footerEl).toBeVisible();
  await expect(
    footerEl.getByRole("navigation", { name: "Schnellübersicht" }),
  ).toBeVisible();
  await expect(
    footerEl.getByRole("navigation", { name: "Externe Verlinkungen" }),
  ).toBeVisible();
});

test.describe("links", () => {
  [
    { name: "Datenschutzerklärung", url: datenschutz.path },
    { name: "Barrierefreiheit", url: barrierefreiheit.path },
    { name: "Impressum", url: impressum.path },
  ].forEach(({ name, url }) => {
    test(`link ${url} in footer works`, async ({ page }) => {
      await page.goto(home.path);
      await page.getByRole("link", { name: name }).click();
      await expect(page).toHaveURL(url);
    });
  });

  test("links in landing page work", async ({ page }) => {
    await page.goto(home.path);
    await page
      .getByRole("main")
      .getByRole("link", { name: "Zur Erarbeitung" })
      .click();
    await expect(page).toHaveURL(assistent_erarbeitung.path);
  });

  test("links leading to external pages have icon", async ({ page }) => {
    await page.goto(home.path, { waitUntil: "domcontentloaded" });
    const linkLocator = page.getByRole("link", {
      name: "DigitalService GmbH des Bundes",
    });
    const afterBackgroundColor = await linkLocator.evaluate((el) => {
      return globalThis
        .getComputedStyle(el, "::after")
        .getPropertyValue("background-color");
    });
    expect(afterBackgroundColor).toBeTruthy();
  });
});

test.describe("error pages", () => {
  test("error page is displayed for 404s", async ({ page }) => {
    const response = await page.goto("/does-not-exist");
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("main")).toContainText(
      "Seite konnte nicht gefunden werden",
    );
  });

  test("can return to landing page from an error", async ({ page }) => {
    const response = await page.goto("/does-not-exist");
    expect(response?.status()).toBe(404);
    await page.getByRole("link", { name: "Zurück zur Startseite" }).click();
    await expect(page).toHaveURL(home.path);
  });
});
