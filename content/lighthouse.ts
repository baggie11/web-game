import type { DistrictSlug } from "./types";

/**
 * The lighthouse is the reward spine of the island. Supportive choices repair
 * one piece at a time. These thresholds count learning choices, not traits,
 * moods or a mental-health score.
 */
export type LighthouseStageId = "scaffolding" | "lamp" | "lens" | "beam" | "finale";

export interface LighthouseStage {
  id: LighthouseStageId;
  /** Short name shown in the reward toast and the stage list. */
  name: string;
  /** The part of the lighthouse this stage repairs. */
  part: string;
  /** Number of supportive choices needed to reach the stage. */
  threshold: number;
  /** What changes in the world when the stage is reached. */
  reveal: string;
  /** Friendly, non-clinical note about peer support. */
  message: string;
  color: string;
}

export const lighthouseStages: LighthouseStage[] = [
  {
    id: "scaffolding",
    name: "Scaffolding up",
    part: "Base and scaffolding",
    threshold: 1,
    reveal: "The old lighthouse gets a steady base.",
    message: "Every supportive choice gives someone a little more room to stand.",
    color: "#ff8a00",
  },
  {
    id: "lamp",
    name: "Lamp lit",
    part: "Lamp",
    threshold: 6,
    reveal: "A small flame appears at the top.",
    message: "One kind, clear reply can be enough to keep a conversation going.",
    color: "#ffd60a",
  },
  {
    id: "lens",
    name: "Lens polished",
    part: "Lens",
    threshold: 14,
    reveal: "The light grows sharper and steadier.",
    message: "Listening well helps people feel seen before they ask for more help.",
    color: "#00e5b0",
  },
  {
    id: "beam",
    name: "Beam sweeping",
    part: "Beam",
    threshold: 22,
    reveal: "Night Harbor, Helpers' Hall and Reflection Tower appear on the map.",
    message: "Light for others: the far districts are no longer in the dark.",
    color: "#4cc9f0",
  },
  {
    id: "finale",
    name: "Full-night finale",
    part: "Full night",
    threshold: 32,
    reveal: "The whole island glows through the night.",
    message: "Small supportive moves add up. You can keep taking them with you.",
    color: "#c77dff",
  },
];

export const stageIndexById = (id: LighthouseStageId): number =>
  lighthouseStages.findIndex((stage) => stage.id === id);

export const stageById = (id: LighthouseStageId): LighthouseStage =>
  lighthouseStages.find((stage) => stage.id === id) ?? lighthouseStages[0];

/** Districts hidden until the beam stage. Everything else is open from the start. */
export const beamRevealedDistricts: DistrictSlug[] = [
  "night-harbor",
  "helpers-hall",
  "reflection-tower",
];

export const stageForSupportiveCount = (count: number): LighthouseStage | null => {
  let current: LighthouseStage | null = null;
  for (const stage of lighthouseStages) {
    if (count >= stage.threshold) current = stage;
    else break;
  }
  return current;
};
