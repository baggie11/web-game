import { expect, test, type Page } from "@playwright/test";
import { quests } from "../../content/quests";

const supportiveIdsForQuest = (questId: string): string[] => {
  const quest = quests.find((q) => q.id === questId);
  if (!quest) return [];
  return quest.beats
    .flatMap((beat) => beat.options)
    .filter((option) => option.feedback.kind === "supportive")
    .map((option) => option.id);
};

const seedRepairs = async (page: Page, count: number) => {
  let remaining = count;
  const completedQuests: Record<string, { completedAt: number; choiceIds: string[] }> = {};
  for (const quest of quests) {
    if (remaining <= 0) break;
    const ids = supportiveIdsForQuest(quest.id);
    const take = Math.min(remaining, ids.length);
    completedQuests[quest.id] = { completedAt: 1, choiceIds: ids.slice(0, take) };
    remaining -= take;
  }
  await page.addInitScript((state) => {
    window.localStorage.setItem(
      "little-steps:save",
      JSON.stringify({
        state: {
          profile: null,
          settings: {
            theme: "light",
            sound: false,
            dyslexiaFriendly: false,
            largeText: false,
            reduceMotion: false,
            regionId: "placeholder",
          },
          completedQuests: state.completedQuests,
          completedMinigames: [],
          journal: [],
        },
        version: 1,
      }),
    );
  }, { completedQuests });
};

test.describe("lighthouse restoration", () => {
  test("explains the repair stages before any progress", async ({ page }) => {
    await page.goto("/lighthouse");
    await expect(page.getByRole("heading", { level: 1, name: "Lighthouse restoration" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Waiting for the first repair" })).toBeVisible();
    await expect(page.getByText("Scaffolding up", { exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { name: "What the beam reveals" })).toBeVisible();
  });

  test("the beam opens the far districts on the map", async ({ page }) => {
    await seedRepairs(page, 22);
    await page.goto("/map");
    await expect(page.getByRole("link", { name: /Night Harbor/ }).first()).toBeVisible();
    await expect(page.getByRole("link", { name: /Helpers' Hall/ }).first()).toBeVisible();
    await expect(page.getByRole("link", { name: /Reflection Tower/ }).first()).toBeVisible();
    await expect(page.getByText("Revealed by the beam")).toHaveCount(0);
    await expect(page.getByText(/The beam has reached every district/)).toBeVisible();

    await page.goto("/district/night-harbor");
    await expect(page.getByRole("heading", { level: 1, name: "Night Harbor" })).toBeVisible();
  });
});
