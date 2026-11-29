"use client";

import Link from "next/link";
import { districts } from "@/content/districts";
import { selectProgress, useGameStore } from "@/store/game-store";
import { districtProgress, milestoneList } from "@/lib/progress";
import Icon from "@/components/Icons";

export default function PassportPage() {
  const progress = useGameStore(selectProgress);
  const milestones = milestoneList(progress);

  return (
    <div className="space-y-5">
      <header className="card p-5 sm:p-7">
        <p className="pill mb-2">Learning passport</p>
        <h1 className="font-display text-3xl font-bold sm:text-5xl">Your stamps</h1>
        <p className="mt-2 max-w-2xl text-muted">
          A stamp means you&apos;ve tried everything in a district. Replay stories to find other
          branches — the stamp stays yours.
        </p>
      </header>

      <section aria-labelledby="stamps-heading">
        <h2 id="stamps-heading" className="font-display text-2xl font-bold">District stamp cards</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {districts.map((d) => {
            const p = districtProgress(progress, d.slug);
            return (
              <article key={d.slug} className="card flex items-center gap-4 p-4">
                <span
                  className={`grid h-16 w-16 shrink-0 place-items-center rounded-full border-4 ${
                    p.complete ? "border-brand bg-brand-soft text-brand pop" : "border-line bg-surface-2 text-[var(--line)]"
                  }`}
                  role="img"
                  aria-label={p.complete ? `${d.name} stamp earned` : `${d.name} stamp not earned yet`}
                >
                  <Icon name={p.complete ? d.icon : "lock"} size={32} />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-xl font-bold">{d.name}</h3>
                  <p className="text-sm text-muted">
                    {p.questDone}/{p.questTotal} stories · {p.gameDone}/{p.gameTotal} games
                  </p>
                  <div className="progress-track mt-2">
                    <div className="progress-fill" style={{ width: `${p.percent}%` }} />
                  </div>
                </div>
                <Link href={`/district/${d.slug}`} className="chunky-btn ghost px-2" aria-label={`Go to ${d.name}`}>
                  <Icon name="arrow" size={22} />
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="milestones-heading">
        <h2 id="milestones-heading" className="font-display text-2xl font-bold">Milestones</h2>
        <p className="text-sm text-muted">A checklist of things you&apos;ve explored.</p>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {milestones.map((m) => (
            <li key={m.id} className={`card flex items-start gap-3 p-4 ${m.done ? "border-[var(--good)]" : ""}`}>
              <span aria-hidden className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full font-bold ${m.done ? "bg-[var(--good)] text-white" : "bg-surface-2 text-muted"}`}>
                {m.done ? "✓" : "○"}
              </span>
              <div>
                <p className="font-bold">{m.title} {m.count && <span className="pill ml-1">{m.count}</span>}</p>
                <p className="text-sm text-muted">{m.description}</p>
              </div>
              <span className="sr-only">{m.done ? "Complete" : "Not complete"}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
