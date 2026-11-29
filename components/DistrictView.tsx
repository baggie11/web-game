"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { District } from "@/content/types";
import { minigamesForDistrict, questsForDistrict } from "@/content";
import { selectProgress, useGameStore } from "@/store/game-store";
import { districtProgress, isDistrictRevealed } from "@/lib/progress";
import CharacterPortrait from "./CharacterPortrait";
import Icon from "./Icons";
import { useUI } from "./Providers";

export default function DistrictView({ district }: { district: District }) {
  const progress = useGameStore(selectProgress);
  const { chime } = useUI();
  const p = districtProgress(progress, district.slug);
  const quests = questsForDistrict(district.slug);
  const games = minigamesForDistrict(district.slug);
  const revealed = isDistrictRevealed(progress, district.slug);

  if (!revealed) {
    return (
      <div className="space-y-5">
        <nav aria-label="Breadcrumb" className="text-sm font-bold text-muted">
          <Link href="/map" className="underline">← Wellbeing Town</Link>
        </nav>
        <section className="card p-6 text-center sm:p-10">
          <p className="pill mx-auto mb-3">Still in the dark</p>
          <h1 className="font-display text-3xl font-bold sm:text-5xl">{district.name}</h1>
          <p className="mx-auto mt-3 max-w-xl text-lg text-muted">
            This district appears on the map when the lighthouse beam is lit. Keep choosing
            supportive replies in the lit districts to bring it into view.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <Link href="/lighthouse" className="chunky-btn primary">See lighthouse progress</Link>
            <Link href="/map" className="chunky-btn">Back to the map</Link>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <nav aria-label="Breadcrumb" className="text-sm font-bold text-muted">
        <Link href="/map" className="underline">← Wellbeing Town</Link>
      </nav>

      <motion.header
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="card relative overflow-hidden p-5 sm:p-8"
        style={{ borderColor: district.color }}
      >
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-25" style={{ background: district.color }} />
        <div className="relative flex flex-wrap items-center gap-4">
          <span className="grid h-16 w-16 place-items-center rounded-2xl border-2 border-line" style={{ background: district.accent, color: "#20243a" }}>
            <Icon name={district.icon} size={40} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="pill mb-2">{district.theme}</p>
            <h1 className="font-display text-3xl font-bold sm:text-5xl">{district.name}</h1>
            <p className="mt-1 text-lg font-semibold text-muted">{district.tagline}</p>
            <p className="mt-2 max-w-2xl leading-relaxed">{district.description}</p>
          </div>
        </div>
        <div className="mt-5 max-w-xl">
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${p.percent}%` }} />
          </div>
          <p className="mt-1 text-sm font-bold text-muted">
            {p.done} of {p.total} activities in this district · {p.percent}%
          </p>
        </div>
      </motion.header>

      <section aria-labelledby="stories-heading">
        <h2 id="stories-heading" className="font-display text-2xl font-bold">Stories</h2>
        <p className="text-sm text-muted">Each one takes a few minutes. Replay to find other branches.</p>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {quests.map((q) => {
            const done = Boolean(progress.completedQuests[q.id]);
            return (
              <li key={q.id}>
                <Link
                  href={`/quest/${q.id}`}
                  onClick={() => chime("click")}
                  className="card flex h-full flex-col gap-3 p-4 transition hover:-translate-y-1"
                >
                  <div className="flex items-start gap-3">
                    <CharacterPortrait portrait={q.character.portrait} size={64} />
                    <div>
                      <h3 className="font-display text-lg font-bold leading-tight">{q.title}</h3>
                      <p className="text-xs font-bold text-muted">
                        {q.character.name}, {q.character.age}{q.character.pronouns ? ` · ${q.character.pronouns}` : ""}
                      </p>
                    </div>
                  </div>
                  <p className="flex-1 text-sm leading-relaxed text-muted">{q.summary}</p>
                  <div className="flex items-center justify-between gap-2">
                    <span className="pill">{q.estimatedMinutes} min</span>
                    <span className={`pill ${done ? "text-[var(--good)]" : ""}`}>
                      {done ? "✓ Visited" : "New story"}
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="games-heading">
        <h2 id="games-heading" className="font-display text-2xl font-bold">Skill games</h2>
        <p className="text-sm text-muted">Short, optional, and replayable. No scores.</p>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2">
          {games.map((g) => {
            const done = progress.completedMinigames.includes(g.id);
            return (
              <li key={g.id}>
                <Link href={`/minigame/${g.slug}`} className="card flex h-full items-center gap-3 p-4 transition hover:-translate-y-1">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl text-2xl" style={{ background: district.accent }}>🎲</span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-lg font-bold">{g.title}</span>
                    <span className="block text-sm text-muted">{g.description}</span>
                    <span className="mt-1 block text-xs font-bold text-muted">{g.duration} · {done ? "✓ Tried" : "New game"}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="card flex flex-wrap items-center justify-between gap-3 p-5">
        <div>
          <h2 className="font-display text-xl font-bold">For educators</h2>
          <p className="text-sm text-muted">Learning goals and discussion questions for every story here.</p>
        </div>
        <Link href={`/educators#${district.slug}`} className="chunky-btn">See educator notes</Link>
      </section>
    </div>
  );
}
