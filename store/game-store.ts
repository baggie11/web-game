"use client";

import { create } from "zustand";
import {
  createJSONStorage,
  persist,
  type PersistOptions,
} from "zustand/middleware";
import { defaultRegionId } from "@/content/regions";
import type { LighthouseStageId } from "@/content/lighthouse";
import type {
  JournalEntry,
  PlayerProfile,
  QuestRecord,
  Settings,
} from "@/content/types";
import { safeStorage, STORAGE_KEY, eraseSave } from "@/lib/storage";
import {
  earnedBadgeIds,
  earnedCompanionIds,
  lighthouseStatus,
  type ProgressSnapshot,
} from "@/lib/progress";

export interface RewardSet {
  newLighthouseStage: LighthouseStageId | null;
  newCompanions: string[];
  newBadges: string[];
}

export interface GameState extends ProgressSnapshot {
  profile: PlayerProfile | null;
  settings: Settings;
  journal: JournalEntry[];
  hydrated: boolean;
  setHydrated: (value: boolean) => void;
  setProfile: (profile: PlayerProfile) => void;
  setTutorialSeen: () => void;
  updateSettings: (patch: Partial<Settings>) => void;
  completeQuest: (questId: string, choiceIds: string[]) => RewardSet;
  completeMinigame: (id: string) => RewardSet;
  addJournalEntry: (entry: Omit<JournalEntry, "id" | "createdAt">) => string;
  updateJournalEntry: (id: string, patch: Partial<JournalEntry>) => void;
  deleteJournalEntry: (id: string) => void;
  eraseEverything: () => void;
}

const defaultSettings: Settings = {
  theme: "system",
  sound: false,
  dyslexiaFriendly: false,
  largeText: false,
  reduceMotion: false,
  regionId: defaultRegionId,
};

interface PersistedShape {
  profile: PlayerProfile | null;
  settings: Settings;
  completedQuests: Record<string, QuestRecord>;
  completedMinigames: string[];
  journal: JournalEntry[];
}

const initialPersisted: PersistedShape = {
  profile: null,
  settings: defaultSettings,
  completedQuests: {},
  completedMinigames: [],
  journal: [],
};

function snapshot(state: ProgressSnapshot): ProgressSnapshot {
  return {
    completedQuests: state.completedQuests,
    completedMinigames: state.completedMinigames,
  };
}

function collectRewards(before: ProgressSnapshot, after: ProgressSnapshot): RewardSet {
  const beforeLight = lighthouseStatus(before);
  const afterLight = lighthouseStatus(after);
  return {
    newLighthouseStage:
      afterLight.stageIndex > beforeLight.stageIndex ? (afterLight.stage?.id ?? null) : null,
    newCompanions: earnedCompanionIds(after).filter(
      (id) => !earnedCompanionIds(before).includes(id),
    ),
    newBadges: earnedBadgeIds(after).filter((id) => !earnedBadgeIds(before).includes(id)),
  };
}

/** Future schema changes go here. Each migration returns the next version. */
export function migrateSave(persisted: unknown, version: number): PersistedShape {
  let data = (persisted ?? {}) as Partial<PersistedShape>;
  // v1 is the first shipped version. Later versions can add cases here, e.g.:
  // if (version < 2) { data = { ...data, journal: [] }; }
  void version;
  return {
    profile: data.profile ?? null,
    settings: {
      ...defaultSettings,
      ...(data.settings ?? {}),
      regionId: data.settings?.regionId ?? defaultRegionId,
    },
    completedQuests:
      data.completedQuests && typeof data.completedQuests === "object"
        ? data.completedQuests
        : {},
    completedMinigames: Array.isArray(data.completedMinigames)
      ? data.completedMinigames
      : [],
    journal: Array.isArray(data.journal) ? data.journal : [],
  };
}

const persistOptions: PersistOptions<GameState, PersistedShape> = {
  name: STORAGE_KEY,
  version: 1,
  storage: createJSONStorage(() => safeStorage),
  skipHydration: true,
  partialize: (state) => ({
    profile: state.profile,
    settings: state.settings,
    completedQuests: state.completedQuests,
    completedMinigames: state.completedMinigames,
    journal: state.journal,
  }),
  migrate: (persisted, version) => migrateSave(persisted, version),
  merge: (persisted, current) => ({
    ...current,
    ...migrateSave(persisted, 1),
  }),
};

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      ...initialPersisted,
      hydrated: false,
      setHydrated: (value) => set({ hydrated: value }),
      setProfile: (profile) => set({ profile }),
      setTutorialSeen: () =>
        set((s) => ({
          profile: s.profile ? { ...s.profile, tutorialSeen: true } : null,
        })),
      updateSettings: (patch) =>
        set((s) => ({ settings: { ...s.settings, ...patch } })),
      completeQuest: (questId, choiceIds) => {
        const before = snapshot(get());
        if (before.completedQuests[questId]) return collectRewards(before, before);
        const after: ProgressSnapshot = {
          completedQuests: {
            ...before.completedQuests,
            [questId]: { completedAt: Date.now(), choiceIds },
          },
          completedMinigames: before.completedMinigames,
        };
        set({ completedQuests: after.completedQuests });
        return collectRewards(before, after);
      },
      completeMinigame: (id) => {
        const before = snapshot(get());
        if (before.completedMinigames.includes(id)) return collectRewards(before, before);
        const after: ProgressSnapshot = {
          completedQuests: before.completedQuests,
          completedMinigames: [...before.completedMinigames, id],
        };
        set({ completedMinigames: after.completedMinigames });
        return collectRewards(before, after);
      },
      addJournalEntry: (entry) => {
        const id = `j-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
        set((s) => ({
          journal: [{ ...entry, id, createdAt: Date.now() }, ...s.journal],
        }));
        return id;
      },
      updateJournalEntry: (id, patch) =>
        set((s) => ({
          journal: s.journal.map((e) => (e.id === id ? { ...e, ...patch } : e)),
        })),
      deleteJournalEntry: (id) =>
        set((s) => ({ journal: s.journal.filter((e) => e.id !== id) })),
      eraseEverything: () => {
        eraseSave();
        set({
          ...initialPersisted,
          settings: { ...defaultSettings },
          journal: [],
        });
      },
    }),
    persistOptions,
  ),
);

/**
 * Return the state object itself so the selector is referentially stable.
 * GameState already satisfies ProgressSnapshot.
 */
export const selectProgress = (s: GameState): ProgressSnapshot => s;
