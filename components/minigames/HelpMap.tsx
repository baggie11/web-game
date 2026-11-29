"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { MiniGameProps } from "./types";

type HelperId =
  | "friend"
  | "teacher"
  | "counsellor"
  | "gp"
  | "family"
  | "helpline"
  | "emergency";

type Helper = {
  id: HelperId;
  label: string;
  hint: string;
};

type Situation = {
  id: string;
  text: string;
  best: HelperId[];
  alsoFine: HelperId[];
  safety?: boolean;
  responses: Record<HelperId, string>;
};

const HELPERS: Helper[] = [
  { id: "friend", label: "Friend", hint: "A good first listener" },
  { id: "teacher", label: "Teacher", hint: "Someone at school" },
  { id: "counsellor", label: "School counsellor", hint: "Space to talk it through" },
  { id: "gp", label: "GP / doctor", hint: "A health appointment" },
  { id: "family", label: "Family or trusted adult", hint: "Someone you know well" },
  { id: "helpline", label: "Helpline", hint: "Someone to talk to" },
  { id: "emergency", label: "Emergency services", hint: "If there's immediate danger" },
];

const ADULT_NOTE =
  "It's always fine to ask an adult to help you find help — you don't need the perfect words.";

const SAFETY_NOTE =
  "Tell a trusted adult straight away. If there's immediate danger, contact emergency services.";

const SITUATIONS: Situation[] = [
  {
    id: "group-chat",
    text: "A friend is being picked on in the group chat",
    best: ["teacher", "counsellor"],
    alsoFine: ["friend", "family"],
    responses: {
      friend:
        "Being an ally and checking in with your friend matters. Bringing a teacher or trusted adult in too means it doesn't stay between the two of you.",
      teacher:
        "A teacher can look into what's happening at school and help you both feel safer. They hear about chat problems all the time.",
      counsellor:
        "A school counsellor has room to talk through what you're seeing and can help you decide what to do next.",
      gp: "A GP / doctor looks after health, so they're not the first stop for teasing in a chat. A teacher or counsellor can step in at school.",
      family:
        "A family member or other trusted adult can listen and help you work out what to say at school.",
      helpline:
        "A helpline is there to talk things through when you're not sure what to do. For teasing at school, a teacher or counsellor can help too.",
      emergency:
        "Emergency services are for immediate danger. If nobody is in danger here, a teacher, counsellor or trusted adult is the place to start.",
    },
  },
  {
    id: "revision",
    text: "You have a big exam and keep putting off revision",
    best: ["teacher", "friend"],
    alsoFine: ["family", "counsellor"],
    responses: {
      friend:
        "A friend can sit with you and help you find a first small step. Starting together is often easier than starting alone.",
      teacher:
        "A teacher can point you towards the bits that matter most and suggest a manageable place to begin.",
      counsellor:
        "A counsellor can help you talk through exam pressure and find a way in when you're feeling stuck.",
      gp: "A GP / doctor isn't the usual first stop for revision. A teacher can help you sort out what to focus on, and a friend can keep you company while you start.",
      family:
        "Someone at home can help you find a quiet spot and a routine that fits your day, and can help you get started.",
      helpline:
        "A helpline can listen if you're finding it hard to sort things out. For the exam itself, a teacher can help you work out a first step.",
      emergency:
        "Emergency services are for immediate danger. For exam stress, a teacher or counsellor is a better first call.",
    },
  },
  {
    id: "safety",
    text: "Someone says they don't want to be here / mentions being unsafe",
    best: ["counsellor", "family", "emergency"],
    alsoFine: ["teacher"],
    safety: true,
    responses: {
      friend:
        "Staying with your friend and listening is kind. This is one to tell a trusted adult about straight away, rather than keeping it between you.",
      teacher:
        "A teacher is a trusted adult who can listen and help get the right people involved. You don't have to work out the words on your own.",
      counsellor:
        "A school counsellor is used to having these conversations and can make a plan with you. Bring a trusted adult along if that helps.",
      gp: "A GP / doctor can be part of the support, but this is one to share with a trusted adult straight away.",
      family:
        "A family member or other trusted adult is a good person to tell right now. You can simply say, 'I'm worried about someone and I need help.'",
      helpline:
        "A helpline can be useful, but don't stop there — tell a trusted adult or school counsellor straight away.",
      emergency:
        "Emergency services are the right call if someone is in immediate danger. If you're not sure, tell a trusted adult or counsellor straight away and they can help you decide.",
    },
  },
  {
    id: "curfew",
    text: "Your parent and you keep arguing about curfew",
    best: ["counsellor", "family"],
    alsoFine: ["teacher"],
    responses: {
      friend:
        "A friend can listen and give you a break from the back and forth. For the curfew itself, a counsellor or another trusted adult can help you both find words.",
      teacher:
        "A teacher is a trusted adult outside the argument who can listen and help you think about how to raise it calmly.",
      counsellor:
        "A school counsellor can help you sort out what you want to say without taking sides.",
      gp: "A GP / doctor isn't usually part of a curfew conversation. A counsellor or teacher can help you think it through, and a calm talk at home can help too.",
      family:
        "Talking with family is already part of this — trying again at a calm moment can help. If it keeps going in circles, another trusted adult can sit with you both.",
      helpline:
        "A helpline can listen while you work out what to say. A counsellor or teacher can help with the conversation at home.",
      emergency:
        "Emergency services are for immediate danger. If things ever feel unsafe at home, tell a trusted adult or contact emergency services — otherwise, a counsellor or teacher can help.",
    },
  },
  {
    id: "heavy-weeks",
    text: "You want to talk about things that have been heavy for weeks",
    best: ["counsellor", "gp"],
    alsoFine: ["family", "teacher", "helpline"],
    responses: {
      friend:
        "A friend can be a good first person to tell. For something that's been going on for weeks, a counsellor or GP / doctor can give it more space.",
      teacher:
        "A teacher can listen and help you get to a counsellor or other trusted adult if you're not sure who to see.",
      counsellor:
        "A counsellor has time and space for the longer story, and can help you decide what to do next. You don't need to have it all organised first.",
      gp: "A GP / doctor can talk through what's been going on and help you think about next steps.",
      family:
        "Someone at home can be a steady first listener. If it's hard to talk there, a teacher or counsellor is another way in.",
      helpline:
        "A helpline is a good place to start if you'd rather stay anonymous. A counsellor or GP / doctor can pick it up with you over time.",
      emergency:
        "Emergency services are for immediate danger. If there's no immediate danger, a counsellor, GP / doctor or trusted adult is a good place to begin.",
    },
  },
];

const helperLabel = (id: HelperId) => HELPERS.find((helper) => helper.id === id)?.label ?? id;

export default function HelpMap(props: MiniGameProps) {
  const [activeSituation, setActiveSituation] = useState<string | null>(null);
  const [activeHelper, setActiveHelper] = useState<HelperId | null>(null);
  const [matches, setMatches] = useState<Record<string, HelperId>>({});
  const [lastMatch, setLastMatch] = useState<{ situationId: string; helperId: HelperId } | null>(
    null,
  );
  const [notice, setNotice] = useState("Tap a situation first, or a helper first — either order works.");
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
    if (Object.keys(matches).length === SITUATIONS.length) finish();
  }, [matches, finish]);

  const recordMatch = (situationId: string, helperId: HelperId) => {
    setMatches((current) => ({ ...current, [situationId]: helperId }));
    setLastMatch({ situationId, helperId });
    setActiveSituation(null);
    setActiveHelper(null);
  };

  const pickSituation = (id: string) => {
    if (done) return;
    if (activeHelper) {
      recordMatch(id, activeHelper);
      return;
    }
    setActiveSituation((current) => (current === id ? null : id));
    setNotice("Now tap someone who could help with that situation.");
  };

  const pickHelper = (id: HelperId) => {
    if (done) return;
    if (activeSituation) {
      recordMatch(activeSituation, id);
      return;
    }
    setActiveHelper((current) => (current === id ? null : id));
    setNotice("Now tap the situation you want to match with that helper.");
  };

  const goNext = () => {
    if (done) return;
    const next = SITUATIONS.find((situation) => !matches[situation.id]);
    if (!next) {
      finish();
      return;
    }
    setActiveSituation(next.id);
    setActiveHelper(null);
    setLastMatch(null);
    setNotice(`Next up: ${next.text}. Tap a helper to match it.`);
  };

  const matchedCount = Object.keys(matches).length;
  const allMatched = matchedCount === SITUATIONS.length;
  const feedbackSituation = lastMatch
    ? SITUATIONS.find((situation) => situation.id === lastMatch.situationId)
    : undefined;
  const alsoIds =
    feedbackSituation && lastMatch
      ? (feedbackSituation.best.includes(lastMatch.helperId)
          ? feedbackSituation.alsoFine
          : feedbackSituation.best
        ).filter((id) => id !== lastMatch.helperId)
      : [];

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-6">
      <section className="card p-5 sm:p-7" aria-labelledby="help-map-title">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="help-map-title" className="font-display text-2xl text-ink sm:text-3xl">
            Help Map
          </h2>
          <span className="pill text-brand">No wrong turns</span>
        </div>
        <p className="mt-2 text-muted">
          Different situations call for different helpers. Tap a situation and then someone who could
          help — or tap them in the other order. There&apos;s more than one good route.
        </p>

        <div className="progress-track mt-5" aria-hidden="true">
          <div
            className="progress-fill"
            style={{ width: `${(matchedCount / SITUATIONS.length) * 100}%` }}
          />
        </div>
        <p className="sr-only">
          {matchedCount} of {SITUATIONS.length} situations matched.
        </p>

        <p
          aria-live="polite"
          className="mt-4 rounded-2xl border-2 border-line bg-surface-2 p-3 text-ink"
        >
          {notice}
        </p>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <div>
            <h3 className="font-display text-lg text-ink">Situations</h3>
            <ul className="mt-3 grid gap-2">
              {SITUATIONS.map((situation) => {
                const chosen = activeSituation === situation.id;
                const matched = Boolean(matches[situation.id]);
                return (
                  <li key={situation.id}>
                    <button
                      type="button"
                      className={`chunky-btn w-full justify-start text-left ${
                        chosen ? "border-brand bg-brand-soft" : "border-line bg-surface"
                      }`}
                      aria-pressed={chosen}
                      disabled={done}
                      onClick={() => pickSituation(situation.id)}
                    >
                      <span aria-hidden="true">{matched ? "✓" : "•"}</span>
                      <span>{situation.text}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-lg text-ink">Who could help</h3>
            <ul className="mt-3 grid gap-2">
              {HELPERS.map((helper) => {
                const chosen = activeHelper === helper.id;
                return (
                  <li key={helper.id}>
                    <button
                      type="button"
                      className={`chunky-btn w-full justify-start text-left ${
                        chosen ? "border-brand bg-brand-soft" : "border-line bg-surface"
                      }`}
                      aria-pressed={chosen}
                      disabled={done}
                      onClick={() => pickHelper(helper.id)}
                    >
                      <span className="font-display">{helper.label}</span>
                      <span className="text-sm font-normal text-muted">{helper.hint}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {feedbackSituation && lastMatch ? (
          <div
            aria-live="polite"
            className="pop mt-5 rounded-3xl border-2 border-brand bg-brand-soft p-5"
          >
            <h3 className="font-display text-lg text-ink">Why this could help</h3>
            <p className="mt-2 text-sm font-bold text-brand">{feedbackSituation.text}</p>
            <p className="mt-2 text-ink">
              <strong>{helperLabel(lastMatch.helperId)}:</strong>{" "}
              {feedbackSituation.responses[lastMatch.helperId]}
            </p>
            {alsoIds.length ? (
              <p className="mt-2 text-sm text-muted">
                Also reasonable: {alsoIds.map(helperLabel).join(", ")}.
              </p>
            ) : null}
            <p className="mt-3 text-sm font-bold text-brand">{ADULT_NOTE}</p>
            {feedbackSituation.safety ? (
              <p role="note" className="mt-3 rounded-2xl border-2 border-brand bg-surface p-3 font-bold text-ink">
                {SAFETY_NOTE}
              </p>
            ) : null}
          </div>
        ) : null}

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t-2 border-line pt-5">
          <button type="button" className="chunky-btn" onClick={goNext} disabled={!lastMatch || done}>
            {allMatched ? "Finish the map" : "Next situation"}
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
            That&apos;s the map explored. You can always come back and try a different route.
          </p>
        ) : null}
      </section>
    </div>
  );
}
