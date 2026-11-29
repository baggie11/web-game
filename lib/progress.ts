import {
  badges,
  districts,
  lighthouseStages,
  lighthouseStages as stages,
  minigames,
  notes,
  companions,
  quests,
  stageForSupportiveCount,
  stageIndexById,
  toolkitTips,
  type LighthouseStage,
  type LighthouseStageId,
} from "@/content";
import type { QuestRecord } from "@/content/types";

/** Everything unlock-related is derived. There is no player "score" anywhere. */
export interface ProgressSnapshot {
  completedQuests: Record<string, QuestRecord>;
  completedMinigames: string[];
}

export interface Milestone {
  id: string;
  title: string;
  description: string;
  done: boolean;
  /** Progress display like "2 / 3" — counts quests and games, never traits. */
  count?: string;
}

export interface LighthouseStatus {
  /** Supportive choices tried in completed stories. Not a mood or health score. */
  repairs: number;
  stage: LighthouseStage | null;
  /** -1 before the first supportive choice. */
  stageIndex: number;
  nextStage: LighthouseStage | null;
  remaining: number;
  percentToNext: number;
  beamLit: boolean;
}

export const emptySnapshot: ProgressSnapshot = {
  completedQuests: {},
  completedMinigames: [],
};

export function completedQuestCount(s: ProgressSnapshot): number {
  return Object.keys(s.completedQuests).length;
}

/**
 * A "repair" is a supportive option the player chose in a finished story.
 * Replays are recorded once per quest, and ids are namespaced by quest.
 */
export function supportiveChoiceCount(s: ProgressSnapshot): number {
  const repairs = new Set<string>();
  for (const [questId, record] of Object.entries(s.completedQuests)) {
    const quest = quests.find((q) => q.id === questId);
    if (!quest) continue;
    const options = quest.beats.flatMap((beat) => beat.options);
    for (const choiceId of record.choiceIds ?? []) {
      const option = options.find((o) => o.id === choiceId);
      if (option?.feedback.kind === "supportive") repairs.add(`${questId}:${choiceId}`);
    }
  }
  return repairs.size;
}

export function lighthouseStatus(s: ProgressSnapshot): LighthouseStatus {
  const repairs = supportiveChoiceCount(s);
  const stage = stageForSupportiveCount(repairs);
  const stageIndex = stage ? stages.indexOf(stage) : -1;
  const nextStage = stages[stageIndex + 1] ?? null;
  const from = stage ? stage.threshold : 0;
  const to = nextStage?.threshold ?? stages[stages.length - 1].threshold;
  const percentToNext = nextStage
    ? Math.max(0, Math.min(100, Math.round(((repairs - from) / (to - from)) * 100)))
    : 100;
  return {
    repairs,
    stage,
    stageIndex,
    nextStage,
    remaining: nextStage ? Math.max(0, nextStage.threshold - repairs) : 0,
    percentToNext,
    beamLit: stageIndex >= stageIndexById("beam"),
  };
}

/** Hidden districts appear when the beam stage is reached. */
export function isDistrictRevealed(s: ProgressSnapshot, slug: string): boolean {
  const district = districts.find((d) => d.slug === slug);
  if (!district?.revealAtStage) return true;
  return lighthouseStatus(s).stageIndex >= stageIndexById(district.revealAtStage as LighthouseStageId);
}

export function earnedNoteIds(s: ProgressSnapshot): string[] {
  const ids = new Set<string>();
  for (const quest of quests) {
    if (s.completedQuests[quest.id] && quest.noteId) ids.add(quest.noteId);
  }
  return notes.filter((note) => ids.has(note.id)).map((note) => note.id);
}

export function earnedCompanionIds(s: ProgressSnapshot): string[] {
  const ids: string[] = [];
  for (const district of districts) {
    const districtQuests = quests.filter((q) => q.district === district.slug);
    if (districtQuests.length > 0 && districtQuests.every((q) => s.completedQuests[q.id])) {
      ids.push(district.companionId);
    }
  }
  // Bonus companions arrive for exploration milestones, never for personal traits.
  if (completedQuestCount(s) >= 5) ids.push("comp-bonus-pipkin");
  if (
    minigames.length > 0 &&
    minigames.every((m) => s.completedMinigames.includes(m.id))
  ) {
    ids.push("comp-bonus-lantern");
  }
  if (earnedNoteIds(s).length >= 10) ids.push("comp-bonus-moss");
  if (
    quests.every((q) => s.completedQuests[q.id]) &&
    minigames.every((m) => s.completedMinigames.includes(m.id))
  ) {
    ids.push("comp-bonus-island");
  }
  return companions.filter((c) => ids.includes(c.id)).map((c) => c.id);
}

export function unlockedTipIds(s: ProgressSnapshot): string[] {
  return toolkitTips
    .filter(
      (tip) =>
        tip.unlockedBy.length === 0 ||
        tip.unlockedBy.some((id) => Boolean(s.completedQuests[id]) || s.completedMinigames.includes(id)),
    )
    .map((tip) => tip.id);
}

export function districtProgress(s: ProgressSnapshot, slug: string) {
  const districtQuests = quests.filter((q) => q.district === slug);
  const districtGames = minigames.filter((m) => m.district === slug);
  const questDone = districtQuests.filter((q) => s.completedQuests[q.id]).length;
  const gameDone = districtGames.filter((m) => s.completedMinigames.includes(m.id)).length;
  const total = districtQuests.length + districtGames.length;
  const done = questDone + gameDone;
  return {
    questDone,
    questTotal: districtQuests.length,
    gameDone,
    gameTotal: districtGames.length,
    done,
    total,
    complete: total > 0 && done === total,
    percent: total > 0 ? Math.round((done / total) * 100) : 0,
  };
}

export function milestoneList(s: ProgressSnapshot): Milestone[] {
  const questCount = completedQuestCount(s);
  const noteCount = earnedNoteIds(s).length;
  const gameCount = s.completedMinigames.length;
  const light = lighthouseStatus(s);
  const allDone =
    quests.every((q) => s.completedQuests[q.id]) &&
    minigames.every((m) => s.completedMinigames.includes(m.id));

  const districtMilestones: Milestone[] = districts.map((d) => {
    const p = districtProgress(s, d.slug);
    return {
      id: `milestone-all-${d.slug}`,
      title: `All of ${d.name}`,
      description: `Complete every quest and mini-game in ${d.name}.`,
      done: p.complete,
      count: `${p.done} / ${p.total}`,
    };
  });

  return [
    {
      id: "milestone-first-quest",
      title: "First quest complete",
      description: "Finish any story quest.",
      done: questCount >= 1,
    },
    {
      id: "milestone-first-repair",
      title: "First repair made",
      description: "Try a supportive choice in a story to repair the lighthouse base.",
      done: light.repairs >= 1,
      count: `${Math.min(light.repairs, 1)} / 1`,
    },
    {
      id: "milestone-five-quests",
      title: "Trail walker",
      description: "Finish five quests around the island.",
      done: questCount >= 5,
      count: `${Math.min(questCount, 5)} / 5`,
    },
    {
      id: "milestone-ten-quests",
      title: "Island explorer",
      description: "Finish ten quests around the island.",
      done: questCount >= 10,
      count: `${Math.min(questCount, 10)} / 10`,
    },
    ...districtMilestones,
    {
      id: "milestone-signal-collector",
      title: "Signal collector",
      description: "Find ten different light notes.",
      done: noteCount >= 10,
      count: `${Math.min(noteCount, 10)} / 10`,
    },
    {
      id: "milestone-beam-stage",
      title: "Beam sweeping",
      description: "Light the beam so the far districts appear on the map.",
      done: light.beamLit,
      count: `${Math.min(light.repairs, stageBy("beam").threshold)} / ${stageBy("beam").threshold}`,
    },
    {
      id: "milestone-all-games",
      title: "Skill sampler",
      description: `Try all ${minigames.length} mini-games.`,
      done: gameCount === minigames.length,
      count: `${gameCount} / ${minigames.length}`,
    },
    {
      id: "milestone-full-map",
      title: "Full map explored",
      description: "Finish every quest and mini-game on the map.",
      done: allDone,
      count: `${questCount + gameCount} / ${quests.length + minigames.length}`,
    },
    {
      id: "milestone-finale-stage",
      title: "Full-night finale",
      description: "Complete the lighthouse's final stage through supportive choices.",
      done: light.stageIndex >= stageIndexById("finale"),
      count: `${Math.min(light.repairs, stageBy("finale").threshold)} / ${stageBy("finale").threshold}`,
    },
  ];
}

function stageBy(id: LighthouseStageId): LighthouseStage {
  return lighthouseStages.find((stage) => stage.id === id) ?? lighthouseStages[0];
}

export function earnedBadgeIds(s: ProgressSnapshot): string[] {
  const byMilestone: Record<string, string> = {
    "milestone-first-quest": "badge-first-quest",
    "milestone-first-repair": "badge-first-light",
    "milestone-five-quests": "badge-five-quests",
    "milestone-ten-quests": "badge-ten-quests",
    "milestone-signal-collector": "badge-collector",
    "milestone-beam-stage": "badge-beam",
    "milestone-finale-stage": "badge-finale",
    "milestone-full-map": "badge-full-map",
  };
  const districtBadge: Record<string, string> = {
    "garden-grove": "badge-grove",
    "campus-hill": "badge-campus",
    "chat-corner": "badge-chat",
    "night-harbor": "badge-harbor",
    "mind-gym": "badge-gym",
    "family-lane": "badge-family",
    "helpers-hall": "badge-helpers",
    "reflection-tower": "badge-tower",
  };
  const ids: string[] = [];
  for (const m of milestoneList(s)) {
    if (!m.done) continue;
    if (byMilestone[m.id]) ids.push(byMilestone[m.id]);
    for (const [slug, badgeId] of Object.entries(districtBadge)) {
      if (m.id === `milestone-all-${slug}`) ids.push(badgeId);
    }
  }
  return badges.filter((b) => ids.includes(b.id)).map((b) => b.id);
}

/** Option order is rotated per beat so the supportive answer is not always first. */
export function rotateOptions<T>(items: T[], seed: number): T[] {
  if (items.length <= 1) return items;
  const offset = Math.abs(Math.floor(seed)) % items.length;
  return [...items.slice(offset), ...items.slice(0, offset)];
}
