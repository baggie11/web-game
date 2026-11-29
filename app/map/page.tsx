"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useGameStore, selectProgress } from "@/store/game-store";
import TownMap from "@/components/TownMap";
import { districts } from "@/content/districts";
import { minigames, quests } from "@/content";
import {
  completedQuestCount,
  districtProgress,
  isDistrictRevealed,
  lighthouseStatus,
} from "@/lib/progress";
import Icon from "@/components/Icons";

export default function MapPage() {
  const progress = useGameStore(selectProgress);
  const profile = useGameStore((s) => s.profile);
  const setTutorialSeen = useGameStore((s) => s.setTutorialSeen);
  const showTutorial = Boolean(profile?.onboarded) && !profile?.tutorialSeen;
  const questDone = completedQuestCount(progress);
  const gamesDone = progress.completedMinigames.length;
  const light = lighthouseStatus(progress);
  const litDistricts = districts.filter((d) => isDistrictRevealed(progress, d.slug));
  const nextDistrict = litDistricts.find((d) => !districtProgress(progress, d.slug).complete) ?? litDistricts[0];

  return (
    <div className="space-y-5">
      <section className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="pill mb-2">Home base</p>
          <h1 className="font-display text-3xl font-bold sm:text-5xl">Wellbeing Town</h1>
          <p className="mt-2 max-w-2xl text-lg text-muted">
            Pick a lit district. Each one has a few stories and a skill game or two. Supportive
            choices repair the lighthouse, and the beam opens the darker parts of the map.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/lighthouse" className="chunky-btn">🗼 Lighthouse</Link>
          <Link href="/passport" className="chunky-btn">📘 Passport</Link>
        </div>
      </section>

      <section className="card flex flex-wrap items-center gap-4 p-4 sm:p-5">
        <div className="grid h-14 w-14 shrink-0 place-items-center border-[3px] border-[var(--line)] bg-[var(--brand-pop)] text-[#121212]">
          <Icon name="tower" size={34} />
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="font-display text-xl font-bold">
            {light.stage ? `${light.stage.name} · ${light.repairs} repairs` : "The lighthouse is still dark"}
          </h2>
          <p className="text-sm text-muted">
            {light.nextStage
              ? `${light.remaining} more supportive ${light.remaining === 1 ? "choice" : "choices"} until ${light.nextStage.name}.`
              : "Every stage is repaired. The whole island is lit."}
          </p>
          <div
            className="progress-track mt-2 max-w-lg"
            role="progressbar"
            aria-label="Progress to the next lighthouse stage"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={light.percentToNext}
          >
            <div className="progress-fill" style={{ width: `${light.percentToNext}%` }} />
          </div>
        </div>
        <Link href="/lighthouse" className="chunky-btn primary">See progress</Link>
      </section>

      <motion.section layout className="card p-3 sm:p-5">
        <TownMap progress={progress} />
        <p className="mt-3 text-center text-sm text-muted">
          {questDone} / {quests.length} stories and {gamesDone} / {minigames.length} skill games tried.
          {light.beamLit ? " The beam has reached every district." : " The far districts appear when the beam is lit."}
        </p>
      </motion.section>

      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3" aria-label="District shortcuts">
        {districts.map((d) => {
          const revealed = isDistrictRevealed(progress, d.slug);
          const p = districtProgress(progress, d.slug);
          if (!revealed) {
            return (
              <div key={d.slug} className="card block p-4 opacity-90">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-xl font-bold">??? </h2>
                  <Icon name="lock" size={24} />
                </div>
                <p className="mt-1 text-sm font-bold text-muted">Revealed by the beam</p>
                <p className="mt-2 text-xs text-muted">Keep making supportive choices in the lit districts.</p>
              </div>
            );
          }
          return (
            <Link key={d.slug} href={`/district/${d.slug}`} className="card block p-4 transition hover:-translate-y-1">
              <h2 className="font-display text-xl font-bold">{d.name}</h2>
              <p className="mt-1 text-sm text-muted">{d.tagline}</p>
              <div className="progress-track mt-3">
                <div className="progress-fill" style={{ width: `${p.percent}%` }} />
              </div>
              <p className="mt-1 text-xs font-bold text-muted">{p.done} of {p.total} activities</p>
            </Link>
          );
        })}
      </section>

      {nextDistrict && (
        <section className="card flex flex-wrap items-center justify-between gap-3 p-5">
          <div>
            <h2 className="font-display text-xl font-bold">Next stop</h2>
            <p className="text-sm text-muted">Keep exploring the lit districts.</p>
          </div>
          <Link href={`/district/${nextDistrict.slug}`} className="chunky-btn">Go to {nextDistrict.name}</Link>
        </section>
      )}

      <AnimatePresence>
        {showTutorial && (
          <motion.div
            className="fixed inset-0 z-[70] grid place-items-center bg-black/70 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="tutorial-title"
              initial={{ scale: 0.96, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              className="card w-full max-w-lg p-6"
            >
              <h2 id="tutorial-title" className="font-display text-2xl font-bold">Your 30-second tour</h2>
              <ol className="mt-4 space-y-3 leading-relaxed">
                <li>🗺️ <strong>Tap a lit district</strong> on the map to find stories and games.</li>
                <li>💬 <strong>In a story,</strong> pick what to say. You&apos;ll see why each choice lands the way it does. There are no wrong-answer penalties.</li>
                <li>🗼 <strong>Supportive choices</strong> repair the lighthouse. The beam lights up the darker districts.</li>
              </ol>
              <button className="chunky-btn primary mt-5 w-full" onClick={setTutorialSeen}>
                Got it — start exploring
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
