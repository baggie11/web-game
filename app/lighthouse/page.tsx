"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { districts, lighthouseStages } from "@/content";
import { selectProgress, useGameStore } from "@/store/game-store";
import { lighthouseStatus } from "@/lib/progress";
import LighthouseArt from "@/components/LighthouseArt";
import Icon from "@/components/Icons";

export default function LighthousePage() {
  const progress = useGameStore(selectProgress);
  const light = lighthouseStatus(progress);
  const hiddenDistricts = districts.filter((d) => d.revealAtStage);
  const next = light.nextStage;

  return (
    <div className="space-y-5">
      <nav aria-label="Breadcrumb" className="text-sm font-bold text-muted">
        <Link href="/map" className="underline">← Wellbeing Town</Link>
      </nav>

      <header className="card p-5 sm:p-7">
        <p className="pill mb-2">Light for others</p>
        <h1 className="font-display text-3xl font-bold sm:text-5xl">Lighthouse restoration</h1>
        <p className="mt-2 max-w-2xl text-lg text-muted">
          Each supportive choice in a story repairs one piece of the island&apos;s lighthouse.
          Repair the base, light the lamp, polish the lens, then send the beam across the map.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link href="/map" className="chunky-btn primary">Back to the map</Link>
          <Link href="/collection" className="chunky-btn">Collection book</Link>
        </div>
      </header>

      <section className="grid gap-4 lg:grid-cols-[280px_1fr]">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="overflow-hidden border-4 border-[var(--line)] bg-[var(--surface)] shadow-[8px_8px_0_var(--line)]"
        >
          <LighthouseArt stageIndex={light.stageIndex} className="w-full" />
          <p className="border-t-4 border-[var(--line)] bg-[var(--surface-2)] p-3 text-center font-display text-lg font-bold">
            {light.stage ? light.stage.name : "The old lighthouse"}
          </p>
        </motion.div>

        <div className="card p-5 sm:p-7">
          <p className="pill">Current stage</p>
          <h2 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
            {light.stage ? light.stage.part : "Waiting for the first repair"}
          </h2>
          <p className="mt-2 max-w-xl text-muted">
            {light.stage
              ? light.stage.message
              : "Choose a supportive reply in any story to put up the scaffolding."}
          </p>

          <div className="mt-5 max-w-xl">
            <div className="flex items-center justify-between text-sm font-bold">
              <span>{light.repairs} supportive choices tried</span>
              <span>{next ? `${light.remaining} to ${next.name}` : "All stages reached"}</span>
            </div>
            <div
              className="progress-track mt-2"
              role="progressbar"
              aria-label="Progress to the next lighthouse stage"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={light.percentToNext}
            >
              <div className="progress-fill" style={{ width: `${light.percentToNext}%` }} />
            </div>
          </div>

          <ol className="mt-6 grid gap-2 sm:grid-cols-2">
            {lighthouseStages.map((stage, index) => {
              const done = light.stageIndex >= index;
              const current = light.stageIndex === index;
              return (
                <li
                  key={stage.id}
                  aria-current={current ? "step" : undefined}
                  className={`flex items-start gap-3 border-[3px] border-[var(--line)] p-3 ${
                    current ? "bg-[var(--brand-soft)] shadow-[4px_4px_0_var(--line)]" : "bg-[var(--surface-2)]"
                  }`}
                >
                  <span
                    aria-hidden
                    className={`grid h-8 w-8 shrink-0 place-items-center border-2 border-[var(--line)] font-display font-bold ${
                      done ? "bg-[var(--accent-pop)] text-[#121212]" : "bg-[var(--surface)]"
                    }`}
                  >
                    {done ? <Icon name="check" size={20} /> : index + 1}
                  </span>
                  <span>
                    <span className="block font-display font-bold">{stage.name}</span>
                    <span className="block text-xs text-muted">
                      {stage.part} · {stage.threshold} repairs
                    </span>
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="card p-5 sm:p-7">
        <h2 className="font-display text-2xl font-bold">What the beam reveals</h2>
        <p className="mt-1 text-muted">
          {light.beamLit
            ? "The beam is sweeping across the island. These districts are open on the map."
            : "These districts stay in the dark until the beam stage. Keep exploring the lit districts to reach it."}
        </p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-3">
          {hiddenDistricts.map((d) => (
            <li key={d.slug} className={`flex items-center gap-3 border-[3px] border-[var(--line)] p-3 ${light.beamLit ? "bg-[var(--accent-pop)] text-[#121212]" : "bg-[var(--surface-2)]"}`}>
              <Icon name={light.beamLit ? "sun" : "lock"} size={24} />
              <span className="font-bold">{d.name}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="card flex flex-wrap items-center justify-between gap-3 p-5">
        <div>
          <h2 className="font-display text-xl font-bold">Ready for another story?</h2>
          <p className="text-sm text-muted">Replays can find different branches and different supportive moves.</p>
        </div>
        <Link href="/map" className="chunky-btn primary">Explore the map</Link>
      </section>
    </div>
  );
}
