"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { MiniGameProps } from "./types";

type SenseStep = {
  emoji: string;
  title: string;
  target: number;
  hint: string;
};

const STEPS: SenseStep[] = [
  {
    emoji: "👀",
    title: "5 things you can see",
    target: 5,
    hint: "Look around. Point or tap for each one.",
  },
  {
    emoji: "✋",
    title: "4 things you can feel",
    target: 4,
    hint: "Notice touch. Sleeve, chair, floor.",
  },
  {
    emoji: "👂",
    title: "3 things you can hear",
    target: 3,
    hint: "Near sounds. Far sounds. Anything else?",
  },
  {
    emoji: "👃",
    title: "2 things you can smell",
    target: 2,
    hint: "Close by or a memory. Either works.",
  },
  {
    emoji: "😊",
    title: "1 taste or kind word",
    target: 1,
    hint: "A flavour, a sip, or a word for you.",
  },
];

export default function Grounding521(props: MiniGameProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [counts, setCounts] = useState<number[]>(() => STEPS.map(() => 0));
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

  const step = STEPS[stepIndex];
  const count = counts[stepIndex] ?? 0;
  const allFound = count >= step.target;

  const addOne = () => {
    setCounts((current) => {
      const next = [...current];
      next[stepIndex] = Math.min(step.target, (next[stepIndex] ?? 0) + 1);
      return next;
    });
  };

  const goBack = () => setStepIndex((value) => Math.max(0, value - 1));
  const goNext = () => {
    if (stepIndex === STEPS.length - 1) {
      finish();
      return;
    }
    setStepIndex((value) => value + 1);
  };

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-6">
      <section className="card p-5 sm:p-7" aria-labelledby="grounding-title">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="grounding-title" className="font-display text-2xl text-ink sm:text-3xl">
            Grounding 5-4-3-2-1
          </h2>
          <span className="pill text-brand">No pressure</span>
        </div>
        <p className="mt-2 text-sm text-muted">Notice what is around you. Point, tap, or just look.</p>

        <div className="progress-track mt-5" aria-hidden="true">
          <div
            className="progress-fill"
            style={{ width: `${((stepIndex + 1) / STEPS.length) * 100}%` }}
          />
        </div>
        <p className="sr-only">
          Step {stepIndex + 1} of {STEPS.length}
        </p>

        <div className="mt-6 rounded-3xl border-2 border-line bg-surface-2 p-6 text-center">
          <div aria-hidden="true" className="text-6xl">
            {step.emoji}
          </div>
          <h3 className="mt-3 font-display text-2xl text-ink">{step.title}</h3>
          <p className="mt-1 text-muted">{step.hint}</p>
        </div>

        <div className="mt-5 flex flex-wrap justify-center gap-3" aria-hidden="true">
          {Array.from({ length: step.target }).map((_, index) => (
            <span
              key={index}
              className={`h-6 w-6 rounded-full border-2 border-line ${
                index < count ? "bg-brand" : "bg-surface"
              }`}
            />
          ))}
        </div>

        <p aria-live="polite" className="mt-4 text-center text-sm font-bold text-brand">
          {allFound ? `All ${step.target} found. Nice noticing!` : `Found ${count} of ${step.target}. Tap for one more.`}
        </p>

        <button
          type="button"
          className="chunky-btn primary mt-5 w-full text-lg"
          onClick={addOne}
          disabled={allFound}
        >
          {allFound ? "All found ✓" : `${step.emoji} I found one`}
        </button>

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t-2 border-line pt-5">
          <button type="button" className="chunky-btn" onClick={goBack} disabled={stepIndex === 0}>
            Back
          </button>
          <button type="button" className="chunky-btn" onClick={goNext}>
            {stepIndex === STEPS.length - 1 ? "Done" : "Next"}
          </button>
          <button type="button" className="chunky-btn primary ml-auto" onClick={finish} disabled={done}>
            Finish
          </button>
        </div>

        {done ? (
          <p aria-live="polite" className="mt-3 text-sm font-bold text-brand">
            You made it through all five senses. Well done.
          </p>
        ) : null}
      </section>
    </div>
  );
}
