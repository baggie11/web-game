"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import type { MiniGameProps } from "./types";

type Step = {
  id: string;
  label: string;
  note: string;
};

const STEPS: Step[] = [
  {
    id: "phone",
    label: "Put phone across the room",
    note: "Out of reach while you settle in.",
  },
  {
    id: "lights",
    label: "Turn down the lights",
    note: "A small cue that the day is slowing down.",
  },
  {
    id: "ready",
    label: "Get ready for bed",
    note: "The practical bit, done before you're sleepy.",
  },
  {
    id: "task",
    label: "Write tomorrow's one task",
    note: "One line on paper instead of replaying it in your head.",
  },
  {
    id: "breath",
    label: "Do a slow breath",
    note: "One slow breath is plenty.",
  },
  {
    id: "out",
    label: "Lights out",
    note: "The last little step of the routine.",
  },
];

function shuffleSteps(): Step[] {
  const result = [...STEPS];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const temporary = result[i];
    result[i] = result[j];
    result[j] = temporary;
  }
  return result;
}

export default function WindDownSequencer(props: MiniGameProps) {
  const [pool, setPool] = useState<Step[]>(shuffleSteps);
  const [order, setOrder] = useState<Step[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const [done, setDone] = useState(false);
  const [notice, setNotice] = useState(
    "Tap a step to add it to your order. You can move it again as many times as you like.",
  );
  const finishedRef = useRef(false);
  const onCompleteRef = useRef(props.onComplete);
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const pendingFocusRef = useRef<string | null>(null);

  useEffect(() => {
    onCompleteRef.current = props.onComplete;
  }, [props.onComplete]);

  useEffect(() => {
    const id = pendingFocusRef.current;
    if (!id) return;
    pendingFocusRef.current = null;
    buttonRefs.current[id]?.focus();
  }, [pool, order]);

  const finish = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setDone(true);
    onCompleteRef.current();
  }, []);

  const addStep = (step: Step) => {
    if (order.length >= STEPS.length) return;
    setPool((steps) => steps.filter((item) => item.id !== step.id));
    setOrder((steps) => [...steps, step]);
    setSelectedId(step.id);
    pendingFocusRef.current = step.id;
    setNotice(`${step.label} added at position ${order.length + 1}.`);
  };

  const removeStep = (id: string) => {
    const step = order.find((item) => item.id === id);
    if (!step) return;
    setOrder((steps) => steps.filter((item) => item.id !== id));
    setPool((steps) => [...steps, step]);
    setSelectedId(null);
    pendingFocusRef.current = id;
    setNotice(`${step.label} is back in the loose steps.`);
  };

  const moveStep = (id: string, direction: -1 | 1) => {
    const from = order.findIndex((step) => step.id === id);
    const to = from + direction;
    if (from < 0 || to < 0 || to >= order.length) return;
    setOrder((steps) => {
      const next = [...steps];
      const temporary = next[from];
      next[from] = next[to];
      next[to] = temporary;
      return next;
    });
    setSelectedId(id);
    pendingFocusRef.current = id;
    setNotice(`${order[from].label} moved to position ${to + 1}.`);
  };

  const handleStepKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    id: string,
    inOrder: boolean,
  ) => {
    if (inOrder && (event.key === "ArrowUp" || event.key === "ArrowDown")) {
      event.preventDefault();
      moveStep(id, event.key === "ArrowUp" ? -1 : 1);
    } else if (!inOrder && event.key === "ArrowRight") {
      const step = pool.find((item) => item.id === id);
      if (step) {
        event.preventDefault();
        addStep(step);
      }
    } else if (inOrder && event.key === "ArrowLeft") {
      event.preventDefault();
      removeStep(id);
    }
  };

  const selectedIndex = order.findIndex((step) => step.id === selectedId);
  const allPlaced = order.length === STEPS.length;

  const checkOrder = () => {
    if (!allPlaced) return;
    setChecked(true);
    setNotice(
      "There's no single perfect order. Small, repeatable steps are the point — keep moving things around if you like.",
    );
    finish();
  };

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-6">
      <section className="card p-5 sm:p-7" aria-labelledby="wind-down-title">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="wind-down-title" className="font-display text-2xl text-ink sm:text-3xl">
            Wind-Down Sequencer
          </h2>
          <span className="pill text-brand">Tap, don&apos;t drag</span>
        </div>
        <p className="mt-2 text-muted">
          Put the steps in an order that suits your evening. There isn&apos;t one right answer.
        </p>

        <div className="progress-track mt-5" aria-hidden="true">
          <div
            className="progress-fill"
            style={{ width: `${(order.length / STEPS.length) * 100}%` }}
          />
        </div>
        <p className="sr-only">{order.length} of {STEPS.length} steps placed</p>

        <p id="wind-down-hint" className="mt-5 text-sm font-bold text-brand">
          Tap a loose step to place it. Arrow keys work too: ← removes a placed step, → adds a loose
          one, and ↑ / ↓ move a placed step.
        </p>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="rounded-3xl border-2 border-line bg-surface-2 p-4">
            <h3 className="font-display text-lg text-ink">Loose steps</h3>
            <ul className="mt-3 grid gap-2" aria-describedby="wind-down-hint">
              {pool.length === 0 ? (
                <li className="rounded-2xl border-2 border-line bg-surface p-3 text-muted">
                  All the steps are in your order.
                </li>
              ) : (
                pool.map((step) => (
                  <li key={step.id}>
                    <button
                      type="button"
                      ref={(node) => {
                        buttonRefs.current[step.id] = node;
                      }}
                      className="chunky-btn w-full justify-start text-left"
                      aria-label={`Loose step: ${step.label}`}
                      onClick={() => addStep(step)}
                      onKeyDown={(event) => handleStepKeyDown(event, step.id, false)}
                    >
                      <span aria-hidden="true">✦</span>
                      <span>{step.label}</span>
                    </button>
                  </li>
                ))
              )}
            </ul>
          </div>

          <div className="rounded-3xl border-2 border-line bg-surface-2 p-4">
            <h3 className="font-display text-lg text-ink">Your order</h3>
            <ol className="mt-3 grid gap-2" aria-describedby="wind-down-hint">
              {order.length === 0 ? (
                <li className="rounded-2xl border-2 border-line bg-surface p-3 text-muted">
                  Nothing here yet. Tap a step from the other side.
                </li>
              ) : (
                order.map((step, index) => (
                  <li key={step.id}>
                    <button
                      type="button"
                      ref={(node) => {
                        buttonRefs.current[step.id] = node;
                      }}
                      className={`chunky-btn w-full justify-start text-left ${
                        selectedId === step.id ? "border-brand bg-brand-soft" : "border-line bg-surface"
                      }`}
                      aria-label={`Position ${index + 1}: ${step.label}`}
                      aria-pressed={selectedId === step.id}
                      onClick={() => {
                        setSelectedId(step.id);
                        setNotice(`Selected: ${step.label}. Use Move up or Move down, or the arrow keys.`);
                      }}
                      onKeyDown={(event) => handleStepKeyDown(event, step.id, true)}
                    >
                      <span className="pill">{index + 1}</span>
                      <span>{step.label}</span>
                    </button>
                  </li>
                ))
              )}
            </ol>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            type="button"
            className="chunky-btn"
            disabled={selectedId === null || selectedIndex <= 0}
            onClick={() => selectedId && moveStep(selectedId, -1)}
          >
            Move up
          </button>
          <button
            type="button"
            className="chunky-btn"
            disabled={selectedId === null || selectedIndex < 0 || selectedIndex >= order.length - 1}
            onClick={() => selectedId && moveStep(selectedId, 1)}
          >
            Move down
          </button>
          <button
            type="button"
            className="chunky-btn"
            disabled={selectedId === null}
            onClick={() => selectedId && removeStep(selectedId)}
          >
            Back to loose steps
          </button>
        </div>

        <p aria-live="polite" className="mt-4 rounded-2xl border-2 border-line bg-surface p-4 text-ink">
          {notice}
        </p>

        {checked ? (
          <div aria-live="polite" className="mt-4 rounded-3xl border-2 border-brand bg-brand-soft p-5">
            <h3 className="font-display text-lg text-ink">A few notes on your order</h3>
            <p className="mt-2 text-ink">
              There&apos;s no single perfect order. Small, repeatable steps are what matter — swap
              things around until it fits your evening.
            </p>
            <ul className="mt-3 grid gap-2 text-sm text-muted">
              {order.map((step) => (
                <li key={step.id}>
                  <span className="font-bold text-brand">{step.label}</span> — {step.note}
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t-2 border-line pt-5">
          <button type="button" className="chunky-btn" onClick={checkOrder} disabled={!allPlaced}>
            {checked ? "Check again" : "Check my order"}
          </button>
          <button type="button" className="chunky-btn primary ml-auto" onClick={finish} disabled={done}>
            Finish
          </button>
        </div>

        {done ? (
          <p aria-live="polite" className="mt-3 text-sm font-bold text-brand">
            Nice work. A routine is yours to tweak, not a test to pass.
          </p>
        ) : null}
      </section>
    </div>
  );
}
