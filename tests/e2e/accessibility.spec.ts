import AxeBuilder from "@axe-core/playwright";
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
  ...quests.slice(0, 8).map((q) => `/quest/${q.id}`),
  ...minigames.slice(0, 9).map((m) => `/minigame/${m.slug}`),
];

for (const theme of ["light", "dark"] as const) {
  test(`axe scan is clean in ${theme} theme`, async ({ browser, baseURL }) => {
    test.setTimeout(180_000);
    const context = await browser.newContext({ baseURL });
    await context.addInitScript((value) => {
      window.localStorage.setItem(
        "little-steps:save",
        JSON.stringify({
          state: {
            profile: null,
            settings: {
              theme: value,
              sound: false,
              dyslexiaFriendly: false,
              largeText: false,
              reduceMotion: false,
              regionId: "placeholder",
            },
            completedQuests: {},
            completedMinigames: [],
            journal: [],
          },
          version: 1,
        }),
      );
    }, theme);
    await context.addInitScript(() => {
      document.addEventListener("DOMContentLoaded", () => {
        const style = document.createElement("style");
        style.textContent =
          "*, *::before, *::after { transition: none !important; animation: none !important; }";
        document.head.appendChild(style);
      });
    });
    const page = await context.newPage();

    for (const route of routes) {
      await test.step(`${theme} ${route}`, async () => {
        await page.goto(route);
        await page.waitForFunction(
          (expected) => document.documentElement.dataset.theme === expected,
          theme,
        );
        await page.waitForTimeout(200);
        const results = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
          .analyze();
        expect(
          results.violations,
          `${theme} ${route}: ${results.violations.map((v) => `${v.id} (${v.nodes.length})`).join(", ")}`,
        ).toEqual([]);
      });
    }
    await context.close();
  });
}
