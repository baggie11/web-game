"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { MiniGameProps } from "./types";

type Fish = {
  id: string;
  word: string;
  why: string;
};

type Scenario = {
  id: string;
  emoji: string;
  text: string;
  fish: Fish[];
};

const SCENARIOS: Scenario[] = [
  {
    id: "changed-plans",
    emoji: "📱",
    text: "A message says your friend's plans changed last minute.",
    fish: [
      {
        id: "disappointed",
        word: "disappointed",
        why: "You were looking forward to the plan, so this word can fit.",
      },
      {
        id: "relieved",
        word: "relieved",
        why: "Maybe the change takes pressure off, so this word can fit.",
      },
      {
        id: "frustrated",
        word: "frustrated",
        why: "Plans shifting can be annoying, so this word can fit.",
      },
      {
        id: "curious",
        word: "curious",
        why: "You might want to know what happened, so this word can fit.",
      },
    ],
  },
  {
    id: "tryouts",
    emoji: "🎽",
    text: "You practised all week. The tryouts start today.",
    fish: [
      {
        id: "nervous",
        word: "nervous",
        why: "Something important is starting, so butterflies make sense.",
      },
      {
        id: "excited",
        word: "excited",
        why: "You worked hard and this is your moment, so this word can fit.",
      },
      {
        id: "proud",
        word: "proud",
        why: "Showing up after all that practice can feel good.",
      },
      {
        id: "calm",
        word: "calm",
        why: "Maybe you feel ready and steady, so this word can fit.",
      },
    ],
  },
  {
    id: "hello",
    emoji: "👋",
    text: "Someone you don't know well says hi in the hall.",
    fish: [
      {
        id: "shy",
        word: "shy",
        why: "A new hello can feel like a lot, so this word can fit.",
      },
      {
        id: "curious-hello",
        word: "curious",
        why: "You might wonder who they are, so this word can fit.",
      },
      {
        id: "pleased",
        word: "pleased",
        why: "Being noticed can feel warm, so this word can fit.",
      },
      {
        id: "unsure",
        word: "unsure",
        why: "You might not know what to say back, so this word can fit.",
      },
    ],
  },
  {
    id: "puzzle",
    emoji: "🧩",
    text: "You finished a tricky puzzle on your own.",
    fish: [
      {
        id: "proud-puzzle",
        word: "proud",
        why: "You stuck with something hard, so this word can fit.",
      },
      {
        id: "relieved-puzzle",
        word: "relieved",
        why: "The tricky bit is over, so this word can fit.",
      },
      {
        id: "surprised",
        word: "surprised",
        why: "Maybe you did not expect to manage it, so this word can fit.",
      },
      {
        id: "content",
        word: "content",
        why: "A quiet sense of 'I did it' can sit here too.",
      },
    ],
  },
];

export default function FeelingFishing(props: MiniGameProps) {
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const finishedRef = useRef(false);
  const onCompleteRef = useRef(props.onComplete);

  useEffect(() => {
    onCompleteRef.current = props.onComplete;
  }, [props.onComplete]);

  const finish = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setDone(true);
    onCompleteRef.current();
  }, []);

  const scenario = SCENARIOS[scenarioIndex];
  const selectedFish = scenario.fish.find((fish) => fish.id === selectedId) ?? null;
  const isLast = scenarioIndex === SCENARIOS.length - 1;

  const goNext = () => {
    if (isLast) {
      finish();
      return;
    }
    setScenarioIndex((value) => value + 1);
    setSelectedId(null);
  };

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-6">
      <section className="card p-5 sm:p-7" aria-labelledby="fishing-title">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="fishing-title" className="font-display text-2xl text-ink sm:text-3xl">
            Feeling Fishing 🎣
          </h2>
          <span className="pill text-brand">Just exploring</span>
        </div>
        <p className="mt-2 text-sm text-muted">Reel in a word that might fit the moment.</p>

        <div className="progress-track mt-5" aria-hidden="true">
          <div
            className="progress-fill"
            style={{ width: `${((scenarioIndex + 1) / SCENARIOS.length) * 100}%` }}
          />
        </div>
        <p className="sr-only">
          Moment {scenarioIndex + 1} of {SCENARIOS.length}
        </p>

        <div className="mt-6 rounded-3xl border-2 border-line bg-surface-2 p-5">
          <div aria-hidden="true" className="text-5xl">
            {scenario.emoji}
          </div>
          <h3 className="mt-2 font-display text-xl text-ink sm:text-2xl">{scenario.text}</h3>
        </div>

        <p className="mt-5 text-sm font-bold text-brand">Which word fits?</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {scenario.fish.map((fish) => {
            const chosen = selectedId === fish.id;
            return (
              <button
                key={fish.id}
                type="button"
                aria-pressed={chosen}
                className={`chunky-btn w-full justify-start text-left ${
                  chosen ? "border-brand bg-brand-soft" : "border-line bg-surface"
                }`}
                onClick={() => setSelectedId(fish.id)}
              >
                <span aria-hidden="true">🐟</span>
                <span className="font-display">{fish.word}</span>
              </button>
            );
          })}
        </div>

        {selectedFish ? (
          <div aria-live="polite" className="mt-5 rounded-2xl border-2 border-brand bg-brand-soft p-4">
            <p className="text-ink">
              <span className="font-display text-brand">{selectedFish.word}</span> — {selectedFish.why}
            </p>
            <p className="mt-1 text-muted">Different words can fit too. You picked one to explore.</p>
          </div>
        ) : (
          <p aria-live="polite" className="mt-5 text-sm text-muted">
            Pick a fish when you are ready. Any word is fine to look at.
          </p>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t-2 border-line pt-5">
          <button type="button" className="chunky-btn" onClick={goNext} disabled={!selectedFish}>
            {isLast ? "Done" : "Next"}
          </button>
          <button type="button" className="chunky-btn primary ml-auto" onClick={finish} disabled={done}>
            Finish
          </button>
        </div>

        {done ? (
          <p aria-live="polite" className="mt-3 text-sm font-bold text-brand">
            Nice exploring. Lots of words can fit one moment.
          </p>
        ) : null}
      </section>
    </div>
  );
}
