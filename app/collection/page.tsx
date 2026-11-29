"use client";

import { useState } from "react";
import Link from "next/link";
import { badges, companions, notes } from "@/content/collectibles";
import { selectProgress, useGameStore } from "@/store/game-store";
import { earnedBadgeIds, earnedCompanionIds, earnedNoteIds } from "@/lib/progress";
import NoteArt from "@/components/NoteArt";
import CompanionArt from "@/components/CompanionArt";
import Icon from "@/components/Icons";

type Tab = "notes" | "companions" | "badges";

export default function CollectionPage() {
  const [tab, setTab] = useState<Tab>("notes");
  const progress = useGameStore(selectProgress);
  const foundNotes = earnedNoteIds(progress);
  const foundCompanions = earnedCompanionIds(progress);
  const foundBadges = earnedBadgeIds(progress);

  const tabs: { id: Tab; label: string; count: number; total: number }[] = [
    { id: "notes", label: "Light notes", count: foundNotes.length, total: notes.length },
    { id: "companions", label: "Companions", count: foundCompanions.length, total: companions.length },
    { id: "badges", label: "Badges", count: foundBadges.length, total: badges.length },
  ];

  return (
    <div className="space-y-5">
      <header className="card p-5 sm:p-7">
        <p className="pill mb-2">Your finds</p>
        <h1 className="font-display text-3xl font-bold sm:text-5xl">Collection book</h1>
        <p className="mt-2 max-w-2xl text-muted">
          Notes arrive when you finish a story. The lighthouse itself is repaired by supportive
          choices. Grey shapes are waiting — there&apos;s no rush and nothing to lose.
        </p>
        <Link href="/lighthouse" className="mt-3 inline-block font-bold text-brand underline">
          See the lighthouse
        </Link>
      </header>

      <div role="tablist" aria-label="Collection categories" className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={tab === t.id}
            aria-controls={`panel-${t.id}`}
            onClick={() => setTab(t.id)}
            className={`chunky-btn ${tab === t.id ? "primary" : ""}`}
          >
            {t.label} <span className="pill ml-1">{t.count}/{t.total}</span>
          </button>
        ))}
      </div>

      {tab === "notes" && (
        <div role="tabpanel" id="panel-notes" aria-labelledby="tab-notes" className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {notes.map((note) => {
            const found = foundNotes.includes(note.id);
            return (
              <article key={note.id} className="card flex flex-col items-center p-4 text-center">
                <NoteArt note={note} found={found} size={70} />
                <h2 className="mt-2 font-display text-lg font-bold">{found ? note.name : "Not found yet"}</h2>
                <p className="mt-1 text-sm text-muted">{found ? note.description : "Finish a story to add this note."}</p>
                <p className="mt-2 text-xs font-bold uppercase tracking-wide text-brand">{note.district.replaceAll("-", " ")}</p>
              </article>
            );
          })}
        </div>
      )}

      {tab === "companions" && (
        <div role="tabpanel" id="panel-companions" aria-labelledby="tab-companions" className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {companions.map((c) => {
            const found = foundCompanions.includes(c.id);
            return (
              <article key={c.id} className="card flex flex-col items-center p-4 text-center">
                <CompanionArt companion={c} found={found} size={76} />
                <h2 className="mt-2 font-display text-lg font-bold">{found ? c.name : "Not found yet"}</h2>
                <p className="mt-1 text-sm text-muted">{found ? c.description : "Explore all of this district to meet its creature."}</p>
                <p className="mt-2 text-xs font-bold uppercase tracking-wide text-brand">{c.district.replaceAll("-", " ")}</p>
              </article>
            );
          })}
        </div>
      )}

      {tab === "badges" && (
        <div role="tabpanel" id="panel-badges" aria-labelledby="tab-badges" className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {badges.map((b) => {
            const found = foundBadges.includes(b.id);
            return (
              <article key={b.id} className="card flex flex-col items-center p-4 text-center">
                <span className={`grid h-16 w-16 place-items-center ${found ? "bg-brand-soft text-brand" : "bg-surface-2 text-[var(--line)]"}`}>
                  <Icon name={b.icon} size={36} />
                </span>
                <h2 className="mt-2 font-display text-lg font-bold">{found ? b.name : "Not found yet"}</h2>
                <p className="mt-1 text-sm text-muted">{found ? b.description : "Keep exploring to unlock this badge."}</p>
              </article>
            );
          })}
        </div>
      )}

      <p className="text-center text-sm text-muted">
        Light notes and badges track learning and exploration, never anything about your mental
        health.{" "}
        <Link href="/passport" className="font-bold text-brand underline">See your passport</Link>
      </p>
    </div>
  );
}
