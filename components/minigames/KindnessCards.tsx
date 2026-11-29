"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { gameFeedbackLabel } from "./types";
import type { MiniGameProps } from "./types";

type ReplyKind = "supportive" | "could-be-more-supportive" | "tricky";

type Reply = {
  id: string;
  text: string;
  kind: ReplyKind;
  angle: "supportive" | "dismissive" | "minimising" | "well-meaning";
  explanation: string;
};

type Card = {
  id: string;
  message: string;
  safety?: boolean;
  replies: Reply[];
};

const SAFETY_NOTE =
  "If a message hints that someone isn't safe, tell a trusted adult or school counsellor straight away. If there's immediate danger, contact emergency services.";

const CARDS: Card[] = [
  {
    id: "group-chat",
    message: "i got mocked in the group chat today",
    replies: [
      {
        id: "supportive",
        text: "That was unkind. I'm glad you told me — want to tell a trusted adult with me?",
        kind: "supportive",
        angle: "supportive",
        explanation:
          "It names what happened and offers to go together, which is concrete without promising to fix anything. The reply leaves the choice with them.",
      },
      {
        id: "dismissive",
        text: "lol it's just a chat, don't make it a thing",
        kind: "could-be-more-supportive",
        angle: "dismissive",
        explanation:
          "Calling it “just a chat” shrinks the message they chose to send. A short acknowledgement lands better than a joke here.",
      },
      {
        id: "minimising",
        text: "at least it wasn't at school",
        kind: "could-be-more-supportive",
        angle: "minimising",
        explanation:
          "An “at least” moves the focus away from what they told you. Staying with their words for a moment is kinder.",
      },
      {
        id: "well-meaning",
        text: "you should just leave the group, that's that",
        kind: "tricky",
        angle: "well-meaning",
        explanation:
          "The intention is good, but telling them what to do skips how complicated leaving can be. Asking what they'd like is kinder.",
      },
    ],
  },
  {
    id: "row",
    message: "mum and i had a huge row again",
    replies: [
      {
        id: "supportive",
        text: "That sounds hard. Do you want to talk it through, or would a distraction help more?",
        kind: "supportive",
        angle: "supportive",
        explanation:
          "It gives two gentle options instead of taking over. It doesn't assume what would help or promise to sort things out.",
      },
      {
        id: "dismissive",
        text: "everyone argues with their mum, it's normal",
        kind: "could-be-more-supportive",
        angle: "dismissive",
        explanation:
          "Calling it normal turns their message into a general point. Starting with what they actually said keeps the conversation with them.",
      },
      {
        id: "minimising",
        text: "at least you're not grounded or anything",
        kind: "could-be-more-supportive",
        angle: "minimising",
        explanation:
          "Adding a silver lining can sound like the row doesn't matter. Staying with their news for a moment is kinder.",
      },
      {
        id: "well-meaning",
        text: "you should just apologise straight away, that's the only way",
        kind: "tricky",
        angle: "well-meaning",
        explanation:
          "It's meant to help, but jumping to advice before hearing the story can close things down. A question like “do you want to talk?” leaves room.",
      },
    ],
  },
  {
    id: "tomorrow",
    message: "i cant do this tomorrow",
    safety: true,
    replies: [
      {
        id: "supportive",
        text: "I'm glad you told me. Let's tell a trusted adult or counsellor together — if there's immediate danger, contact emergency services.",
        kind: "supportive",
        angle: "supportive",
        explanation:
          "It takes the message seriously and moves towards trusted support without guessing or promising an outcome. Going together makes the next step easier to take.",
      },
      {
        id: "dismissive",
        text: "come on, it's only one day",
        kind: "could-be-more-supportive",
        angle: "dismissive",
        explanation:
          "Shrinking the message to “only one day” skips what they said. This one needs a trusted adult involved, not a quick joke.",
      },
      {
        id: "minimising",
        text: "everyone finds tomorrow hard sometimes",
        kind: "could-be-more-supportive",
        angle: "minimising",
        explanation:
          "Turning it into a general point moves away from their message. Stay with their words and help them reach a trusted adult or counsellor.",
      },
      {
        id: "well-meaning",
        text: "just get an early night and stop overthinking",
        kind: "tricky",
        angle: "well-meaning",
        explanation:
          "Rest is a kind thought, but “stop overthinking” can sound like their message is too much. The helpful step is telling a trusted adult or counsellor.",
      },
    ],
  },
  {
    id: "party",
    message: "everyone's going to the party and i wasn't invited",
    replies: [
      {
        id: "supportive",
        text: "That stings. Want me to hang out with you instead, or just chat for a bit?",
        kind: "supportive",
        angle: "supportive",
        explanation:
          "It stays with what they said and offers something real without trying to fix the party. They get to pick what would help.",
      },
      {
        id: "dismissive",
        text: "there'll be other parties, who cares",
        kind: "could-be-more-supportive",
        angle: "dismissive",
        explanation:
          "Moving on quickly skips the part they wanted to share. A short acknowledgement comes first.",
      },
      {
        id: "minimising",
        text: "at least you can save the money",
        kind: "could-be-more-supportive",
        angle: "minimising",
        explanation:
          "A silver lining can land like their message doesn't matter. Staying with their news is kinder.",
      },
      {
        id: "well-meaning",
        text: "i'll message the host for you, no need to ask",
        kind: "tricky",
        angle: "well-meaning",
        explanation:
          "It comes from a good place, but taking over can miss what they actually want. Asking first keeps the choice with them.",
      },
    ],
  },
];

export default function KindnessCards(props: MiniGameProps) {
  const [index, setIndex] = useState(0);
  const [chosenId, setChosenId] = useState<string | null>(null);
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
    if (index === CARDS.length - 1 && chosenId) finish();
  }, [index, chosenId, finish]);

  const card = CARDS[index];
  const isLast = index === CARDS.length - 1;
  const chosen = card.replies.find((reply) => reply.id === chosenId);

  const goNext = () => {
    if (done || !chosen) return;
    if (isLast) {
      finish();
      return;
    }
    setIndex((value) => value + 1);
    setChosenId(null);
  };

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-6">
      <section className="card p-5 sm:p-7" aria-labelledby="kindness-cards-title">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="kindness-cards-title" className="font-display text-2xl text-ink sm:text-3xl">
            Kindness Cards
          </h2>
          <span className="pill text-brand">Try a reply</span>
        </div>
        <p className="mt-2 text-muted">
          A message lands on your phone. Pick the reply you&apos;d actually send, then see why it
          lands the way it does. Nothing here is graded.
        </p>

        <div className="progress-track mt-5" aria-hidden="true">
          <div
            className="progress-fill"
            style={{ width: `${((index + 1) / CARDS.length) * 100}%` }}
          />
        </div>
        <p className="sr-only">
          Message {index + 1} of {CARDS.length}
        </p>

        <div className="mt-6 rounded-3xl border-2 border-line bg-surface-2 p-5">
          <p className="text-sm font-bold text-brand">Message {index + 1}</p>
          <h3 className="mt-2 font-display text-xl text-ink">“{card.message}”</h3>
          {card.safety ? (
            <p role="note" className="mt-3 rounded-2xl border-2 border-brand bg-surface p-3 text-sm font-bold text-ink">
              {SAFETY_NOTE}
            </p>
          ) : null}
        </div>

        <fieldset className="mt-6" disabled={done}>
          <legend className="font-display text-lg text-ink">Pick a reply</legend>
          <div className="mt-3 grid gap-2">
            {card.replies.map((reply) => (
              <button
                key={reply.id}
                type="button"
                className={`chunky-btn w-full justify-start text-left ${
                  chosenId === reply.id ? "border-brand bg-brand-soft" : "border-line bg-surface"
                }`}
                aria-pressed={chosenId === reply.id}
                onClick={() => setChosenId(reply.id)}
              >
                <span>{reply.text}</span>
              </button>
            ))}
          </div>
        </fieldset>

        {chosen ? (
          <div
            aria-live="polite"
            className="pop mt-5 rounded-3xl border-2 border-brand bg-brand-soft p-5"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="pill text-brand">{gameFeedbackLabel(chosen.kind)}</span>
              <h3 className="font-display text-lg text-ink">Why it lands that way</h3>
            </div>
            <p className="mt-3 text-ink">{chosen.explanation}</p>
            {card.safety ? (
              <p role="note" className="mt-3 rounded-2xl border-2 border-brand bg-surface p-3 text-sm font-bold text-ink">
                {SAFETY_NOTE}
              </p>
            ) : null}
            <p className="mt-3 text-sm text-muted">
              The message is about them; the label is about the reply, not the person.
            </p>
          </div>
        ) : (
          <p aria-live="polite" className="mt-5 rounded-2xl border-2 border-line bg-surface p-4 text-muted">
            Take a look at the options, then tap the one you&apos;d send.
          </p>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t-2 border-line pt-5">
          <button type="button" className="chunky-btn" onClick={goNext} disabled={!chosen || done}>
            {isLast ? "Finish up" : "Next message"}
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
            That&apos;s four messages looked at. You can bring this care into real chats.
          </p>
        ) : null}
      </section>
    </div>
  );
}
