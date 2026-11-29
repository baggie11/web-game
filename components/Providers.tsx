"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useGameStore, type RewardSet } from "@/store/game-store";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import { badgeById, companionById } from "@/content/collectibles";
import { stageById } from "@/content/lighthouse";
import { playTone } from "@/lib/sound";

interface UIContextValue {
  showRewards: (rewards: RewardSet) => void;
  chime: (kind: "pop" | "sparkle" | "click") => void;
}

const UIContext = createContext<UIContextValue>({
  showRewards: () => {},
  chime: () => {},
});

export const useUI = () => useContext(UIContext);

export default function Providers({ children }: { children: React.ReactNode }) {
  const [toast, setToast] = useState<RewardSet | null>(null);
  const settings = useGameStore((s) => s.settings);
  const hydrated = useGameStore((s) => s.hydrated);
  const setHydrated = useGameStore((s) => s.setHydrated);

  useEffect(() => {
    let active = true;
    void useGameStore.persist.rehydrate().finally(() => {
      if (active) setHydrated(true);
    });
    return () => {
      active = false;
    };
  }, [setHydrated]);

  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js").catch(() => {
      // Offline support is a bonus; the app works without it.
    });
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = () => {
      const dark = settings.theme === "dark" || (settings.theme === "system" && media.matches);
      root.dataset.theme = dark ? "dark" : "light";
    };
    apply();
    media.addEventListener("change", apply);
    root.classList.toggle("font-dyslexia", settings.dyslexiaFriendly);
    root.classList.toggle("large-text", settings.largeText);
    const prefersReduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    root.dataset.reduceMotion = String(settings.reduceMotion || prefersReduce);
    return () => media.removeEventListener("change", apply);
  }, [settings.theme, settings.dyslexiaFriendly, settings.largeText, settings.reduceMotion]);

  const chime = useCallback(
    (kind: "pop" | "sparkle" | "click") => playTone(kind, settings.sound),
    [settings.sound],
  );

  const showRewards = useCallback(
    (rewards: RewardSet) => {
      if (
        (rewards.newLighthouseStage ? 1 : 0) +
          rewards.newCompanions.length +
          rewards.newBadges.length >
        0
      ) {
        setToast(rewards);
        chime("sparkle");
      }
    },
    [chime],
  );

  const uiValue = useMemo(() => ({ showRewards, chime }), [showRewards, chime]);

  const rewardLines = toast
    ? [
        ...(toast.newLighthouseStage
          ? [`🗼 ${stageById(toast.newLighthouseStage).name} repaired`]
          : []),
        ...toast.newCompanions.map((id) => `🐾 ${companionById(id)?.name ?? "New companion"}`),
        ...toast.newBadges.map((id) => `⭐ ${badgeById(id)?.name ?? "New badge"}`),
      ]
    : [];

  return (
    <UIContext.Provider value={uiValue}>
      <SiteHeader />
      <main id="main" className="mx-auto w-full max-w-6xl px-4 pb-16 pt-6 sm:px-6">
        {children}
      </main>
      <SiteFooter />
      <AnimatePresence>
        {rewardLines.length > 0 && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-4 left-1/2 z-50 w-[min(92vw,26rem)] -translate-x-1/2 rounded-3xl border-2 border-brand bg-surface p-4 text-center shadow-xl"
          >
            <p className="font-display text-lg font-bold">The lighthouse is brighter!</p>
            <ul className="mt-1 flex flex-wrap justify-center gap-2">
              {rewardLines.map((line) => (
                <li key={line} className="pill">
                  {line}
                </li>
              ))}
            </ul>
            <div className="mt-3 flex justify-center gap-2">
              <Link href="/lighthouse" className="chunky-btn primary" onClick={() => setToast(null)}>
                See lighthouse
              </Link>
              <button className="chunky-btn ghost" onClick={() => setToast(null)}>
                Nice
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </UIContext.Provider>
  );
}
