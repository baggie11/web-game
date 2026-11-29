"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { MiniGameProps } from "./types";

type ChatMessage = {
  id: string;
  sender: string;
  time: string;
  text: string;
  signal: boolean;
  why: string;
};

const MESSAGES: ChatMessage[] = [
  {
    id: "football",
    sender: "Sam",
    time: "7:04",
    text: "Anyone up for football after school? I've got the ball ⚽",
    signal: false,
    why: "This reads like everyday chat about a plan. If something ever feels off with a friend, a quick check-in is still a kind option.",
  },
  {
    id: "around",
    sender: "Priya",
    time: "7:06",
    text: "i'm not gonna be around much longer",
    signal: true,
    why: "Talking about not being around is a reason to check in and tell a trusted adult. We can't know what someone means from one message, so we stay curious and get help rather than guess.",
  },
  {
    id: "queue",
    sender: "Dev",
    time: "7:09",
    text: "The queue in the cafeteria was ridiculously long today 😅",
    signal: false,
    why: "This one sounds like a grumble about lunch, so it may not need anything more than a reply. Tapping it is fine too — noticing is a skill you're practising.",
  },
  {
    id: "sleep",
    sender: "Maya",
    time: "7:11",
    text: "can't sleep and nothing helps, idk what to do",
    signal: true,
    why: "Feeling stuck and not knowing what to do is worth a check-in. Ask how they're doing and tell a trusted adult — you don't have to work it out by yourself.",
  },
  {
    id: "book",
    sender: "Noah",
    time: "7:14",
    text: "Just finished chapter 4 — that twist was wild 📚",
    signal: false,
    why: "This is a normal message about a book. It didn't need a second look, and that's okay — not every message is a signal.",
  },
  {
    id: "here",
    sender: "Kai",
    time: "7:16",
    text: "don't tell anyone but I don't want to be here",
    signal: true,
    why: "Words like this matter even when the message asks you to keep it secret. Check in, and tell a trusted adult or school counsellor straight away. That's care, not a label for anyone.",
  },
];

const SAFETY_ADVICE =
  "If someone mentions not wanting to be here or being unsafe, don't keep it secret. Tell a trusted adult or school counsellor straight away. If there's immediate danger, contact emergency services.";

export default function SpotTheSignal(props: MiniGameProps) {
  const [selected, setSelected] = useState<string[]>([]);
  const [revealed, setRevealed] = useState(false);
  const [done, setDone] = useState(false);
  const [notice, setNotice] = useState("Tap any message that might mean someone needs support.");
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

  const toggle = (id: string) => {
    setSelected((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  };

  const reveal = () => {
    if (revealed) return;
    setRevealed(true);
    setNotice("Here's one way to think about each message. There's no score and no right or wrong answers.");
    finish();
  };

  const secondLook = MESSAGES.filter((message) => message.signal);
  const everyday = MESSAGES.filter((message) => !message.signal);

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-6">
      <section className="card p-5 sm:p-7" aria-labelledby="spot-signal-title">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="spot-signal-title" className="font-display text-2xl text-ink sm:text-3xl">
            Spot the Signal
          </h2>
          <span className="pill text-brand">Notice, then learn</span>
        </div>
        <p className="mt-2 text-muted">
          Read this made-up group chat. Tap any message that might mean someone could use support.
        </p>

        <div className="progress-track mt-5" aria-hidden="true">
          <div className="progress-fill" style={{ width: revealed ? "100%" : "50%" }} />
        </div>
        <p className="sr-only">
          {revealed ? "Step 2 of 2: learn why messages matter" : "Step 1 of 2: notice messages"}
        </p>

        <div className="mt-6 rounded-3xl border-2 border-line bg-surface-2 p-4 sm:p-5">
          <h3 className="font-display text-lg text-ink">Group chat · mock conversation</h3>
          <ul className="mt-3 grid gap-3">
            {MESSAGES.map((message) => {
              const chosen = selected.includes(message.id);
              return (
                <li key={message.id} className="rounded-2xl border-2 border-line bg-surface p-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-display text-ink">{message.sender}</p>
                    <p className="text-sm text-muted">{message.time}</p>
                  </div>
                  <button
                    type="button"
                    className={`chunky-btn mt-2 w-full justify-start text-left ${
                      chosen ? "border-brand bg-brand-soft" : "border-line bg-surface"
                    }`}
                    aria-pressed={chosen}
                    disabled={revealed}
                    onClick={() => toggle(message.id)}
                  >
                    <span aria-hidden="true">💬</span>
                    <span>{message.text}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <p aria-live="polite" className="mt-4 rounded-2xl border-2 border-line bg-surface p-4 text-ink">
          {notice}
        </p>

        {!revealed ? (
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button type="button" className="chunky-btn primary" onClick={reveal}>
              Reveal what to notice
            </button>
            <span className="text-sm text-muted">You can change your taps any time.</span>
          </div>
        ) : null}

        {revealed ? (
          <div className="mt-5 grid gap-4">
            <div aria-live="polite" className="rounded-3xl border-2 border-brand bg-brand-soft p-5">
              <h3 className="font-display text-lg text-ink">Worth a second look</h3>
              <ul className="mt-3 grid gap-3">
                {secondLook.map((message) => (
                  <li key={message.id} className="rounded-2xl border-2 border-line bg-surface p-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="pill text-brand">
                        {selected.includes(message.id) ? "You tapped this" : "Take another look"}
                      </span>
                      <p className="font-display text-ink">“{message.text}”</p>
                    </div>
                    <p className="mt-2 text-ink">{message.why}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border-2 border-line bg-surface-2 p-5">
              <h3 className="font-display text-lg text-ink">The other messages</h3>
              <ul className="mt-3 grid gap-3">
                {everyday.map((message) => (
                  <li key={message.id} className="rounded-2xl border-2 border-line bg-surface p-4">
                    <p className="font-display text-ink">“{message.text}”</p>
                    <p className="mt-2 text-muted">{message.why}</p>
                    {selected.includes(message.id) ? (
                      <p className="mt-2 text-sm text-brand">
                        You tapped this one too — that&apos;s a fair pause. A check-in is never a bad move.
                      </p>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>

            <aside role="note" className="card border-brand bg-surface p-5">
              <h3 className="font-display text-lg text-brand">If it sounds serious</h3>
              <p className="mt-2 font-bold text-ink">{SAFETY_ADVICE}</p>
              <p className="mt-3 text-sm text-muted">
                A signal is a reason to check in with care, not a diagnosis or a guess about what
                someone feels.
              </p>
            </aside>
          </div>
        ) : null}

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t-2 border-line pt-5">
          {!revealed ? (
            <button type="button" className="chunky-btn" onClick={reveal}>
              Skip to the explanations
            </button>
          ) : null}
          <button type="button" className="chunky-btn primary ml-auto" onClick={finish} disabled={done}>
            Finish
          </button>
        </div>

        {done ? (
          <p aria-live="polite" className="mt-3 text-sm font-bold text-brand">
            Nicely noticed. You can bring this curiosity into real conversations.
          </p>
        ) : null}
      </section>
    </div>
  );
}
