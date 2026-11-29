"use client";

import { toolkitTips } from "@/content/toolkit";
import { selectProgress, useGameStore } from "@/store/game-store";
import { unlockedTipIds } from "@/lib/progress";

const categoryLabel: Record<string, string> = {
  "check-in": "Check in",
  reset: "Reset",
  help: "Getting help",
  boundaries: "Boundaries",
  others: "Supporting others",
  routines: "Routines",
};

export default function ToolkitPage() {
  const progress = useGameStore(selectProgress);
  const unlocked = unlockedTipIds(progress);
  const open = toolkitTips.filter((t) => unlocked.includes(t.id));
  const locked = toolkitTips.filter((t) => !unlocked.includes(t.id));

  return (
    <div className="space-y-5">
      <header className="card p-5 sm:p-7">
        <p className="pill mb-2">Pocket toolkit</p>
        <h1 className="font-display text-3xl font-bold sm:text-5xl">Little moves, big days</h1>
        <p className="mt-2 max-w-2xl text-muted">
          General ideas you can borrow, change or ignore. None of them are instructions for
          treating anything, and none of them promise a result.
        </p>
      </header>

      <section aria-labelledby="unlocked-heading">
        <h2 id="unlocked-heading" className="font-display text-2xl font-bold">In your toolkit ({open.length})</h2>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          {open.map((t) => (
            <article key={t.id} className="card p-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="pill">{categoryLabel[t.category]}</span>
                {t.minutes && <span className="pill">{t.minutes} min</span>}
              </div>
              <h3 className="mt-2 font-display text-xl font-bold">{t.title}</h3>
              <p className="mt-1 leading-relaxed">{t.body}</p>
            </article>
          ))}
        </div>
      </section>

      {locked.length > 0 && (
        <section aria-labelledby="locked-heading">
          <h2 id="locked-heading" className="font-display text-2xl font-bold">Still to unlock ({locked.length})</h2>
          <p className="text-sm text-muted">Try the linked story to add one of these to your toolkit.</p>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {locked.map((t) => (
              <li key={t.id} className="card flex items-center justify-between gap-3 p-4">
                <div>
                  <p className="font-bold">{t.title}</p>
                  <p className="text-sm text-muted">Unlocked in: {t.unlockedBy.join(", ").replaceAll("-", " ")}</p>
                </div>
                <span aria-hidden>🔒</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
