export * from "./types";
export * from "./districts";
export * from "./collectibles";
export * from "./lighthouse";
export * from "./minigames";
export * from "./toolkit";
export * from "./regions";
export * from "./quests";

import { districts } from "./districts";
import { quests } from "./quests";
import { minigames } from "./minigames";

export const allQuestIds = quests.map((q) => q.id);
export const questById = (id: string) => quests.find((q) => q.id === id);
export const questsForDistrict = (slug: string) => quests.filter((q) => q.district === slug);
export const minigamesForDistrict = (slug: string) =>
  minigames.filter((m) => m.district === slug);
export const districtsWithProgress = districts.length;
