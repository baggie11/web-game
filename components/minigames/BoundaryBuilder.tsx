"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { MiniGameProps } from "./types";

type BoundaryOption = {
  id: string;
  text: string;
  note: string;
};

type Scenario = {
  id: string;
  text: string;
  fence: BoundaryOption[];
  gate: BoundaryOption[];
};

const CLOSING_NOTE = "You don't owe a long explanation — one calm sentence is enough.";

const SCENARIOS: Scenario[] = [
  {
    id: "homework",
    text: "A friend asks to copy your homework",
    fence: [
      {
        id: "fence-clear",
        text: "No — I'm not sharing my homework.",
        note: "“I'm not sharing my homework” is short and steady. It says no without having a go at anyone.",
      },
      {
        id: "fence-soft",
        text: "I guess so, if you really need it.",
        note: "This hands the decision to the pressure rather than to you, so it isn't much of a fence.",
      },
      {
        id: "fence-vague",
        text: "I don't know, maybe later, we'll see.",
        note: "A vague answer can keep the question hanging. A simple no is easier for everyone to understand.",
      },
    ],
    gate: [
      {
        id: "gate-clear",
        text: "I can talk through one question with you.",
        note: "Offering to talk through a question opens the gate without handing over your work.",
      },
      {
        id: "gate-soft",
        text: "You can copy one bit, quietly.",
        note: "This lets the fence fall down, so it doesn't work as a gate.",
      },
      {
        id: "gate-wall",
        text: "Ask someone else.",
        note: "It's fine to say no, but this shuts the door completely. A small offer keeps it kind.",
      },
    ],
  },
  {
    id: "commitment",
    text: "A family member wants you to skip a commitment",
    fence: [
      {
        id: "fence-clear",
        text: "I'm going to club practice as planned.",
        note: "“As planned” makes your answer clear without turning it into a big confrontation.",
      },
      {
        id: "fence-soft",
        text: "Alright, I'll skip it this once.",
        note: "This says yes to the other person and no to something you'd committed to. A fence can protect both.",
      },
      {
        id: "fence-vague",
        text: "Maybe, let me think about it.",
        note: "Leaving it open can invite more asking. A short, calm answer is clearer.",
      },
    ],
    gate: [
      {
        id: "gate-clear",
        text: "I can hang out with you afterwards.",
        note: "Offering time later shows you're making room for them, not just saying no.",
      },
      {
        id: "gate-soft",
        text: "You could come and watch at practice.",
        note: "That's a generous thought, but it changes your plan rather than keeping it.",
      },
      {
        id: "gate-wall",
        text: "Please stop asking.",
        note: "It's fair to want space, though this sounds more like a wall than a gate.",
      },
    ],
  },
  {
    id: "photo",
    text: "The group chat is pushing you to share someone else's photo",
    fence: [
      {
        id: "fence-clear",
        text: "I'm not sharing that photo.",
        note: "“I'm not sharing that photo” draws a clear line and respects the person in it.",
      },
      {
        id: "fence-soft",
        text: "Fine, I'll send it if everyone wants.",
        note: "Going along with the chat hands the decision away. You can hold your own line here.",
      },
      {
        id: "fence-vague",
        text: "I dunno, maybe someone else will.",
        note: "Passing it on leaves you in the middle. A plain no is simpler.",
      },
    ],
    gate: [
      {
        id: "gate-clear",
        text: "I can change the subject or check on the person in it.",
        note: "This offers a way forward without putting the photo out there.",
      },
      {
        id: "gate-soft",
        text: "I'll send it but don't tell anyone.",
        note: "That keeps the photo moving, so it doesn't work as a gate.",
      },
      {
        id: "gate-wall",
        text: "Leave me alone.",
        note: "A firm no is fine; adding a door to leave by makes it easier to stay connected.",
      },
    ],
  },
];

export default function BoundaryBuilder(props: MiniGameProps) {
  const [index, setIndex] = useState(0);
  const [fenceId, setFenceId] = useState<string | null>(null);
  const [gateId, setGateId] = useState<string | null>(null);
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

  useEffect(() => {
    if (index === SCENARIOS.length - 1 && fenceId && gateId) finish();
  }, [index, fenceId, gateId, finish]);

  const scenario = SCENARIOS[index];
  const isLast = index === SCENARIOS.length - 1;
  const fence = scenario.fence.find((option) => option.id === fenceId);
  const gate = scenario.gate.find((option) => option.id === gateId);
  const bothChosen = Boolean(fence && gate);

  const goNext = () => {
    if (done || !bothChosen) return;
    if (isLast) {
      finish();
      return;
    }
    setIndex((value) => value + 1);
    setFenceId(null);
    setGateId(null);
  };

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-6">
      <section className="card p-5 sm:p-7" aria-labelledby="boundary-builder-title">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="boundary-builder-title" className="font-display text-2xl text-ink sm:text-3xl">
            Boundary Builder
          </h2>
          <span className="pill text-brand">Fence with a gate</span>
        </div>
        <p className="mt-2 text-muted">
          A fence says what you will and won&apos;t do. A gate leaves room for the relationship. Pick
          one of each — you can change your mind any time.
        </p>

        <div className="progress-track mt-5" aria-hidden="true">
          <div
            className="progress-fill"
            style={{ width: `${((index + 1) / SCENARIOS.length) * 100}%` }}
          />
        </div>
        <p className="sr-only">
          Scenario {index + 1} of {SCENARIOS.length}
        </p>

        <div className="mt-6 rounded-3xl border-2 border-line bg-surface-2 p-5">
          <p className="text-sm font-bold text-brand">Scenario {index + 1}</p>
          <h3 className="mt-2 font-display text-xl text-ink">{scenario.text}</h3>
        </div>

        <fieldset className="mt-6" disabled={done}>
          <legend className="font-display text-lg text-ink">The fence — your boundary</legend>
          <div className="mt-3 grid gap-2">
            {scenario.fence.map((option) => (
              <button
                key={option.id}
                type="button"
                className={`chunky-btn w-full justify-start text-left ${
                  fenceId === option.id ? "border-brand bg-brand-soft" : "border-line bg-surface"
                }`}
                aria-pressed={fenceId === option.id}
                onClick={() => setFenceId(option.id)}
              >
                <span>{option.text}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="mt-5" disabled={done}>
          <legend className="font-display text-lg text-ink">The gate — what you can offer</legend>
          <div className="mt-3 grid gap-2">
            {scenario.gate.map((option) => (
              <button
                key={option.id}
                type="button"
                className={`chunky-btn w-full justify-start text-left ${
                  gateId === option.id ? "border-brand bg-brand-soft" : "border-line bg-surface"
                }`}
                aria-pressed={gateId === option.id}
                onClick={() => setGateId(option.id)}
              >
                <span>{option.text}</span>
              </button>
            ))}
          </div>
        </fieldset>

        {bothChosen && fence && gate ? (
          <div
            aria-live="polite"
            className="pop mt-5 rounded-3xl border-2 border-brand bg-brand-soft p-5"
          >
            <h3 className="font-display text-lg text-ink">How that pair lands</h3>
            <p className="mt-2 text-ink">{fence.note}</p>
            <p className="mt-2 text-ink">{gate.note}</p>
            <p className="mt-3 text-sm font-bold text-brand">{CLOSING_NOTE}</p>
          </div>
        ) : (
          <p aria-live="polite" className="mt-5 rounded-2xl border-2 border-line bg-surface p-4 text-muted">
            Pick a fence and a gate to see how the pair works together.
          </p>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t-2 border-line pt-5">
          <button type="button" className="chunky-btn" onClick={goNext} disabled={!bothChosen || done}>
            {isLast ? "Finish up" : "Next scenario"}
          </button>
          <button
            type="button"
            className="chunky-btn primary ml-auto"
            onClick={finish}
            disabled={done}
          >
            Finish
          </button>
        </div>

        {done ? (
          <p aria-live="polite" className="mt-3 text-sm font-bold text-brand">
            That&apos;s three fences built. Short and kind is a good place to start.
          </p>
        ) : null}
      </section>
    </div>
  );
}
