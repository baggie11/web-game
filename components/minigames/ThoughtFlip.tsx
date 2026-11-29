"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { MiniGameProps } from "./types";

type FlipCard = {
  id: string;
  harsh: string;
  balanced: string;
  why: string;
};

const CARDS: FlipCard[] = [
  {
    id: "test",
    harsh: "I messed up one answer, so the whole test is ruined.",
    balanced: "One answer went awkwardly. The rest of the test still counts.",
    why: "The first version turns one answer into the whole test. The flip keeps that one moment small and leaves room for everything else you did.",
  },
  {
    id: "presentation",
    harsh: "I forgot one line, so everyone must think I'm hopeless.",
    balanced: "I lost my place for a second and kept going. One wobble doesn't speak for the whole presentation.",
    why: "The first version guesses what other people are thinking. The flip sticks to what actually happened and lets the rest of it stay intact.",
  },
  {
    id: "message",
    harsh: "My friend didn't reply today, so nobody wants to hang out with me.",
    balanced: "One message went unanswered today. I can try another way to check in tomorrow.",
    why: "“Nobody” is a big jump from one quiet day. The flip swaps a huge conclusion for one small thing you could actually do.",
  },
  {
    id: "practice",
    harsh: "I got one bit wrong in practice, so I'll never get this.",
    balanced: "This bit was tricky today. I can come back to it another time.",
    why: "“Never” closes the door on every try after this one. The flip keeps today separate from all the days that come next.",
  },
];

export default function ThoughtFlip(props: MiniGameProps) {
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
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

  const card = CARDS[index];
  const isLast = index === CARDS.length - 1;

  const goNext = () => {
    if (isLast) {
      finish();
      return;
    }
    setIndex((value) => value + 1);
    setRevealed(false);
  };

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-6">
      <section className="card p-5 sm:p-7" aria-labelledby="thought-flip-title">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="thought-flip-title" className="font-display text-2xl text-ink sm:text-3xl">
            Thought Flip
          </h2>
          <span className="pill text-brand">No grades here</span>
        </div>
        <p className="mt-2 text-muted">
          A harsh thought is one angle, not the whole story. Let&apos;s try a second angle.
        </p>

        <div className="progress-track mt-5" aria-hidden="true">
          <div
            className="progress-fill"
            style={{ width: `${((index + 1) / CARDS.length) * 100}%` }}
          />
        </div>
        <p className="sr-only">
          Card {index + 1} of {CARDS.length}
        </p>

        <div className="mt-6 rounded-3xl border-2 border-line bg-surface-2 p-5 sm:p-6">
          <p className="text-sm font-bold text-brand">Harsh version</p>
          <h3 className="mt-2 font-display text-xl text-ink sm:text-2xl">“{card.harsh}”</h3>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="button"
            className="chunky-btn primary"
            aria-expanded={revealed}
            aria-controls="thought-flip-answer"
            onClick={() => setRevealed(true)}
            disabled={revealed}
          >
            Flip it
          </button>
          {!revealed ? (
            <p aria-live="polite" className="text-muted">
              Take a look first, then flip when you&apos;re ready.
            </p>
          ) : null}
        </div>

        {revealed ? (
          <div
            id="thought-flip-answer"
            aria-live="polite"
            className="mt-5 rounded-3xl border-2 border-brand bg-brand-soft p-5"
          >
            <p className="text-sm font-bold text-brand">Another angle</p>
            <h3 className="mt-2 font-display text-xl text-ink sm:text-2xl">{card.balanced}</h3>
            <p className="mt-3 text-ink">{card.why}</p>
            <p className="mt-2 text-sm text-muted">
              Both versions are just words. You get to choose which one to give airtime.
            </p>
          </div>
        ) : null}

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t-2 border-line pt-5">
          <button type="button" className="chunky-btn" onClick={goNext} disabled={!revealed}>
            {isLast ? "Done with this card" : "Next card"}
          </button>
          <button type="button" className="chunky-btn primary ml-auto" onClick={finish} disabled={done}>
            Finish
          </button>
        </div>

        {done ? (
          <p aria-live="polite" className="mt-3 text-sm font-bold text-brand">
            Nicely done. You can revisit these flips any time.
          </p>
        ) : null}
      </section>
    </div>
  );
}
