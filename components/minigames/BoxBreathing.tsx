"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import type { MiniGameProps } from "./types";

type Phase = {
  id: string;
  label: string;
  hint: string;
  scale: number;
  duration: number;
};

const PHASES: Phase[] = [
  {
    id: "breathe-in",
    label: "Breathe in",
    hint: "Let the shape grow. Slow and easy.",
    scale: 1.3,
    duration: 4000,
  },
  {
    id: "hold-in",
    label: "Hold",
    hint: "Pause at the top. Nothing to do.",
    scale: 1.3,
    duration: 4000,
  },
  {
    id: "breathe-out",
    label: "Breathe out",
    hint: "Let the shape shrink. Take your time.",
    scale: 0.78,
    duration: 4000,
  },
  {
    id: "hold-out",
    label: "Hold",
    hint: "A tiny pause. You're doing fine.",
    scale: 0.78,
    duration: 4000,
  },
];

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export default function BoxBreathing(props: MiniGameProps) {
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [cycles, setCycles] = useState(0);
  const [textMode, setTextMode] = useState<boolean>(prefersReducedMotion);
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

  // One gentle pass through the four phases is enough to finish automatically.
  useEffect(() => {
    if (textMode || done) return;
    const phase = PHASES[phaseIndex];
    const timer = window.setTimeout(() => {
      if (phaseIndex === PHASES.length - 1) {
        setCycles((value) => value + 1);
        finish();
      } else {
        setPhaseIndex((value) => value + 1);
      }
    }, phase.duration);
    return () => window.clearTimeout(timer);
  }, [phaseIndex, textMode, done, finish]);

  const phase = PHASES[phaseIndex];
  const shapeStyle: CSSProperties = {
    transform: `scale(${textMode ? 1 : phase.scale})`,
    transitionProperty: "transform",
    transitionDuration: textMode ? "0ms" : `${phase.duration}ms`,
    transitionTimingFunction: "ease-in-out",
  };

  const toggleTextMode = () => {
    const next = !textMode;
    setTextMode(next);
    if (!next) setPhaseIndex(0);
  };

  const stepBack = () => setPhaseIndex((value) => (value + PHASES.length - 1) % PHASES.length);
  const stepNext = () => setPhaseIndex((value) => (value + 1) % PHASES.length);

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-6">
      <section className="card p-5 sm:p-7" aria-labelledby="box-breathing-title">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="box-breathing-title" className="font-display text-2xl text-ink sm:text-3xl">
            Box Breathing
          </h2>
          <span className="pill text-brand">Your pace</span>
        </div>
        <p className="mt-2 text-sm text-muted">
          Optional — you can just watch or stop any time.
        </p>

        <div className="progress-track mt-5" aria-hidden="true">
          <div
            className="progress-fill"
            style={{ width: `${((phaseIndex + 1) / PHASES.length) * 100}%` }}
          />
        </div>
        <p className="sr-only">
          Step {phaseIndex + 1} of {PHASES.length}. Round {cycles + 1}.
        </p>

        <div className="my-7 flex min-h-56 items-center justify-center rounded-3xl border-2 border-line bg-surface-2 p-6">
          <div
            aria-hidden="true"
            style={shapeStyle}
            className="flex h-36 w-36 items-center justify-center rounded-[38px] border-4 border-brand bg-surface shadow-lg sm:h-44 sm:w-44"
          >
            <span className="font-display text-4xl text-brand">✦</span>
          </div>
        </div>

        <div aria-live="polite" className="text-center">
          <h3 className="font-display text-xl text-ink">{phase.label}</h3>
          <p className="mt-1 text-muted">{phase.hint}</p>
        </div>

        {textMode ? (
          <div className="mt-6">
            <p className="mb-2 text-sm font-bold text-brand">Reduce motion / text instructions</p>
            <ol className="grid gap-2 sm:grid-cols-2">
              {PHASES.map((step, index) => (
                <li
                  key={step.id}
                  className={`rounded-2xl border-2 p-3 ${
                    index === phaseIndex ? "border-brand bg-brand-soft" : "border-line bg-surface"
                  }`}
                >
                  <p className="font-display text-ink">
                    {index + 1}. {step.label}
                  </p>
                  <p className="text-sm text-muted">{step.hint}</p>
                </li>
              ))}
            </ol>
            <div className="mt-4 flex flex-wrap gap-3">
              <button type="button" className="chunky-btn" onClick={stepBack}>
                Previous step
              </button>
              <button type="button" className="chunky-btn" onClick={stepNext}>
                Next step
              </button>
            </div>
          </div>
        ) : null}

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t-2 border-line pt-5">
          <button type="button" className="chunky-btn" aria-pressed={textMode} onClick={toggleTextMode}>
            {textMode ? "Use the shape" : "Skip animation / text steps"}
          </button>
          {!textMode ? <span className="pill">Reduce motion / text instructions</span> : null}
          <button type="button" className="chunky-btn primary ml-auto" onClick={finish} disabled={done}>
            Finish
          </button>
        </div>

        {done ? (
          <p aria-live="polite" className="mt-3 text-sm font-bold text-brand">
            Lovely work. You can stop here whenever you like.
          </p>
        ) : null}
      </section>
    </div>
  );
}
