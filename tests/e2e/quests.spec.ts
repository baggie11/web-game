import { expect, test } from "@playwright/test";
import { districts } from "../../content/districts";
import { quests } from "../../content/quests";

test.describe("one full story per district", () => {
  for (const district of districts) {
    test(`${district.name}: complete a branching story`, async ({ page }) => {
      const quest = quests.find((q) => q.district === district.slug)!;
      await page.goto(`/quest/${quest.id}`);
      await expect(page.getByRole("heading", { name: quest.title })).toBeVisible();

      for (let step = 0; step < 6; step++) {
        if (await page.getByRole("heading", { name: "Nice — you made it through." }).isVisible()) {
          break;
        }
        const options = page.locator("button[aria-pressed]");
        await expect(options.first()).toBeVisible();
        await options.first().click();
        await expect(page.locator("[aria-live='polite']")).toBeVisible();
        const advance = page.getByRole("button", { name: /Continue|Finish this story/ });
        await advance.click();
      }

      await expect(page.getByRole("heading", { name: "Nice — you made it through." })).toBeVisible();
      await expect(page.getByText("Back to " + district.name)).toBeVisible();
    });
  }
});
