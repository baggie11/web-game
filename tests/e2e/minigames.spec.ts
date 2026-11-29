import { expect, test } from "@playwright/test";
import { districts } from "../../content/districts";
import { minigames } from "../../content/minigames";

test.describe("one skill game per district", () => {
  for (const district of districts) {
    test(`${district.name}: complete a skill game`, async ({ page }) => {
      const game = minigames.find((m) => m.district === district.slug)!;
      await page.goto(`/minigame/${game.slug}`);
      await expect(page.getByRole("heading", { level: 1, name: game.title, exact: true })).toBeVisible();

      // Every game has a keyboard-accessible Finish button so completion is always possible.
      const finish = page.getByRole("button", { name: /^Finish/ });
      await expect(finish.first()).toBeVisible({ timeout: 10_000 });
      await finish.first().click();
      await expect(page.getByRole("heading", { name: "Well done for giving it a go." })).toBeVisible();
    });
  }
});
