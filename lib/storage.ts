import type { StateStorage } from "zustand/middleware";

/**
 * Storage that never throws. If localStorage is blocked or full, the game
 * still runs in memory for the current session.
 */
function memoryStore(): StateStorage {
  const map = new Map<string, string>();
  return {
    getItem: (name) => map.get(name) ?? null,
    setItem: (name, value) => {
      map.set(name, value);
    },
    removeItem: (name) => {
      map.delete(name);
    },
  };
}

let fallback: StateStorage | null = null;

export const safeStorage: StateStorage = {
  getItem: (name) => {
    if (typeof window === "undefined") return null;
    try {
      return window.localStorage.getItem(name);
    } catch {
      fallback ??= memoryStore();
      return fallback.getItem(name);
    }
  },
  setItem: (name, value) => {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(name, value);
    } catch {
      fallback ??= memoryStore();
      fallback.setItem(name, value);
    }
  },
  removeItem: (name) => {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.removeItem(name);
    } catch {
      fallback ??= memoryStore();
      fallback.removeItem(name);
    }
  },
};

export const STORAGE_KEY = "little-steps:save";

export function exportSave(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

export function eraseSave(): boolean {
  if (typeof window === "undefined") return false;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
    return true;
  } catch {
    return false;
  }
}
