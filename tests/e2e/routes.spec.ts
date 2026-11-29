import { expect, test } from "@playwright/test";
import { districts } from "../../content/districts";
import { quests } from "../../content/quests";
import { minigames } from "../../content/minigames";

const routes = [
  "/",
  "/map",
  "/lighthouse",
  "/collection",
  "/passport",
  "/toolkit",
  "/journal",
  "/educators",
  "/about",
  "/settings",
  ...districts.map((d) => `/district/${d.slug}`),
  ...quests.map((q) => `/quest/${q.id}`),
  ...minigames.map((m) => `/minigame/${m.slug}`),
];

test("every route loads and shows the disclaimer footer", async ({ page }) => {
  for (const route of routes) {
    await test.step(route, async () => {
      const response = await page.goto(route);
      expect(response?.ok(), `${route} returned ${response?.status()}`).toBe(true);
      await expect(page.locator("footer")).toContainText("not a medical tool", { timeout: 5_000 });
    });
  }
});

for (const width of [360, 768, 1280]) {
  test(`layout has no horizontal overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    for (const route of ["/", "/map", "/district/night-harbor", "/collection"]) {
      await page.goto(route);
      const overflow = await page.evaluate(() => ({
        scroll: document.documentElement.scrollWidth,
        client: document.documentElement.clientWidth,
      }));
      expect(overflow.scroll, `${route} overflows at ${width}px`).toBeLessThanOrEqual(overflow.client + 1);
    }
  });
}

