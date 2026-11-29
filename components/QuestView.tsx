"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import type { DialogueOption, Quest } from "@/content/types";
import { districtBySlug } from "@/content/districts";
import { badgeById, companionById } from "@/content/collectibles";
import { stageById } from "@/content/lighthouse";
import { rotateOptions } from "@/lib/progress";
import type { RewardSet } from "@/store/game-store";
import { useGameStore } from "@/store/game-store";
import CharacterPortrait from "./CharacterPortrait";
import { useUI } from "./Providers";
import Icon from "./Icons";

const feedbackLabel = (kind: DialogueOption["feedback"]["kind"]) =>
  kind === "supportive"
    ? "Supportive"
    : kind === "could-be-more-supportive"
      ? "Could be more supportive"
      : "A tricky one";

export default function QuestView({ quest }: { quest: Quest }) {
  const district = districtBySlug(quest.district);
  const [beatId, setBeatId] = useState("start");
  const [selected, setSelected] = useState<DialogueOption | null>(null);
  const [finished, setFinished] = useState(false);
  const [choiceIds, setChoiceIds] = useState<string[]>([]);
  const [seed, setSeed] = useState(() => Math.floor(Math.random() * 997));
  const [rewards, setRewards] = useState<RewardSet | null>(null);
  const continueRef = useRef<HTMLButtonElement>(null);
  const { chime, showRewards } = useUI();
  const completeQuest = useGameStore((s) => s.completeQuest);

  const beat = quest.beats.find((b) => b.id === beatId) ?? quest.beats[0];
  const options = useMemo(() => rotateOptions(beat.options, seed), [beat, seed]);

  useEffect(() => {
    if (selected) continueRef.current?.focus();
  }, [selected]);

  const choose = (option: DialogueOption) => {
    if (selected) return;
    setSelected(option);
    setChoiceIds((ids) => [...ids, option.id]);
    chime("click");
  };

  const advance = () => {
    if (!selected) return;
    if (selected.nextBeatId) {
      setBeatId(selected.nextBeatId);
      setSelected(null);
      setSeed((s) => s + 1);
      return;
    }
    const result = completeQuest(quest.id, choiceIds);
    setRewards(result);
    showRewards(result);
    setFinished(true);
    chime("pop");
  };

  const restart = () => {
    setBeatId("start");
    setSelected(null);
    setFinished(false);
    setChoiceIds([]);
    setRewards(null);
    setSeed((s) => s + 1);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-4">
      <nav aria-label="Breadcrumb" className="flex flex-wrap gap-3 text-sm font-bold text-muted">
        <Link href="/map" className="underline">Map</Link>
        <span aria-hidden="true">/</span>
        <Link href={`/district/${district.slug}`} className="underline">{district.name}</Link>
      </nav>

      <header className="card flex flex-wrap items-center gap-4 p-5">
        <CharacterPortrait portrait={quest.character.portrait} size={76} />
        <div className="min-w-0 flex-1">
          <p className="pill mb-1">{district.name} · {quest.estimatedMinutes} min</p>
          <h1 className="font-display text-2xl font-bold sm:text-4xl">{quest.title}</h1>
          <p className="mt-1 text-sm text-muted">
            {quest.character.name}, {quest.character.age}
            {quest.character.pronouns ? ` · ${quest.character.pronouns}` : ""} — {quest.character.arc}
          </p>
          <details className="mt-2 text-sm">
            <summary className="cursor-pointer font-bold text-brand">About {quest.character.name}</summary>
            <p className="mt-1 text-muted">{quest.character.background}</p>
          </details>
        </div>
        <Link href={`/educators/quest/${quest.id}`} className="chunky-btn">For educators</Link>
      </header>

      {!finished ? (
        <AnimatePresence mode="wait">
          <motion.section
            key={beat.id}
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -18 }}
            transition={{ duration: 0.22 }}
            className="card p-5 sm:p-7"
            aria-labelledby="beat-text"
          >
            <div className="flex items-start gap-3">
              <CharacterPortrait portrait={quest.character.portrait} expression={beat.expression} size={64} />
              <div>
                <p className="font-display text-lg font-bold">{beat.speaker}</p>
                <p id="beat-text" className="mt-1 text-lg leading-relaxed sm:text-xl">{beat.text}</p>
              </div>
            </div>

            <h2 className="mt-6 font-display text-lg font-bold">What do you say?</h2>
            <p className="text-xs text-muted">Options are shown in a different order each time.</p>
            <ul className="mt-3 space-y-2">
              {options.map((option) => {
                const isChosen = selected?.id === option.id;
                return (
                  <li key={option.id}>
                    <button
                      type="button"
                      onClick={() => choose(option)}
                      disabled={Boolean(selected)}
                      aria-pressed={isChosen}
                      className={`flex w-full min-h-14 items-center gap-3 rounded-2xl border-2 px-4 py-3 text-left font-semibold transition ${
                        isChosen
                          ? "border-brand bg-brand-soft"
                          : "border-line bg-surface hover:bg-surface-2"
                      }`}
                    >
                      <span aria-hidden className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-surface-2 font-display">
                        {String.fromCharCode(65 + options.indexOf(option))}
                      </span>
                      <span>{option.text}</span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div aria-live="polite" aria-atomic="true" className="min-h-6">
              {selected && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`mt-5 rounded-2xl border-2 p-4 ${
                    selected.feedback.kind === "supportive"
                      ? "border-[var(--good)]"
                      : selected.feedback.kind === "tricky"
                        ? "border-[var(--warn)]"
                        : "border-line"
                  }`}
                >
                  <p className="font-display text-lg font-bold">{feedbackLabel(selected.feedback.kind)}</p>
                  <p className="mt-1 leading-relaxed">{selected.feedback.explanation}</p>
                  {selected.feedback.kind === "supportive" && (
                    <p className="mt-2 font-bold text-[var(--good)]">
                      🗼 One piece of the lighthouse just clicked into place.
                    </p>
                  )}
                  <button ref={continueRef} className="chunky-btn primary mt-4" onClick={advance}>
                    {selected.nextBeatId ? "Continue" : "Finish this story"}
                    <Icon name="arrow" size={20} className="hidden sm:block" />
                  </button>
                </motion.div>
              )}
            </div>
          </motion.section>
        </AnimatePresence>
      ) : (
        <motion.section
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          className="card p-6 text-center sm:p-9"
        >
          <p className="pill mx-auto mb-3">Story complete</p>
          <h2 className="font-display text-3xl font-bold">Nice — you made it through.</h2>
          <p className="mx-auto mt-2 max-w-xl text-muted">
            {quest.learningGoal} You can replay any time and try a different path.
          </p>
          {rewards && (
            <ul className="mx-auto mt-5 flex max-w-xl flex-wrap justify-center gap-2">
              {rewards.newLighthouseStage && (
                <li className="pill">🗼 {stageById(rewards.newLighthouseStage).name} repaired</li>
              )}
              {rewards.newCompanions.map((id) => (
                <li key={id} className="pill">🐾 {companionById(id)?.name ?? "New companion"}</li>
              ))}
              {rewards.newBadges.map((id) => (
                <li key={id} className="pill">⭐ {badgeById(id)?.name ?? "New badge"}</li>
              ))}
            </ul>
          )}
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <Link href={`/district/${district.slug}`} className="chunky-btn primary">Back to {district.name}</Link>
            <button className="chunky-btn" onClick={restart}>Try another path</button>
            <Link href="/map" className="chunky-btn ghost">Map</Link>
          </div>
        </motion.section>
      )}

      <section className="card p-5 text-sm">
        <h2 className="font-display text-lg font-bold">What this story is about</h2>
        <p className="mt-1 text-muted">{quest.learningGoal}</p>
        <Link href={`/educators/quest/${quest.id}`} className="mt-2 inline-block font-bold text-brand underline">
          Educator notes and discussion questions
        </Link>
      </section>
    </div>
  );
}
