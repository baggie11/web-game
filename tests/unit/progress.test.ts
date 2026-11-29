import { describe, expect, it } from "vitest";
import {
  companions,
  districts,
  lighthouseStages,
  minigames,
  notes,
  quests,
  toolkitTips,
} from "@/content";
import {
  completedQuestCount,
  districtProgress,
  earnedBadgeIds,
  earnedCompanionIds,
  earnedNoteIds,
  isDistrictRevealed,
  lighthouseStatus,
  milestoneList,
  rotateOptions,
  supportiveChoiceCount,
  unlockedTipIds,
  type ProgressSnapshot,
} from "@/lib/progress";
import { migrateSave } from "@/store/game-store";

const withQuests = (...ids: string[]): ProgressSnapshot => ({
  completedQuests: Object.fromEntries(
    ids.map((id) => [id, { completedAt: 1, choiceIds: ["choice-a"] }]),
  ),
  completedMinigames: [],
});

const supportiveIdsForQuest = (questId: string): string[] => {
  const quest = quests.find((q) => q.id === questId);
  if (!quest) return [];
  return quest.beats
    .flatMap((beat) => beat.options)
    .filter((option) => option.feedback.kind === "supportive")
    .map((option) => option.id);
};

/** Seed N real supportive choices so the derived lighthouse stages can be tested. */
const withRepairs = (count: number): ProgressSnapshot => {
  let remaining = count;
  const completedQuests: ProgressSnapshot["completedQuests"] = {};
  for (const quest of quests) {
    if (remaining <= 0) break;
    const ids = supportiveIdsForQuest(quest.id);
    const take = Math.min(remaining, ids.length);
    completedQuests[quest.id] = { completedAt: 1, choiceIds: ids.slice(0, take) };
    remaining -= take;
  }
  return { completedQuests, completedMinigames: [] };
};

const allDone = (): ProgressSnapshot => ({
  completedQuests: Object.fromEntries(
    quests.map((q) => [
      q.id,
      { completedAt: 1, choiceIds: supportiveIdsForQuest(q.id) },
    ]),
  ),
  completedMinigames: minigames.map((m) => m.id),
});

describe("content integrity", () => {
  it("ships the target number of quests across all districts", () => {
    expect(quests.length).toBeGreaterThanOrEqual(20);
    expect(quests.length).toBeLessThanOrEqual(25);
    for (const d of districts) {
      const q = quests.filter((item) => item.district === d.slug);
      expect(q.length).toBeGreaterThanOrEqual(2);
      expect(q.length).toBeLessThanOrEqual(4);
    }
  });

  it("has unique ids and valid note/companion references", () => {
    expect(new Set(quests.map((q) => q.id)).size).toBe(quests.length);
    expect(notes.length).toBeGreaterThanOrEqual(20);
    expect(companions.length).toBeGreaterThanOrEqual(10);
    for (const q of quests) {
      expect(notes.some((note) => note.id === q.noteId)).toBe(true);
    }
    for (const d of districts) {
      expect(companions.some((c) => c.id === d.companionId)).toBe(true);
    }
  });

  it("gives every quest 3-5 beats, 3-4 neutral-looking options and educator goals", () => {
    const kinds = new Set(["supportive", "could-be-more-supportive", "tricky"]);
    for (const q of quests) {
      expect(q.beats.length).toBeGreaterThanOrEqual(3);
      expect(q.beats.length).toBeLessThanOrEqual(5);
      expect(q.educatorNotes.learningGoals.length).toBeGreaterThan(0);
      expect(q.learningGoal).toBeTruthy();
      const ids = new Set<string>();
      for (const beat of q.beats) {
        expect(beat.options.length).toBeGreaterThanOrEqual(3);
        expect(beat.options.length).toBeLessThanOrEqual(4);
        for (const o of beat.options) {
          expect(ids.has(o.id)).toBe(false);
          ids.add(o.id);
          expect(kinds.has(o.feedback.kind)).toBe(true);
          const sentences = o.feedback.explanation.split(/[.!?]+/).filter(Boolean).length;
          expect(sentences).toBeGreaterThanOrEqual(1);
          expect(sentences).toBeLessThanOrEqual(3);
        }
      }
    }
  });

  it("never labels a character or promises a fix in feedback", () => {
    const banned = /\b(depress(ed|ion)?|anxi(ous|ety)|ADHD|OCD|bipolar|schizophren\w*|diagnos\w*|score|rating|will fix|cure)\b/i;
    for (const q of quests) {
      for (const beat of q.beats) {
        for (const o of beat.options) {
          expect(o.feedback.explanation).not.toMatch(banned);
          expect(o.text).not.toMatch(banned);
        }
      }
    }
  });

  it("routes safety stories to a trusted adult, counsellor or emergency services", () => {
    const safety = quests.filter((q) => q.safetyTopic);
    expect(safety.length).toBeGreaterThan(0);
    for (const q of safety) {
      const routes = q.beats.flatMap((b) => b.options).filter((o) => o.routeToSupport);
      expect(routes.length).toBeGreaterThan(0);
      const text = routes.map((o) => `${o.text} ${o.feedback.explanation}`).join(" ");
      expect(text).toMatch(/trusted adult|counsellor|counselor|emergency services/i);
    }
  });

  it("ships the five named lighthouse repair stages", () => {
    expect(lighthouseStages.map((s) => s.id)).toEqual([
      "scaffolding",
      "lamp",
      "lens",
      "beam",
      "finale",
    ]);
    for (let i = 1; i < lighthouseStages.length; i++) {
      expect(lighthouseStages[i].threshold).toBeGreaterThan(lighthouseStages[i - 1].threshold);
    }
  });
});

describe("unlock rules", () => {
  it("derives light notes only from completed quests", () => {
    expect(earnedNoteIds({ completedQuests: {}, completedMinigames: [] })).toEqual([]);
    const ids = earnedNoteIds(withQuests(quests[0].id));
    expect(ids).toEqual([quests[0].noteId]);
  });

  it("counts supportive choices, not every choice, as lighthouse repairs", () => {
    expect(supportiveChoiceCount({ completedQuests: {}, completedMinigames: [] })).toBe(0);
    expect(supportiveChoiceCount(withQuests(quests[0].id))).toBe(0);
    expect(supportiveChoiceCount(withRepairs(3))).toBe(3);
  });

  it("advances through the lighthouse stages at the configured thresholds", () => {
    expect(lighthouseStatus(withRepairs(0)).stage).toBeNull();
    for (const stage of lighthouseStages) {
      const status = lighthouseStatus(withRepairs(stage.threshold));
      expect(status.stage?.id).toBe(stage.id);
      expect(status.repairs).toBe(stage.threshold);
    }
    const beam = lighthouseStatus(withRepairs(22));
    expect(beam.beamLit).toBe(true);
    expect(beam.nextStage?.id).toBe("finale");
  });

  it("keeps far districts dark until the beam stage", () => {
    const empty = { completedQuests: {}, completedMinigames: [] };
    expect(isDistrictRevealed(empty, "garden-grove")).toBe(true);
    expect(isDistrictRevealed(empty, "night-harbor")).toBe(false);
    expect(isDistrictRevealed(withRepairs(21), "night-harbor")).toBe(false);
    expect(isDistrictRevealed(withRepairs(22), "night-harbor")).toBe(true);
    expect(isDistrictRevealed(withRepairs(22), "helpers-hall")).toBe(true);
    expect(isDistrictRevealed(withRepairs(22), "reflection-tower")).toBe(true);
  });

  it("awards a companion only when a whole district is complete", () => {
    const district = districts[0];
    const inDistrict = quests.filter((q) => q.district === district.slug);
    const partial = withQuests(...inDistrict.slice(0, -1).map((q) => q.id));
    expect(earnedCompanionIds(partial)).not.toContain(district.companionId);
    const complete = withQuests(...inDistrict.map((q) => q.id));
    expect(earnedCompanionIds(complete)).toContain(district.companionId);
  });

  it("unlocks tips and badges from exploration only", () => {
    const empty = { completedQuests: {}, completedMinigames: [] };
    expect(completedQuestCount(empty)).toBe(0);
    expect(unlockedTipIds(empty).length).toBe(
      toolkitTips.filter((t) => t.unlockedBy.length === 0).length,
    );
    const done = allDone();
    expect(unlockedTipIds(done).length).toBe(toolkitTips.length);
    expect(earnedBadgeIds(done)).toContain("badge-full-map");
    expect(earnedBadgeIds(done)).toContain("badge-collector");
    expect(earnedBadgeIds(done)).toContain("badge-beam");
    expect(earnedBadgeIds(done)).toContain("badge-finale");
  });
});

describe("milestones", () => {
  it("marks first quest, district completion, lighthouse stages and full map", () => {
    const empty = milestoneList({ completedQuests: {}, completedMinigames: [] });
    expect(empty.find((m) => m.id === "milestone-first-quest")?.done).toBe(false);
    expect(empty.find((m) => m.id === "milestone-first-repair")?.done).toBe(false);

    const first = milestoneList(withRepairs(1));
    expect(first.find((m) => m.id === "milestone-first-repair")?.done).toBe(true);

    const done = milestoneList(allDone());
    expect(done.every((m) => m.done)).toBe(true);
    expect(done.find((m) => m.id === "milestone-full-map")?.done).toBe(true);
    expect(done.find((m) => m.id === "milestone-beam-stage")?.done).toBe(true);
    expect(done.find((m) => m.id === "milestone-finale-stage")?.done).toBe(true);
  });

  it("counts district quests and games toward the stamp", () => {
    const d = districts[0];
    const qs = quests.filter((q) => q.district === d.slug);
    const gs = minigames.filter((g) => g.district === d.slug);
    const p: ProgressSnapshot = {
      completedQuests: Object.fromEntries(
        qs.slice(0, 1).map((q) => [q.id, { completedAt: 1, choiceIds: [] }]),
      ),
      completedMinigames: [],
    };
    const progress = districtProgress(p, d.slug);
    expect(progress.questDone).toBe(1);
    expect(progress.questTotal).toBe(qs.length);
    expect(progress.gameTotal).toBe(gs.length);
    expect(progress.complete).toBe(false);
  });
});

describe("choice rotation", () => {
  it("rotates option order while keeping all options", () => {
    const items = ["a", "b", "c", "d"];
    expect(rotateOptions(items, 0)).toEqual(items);
    expect(rotateOptions(items, 1)).toEqual(["b", "c", "d", "a"]);
    expect(rotateOptions(items, 99).sort()).toEqual(items.slice().sort());
  });
});

describe("save migration", () => {
  it("fills in missing fields without throwing", () => {
    const migrated = migrateSave({ completedQuests: { "x-1": { completedAt: 1, choiceIds: [] } } }, 0);
    expect(migrated.completedQuests["x-1"]).toBeDefined();
    expect(migrated.completedMinigames).toEqual([]);
    expect(migrated.journal).toEqual([]);
    expect(migrated.settings.theme).toBe("system");
  });

  it("handles corrupt storage values", () => {
    const migrated = migrateSave({ completedMinigames: "nope", journal: 42 }, 1);
    expect(migrated.completedMinigames).toEqual([]);
    expect(migrated.journal).toEqual([]);
  });
});
