import type { Quest } from "../types";
import { gardenGroveQuests } from "./garden-grove";
import { campusHillQuests } from "./campus-hill";
import { chatCornerQuests } from "./chat-corner";
import { nightHarborQuests } from "./night-harbor";
import { mindGymQuests } from "./mind-gym";
import { familyLaneQuests } from "./family-lane";
import { helpersHallQuests } from "./helpers-hall";
import { reflectionTowerQuests } from "./reflection-tower";

/** Add new quest files to this array â€” no component changes needed. */
export const quests: Quest[] = [
  ...gardenGroveQuests,
  ...campusHillQuests,
  ...chatCornerQuests,
  ...nightHarborQuests,
  ...mindGymQuests,
  ...familyLaneQuests,
  ...helpersHallQuests,
  ...reflectionTowerQuests,
];

export {
  gardenGroveQuests,
  campusHillQuests,
  chatCornerQuests,
  nightHarborQuests,
  mindGymQuests,
  familyLaneQuests,
  helpersHallQuests,
  reflectionTowerQuests,
};
