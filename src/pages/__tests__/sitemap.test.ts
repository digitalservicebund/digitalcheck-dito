// @vitest-environment node
import { allRoutes, prinzipien, type Route } from "@/config/routes";
import Sitemap from "@/pages/sitemap/index.astro";
import { renderToDOM } from "@/utils/testUtils";
import { within } from "@testing-library/dom";
import type { AstroComponentFactory } from "astro/runtime/server/index.js";
import { describe, expect, it } from "vitest";

const routes: readonly Route[] = allRoutes;

describe("Sitemap", () => {
  it("orders sub routes like the navigation (by navOrder)", async () => {
    const { dom } = await renderToDOM(Sitemap as AstroComponentFactory);
    const main = within(dom.querySelector("main")!);

    const prinzipienItem = main
      .getByRole("link", { name: prinzipien.title })
      .closest("li")!;
    const subRoutes = within(prinzipienItem.querySelector("ul")!)
      .getAllByRole("link")
      .map((link) =>
        routes.find((route) => route.path === link.getAttribute("href")),
      );

    expect(subRoutes.length).toBeGreaterThan(1);
    const navOrders = subRoutes.map((route) => route?.navOrder);
    expect(navOrders).toEqual(navOrders.toSorted((a, b) => a! - b!));
  });
});
