"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import type { MiniGameDefinition } from "@/content/types";
import { districtBySlug } from "@/content/districts";
import { badgeById, companionById } from "@/content/collectibles";
import { useGameStore, type RewardSet } from "@/store/game-store";
import { gameRegistry } from "@/components/minigames/registry";
import type { MiniGameProps } from "@/components/minigames/types";
import { useUI } from "./Providers";

export default function MinigameView({ game }: { game: MiniGameDefinition }) {
  const [done, setDone] = useState(false);
  const [round, setRound] = useState(0);
  const [detail, setDetail] = useState("");
  const [rewards, setRewards] = useState<RewardSet | null>(null);
  const completeMinigame = useGameStore((s) => s.completeMinigame);
  const alreadyDone = useGameStore((s) => s.completedMinigames.includes(game.id));
  const { showRewards, chime } = useUI();
  const district = districtBySlug(game.district);
  const Game = gameRegistry[game.slug];

  const onComplete: MiniGameProps["onComplete"] = (summary) => {
    if (done) return;
    const result = completeMinigame(game.id);
    setRewards(result);
    showRewards(result);
    setDetail(summary ?? "");
    setDone(true);
    chime("pop");
  };

  return (
    <div className="mx-auto max-w-4xl space-y-4">
      <nav aria-label="Breadcrumb" className="flex flex-wrap gap-3 text-sm font-bold text-muted">
        <Link href="/map" className="underline">Map</Link>
        <span aria-hidden="true">/</span>
        <Link href={`/district/${district.slug}`} className="underline">{district.name}</Link>
      </nav>

      <header className="card flex flex-wrap items-center justify-between gap-3 p-5">
        <div>
          <p className="pill mb-1">{game.duration} · no score</p>
          <h1 className="font-display text-3xl font-bold">{game.title}</h1>
          <p className="mt-1 max-w-2xl text-muted">{game.description}</p>
        </div>
        <Link href={`/educators#game-${game.id}`} className="chunky-btn">For educators</Link>
      </header>

      {done ? (
        <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="card p-6 text-center sm:p-9">
          <p className="pill mx-auto mb-3">{alreadyDone ? "Practised again" : "Skill tried"}</p>
          <h2 className="font-display text-3xl font-bold">Well done for giving it a go.</h2>
          <p className="mx-auto mt-2 max-w-xl text-muted">
            {game.learningGoal} {detail && <span>{detail}</span>}
          </p>
          {rewards && (
            <ul className="mx-auto mt-5 flex max-w-xl flex-wrap justify-center gap-2">
              {rewards.newLighthouseStage && (
                <li className="pill">🗼 Lighthouse stage reached</li>
              )}
              {rewards.newCompanions.map((id) => <li key={id} className="pill">🐾 {companionById(id)?.name ?? "New companion"}</li>)}
              {rewards.newBadges.map((id) => <li key={id} className="pill">⭐ {badgeById(id)?.name ?? "New badge"}</li>)}
            </ul>
          )}
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <Link href={`/district/${district.slug}`} className="chunky-btn primary">Back to {district.name}</Link>
            <button
              className="chunky-btn"
              onClick={() => {
                setDone(false);
                setRound((r) => r + 1);
              }}
            >
              Play again
            </button>
          </div>
        </motion.section>
      ) : Game ? (
        <Game key={round} onComplete={onComplete} onExit={() => window.history.back()} />
      ) : (
        <p className="card p-6">This game is still being built. Check back soon.</p>
      )}

      <section className="card p-5 text-sm">
        <h2 className="font-display text-lg font-bold">Why this game is here</h2>
        <p className="mt-1 text-muted">{game.learningGoal}</p>
        <p className="mt-1 text-muted">It&apos;s optional and replayable. There is no score, and stopping is always fine.</p>
      </section>
    </div>
  );
}
