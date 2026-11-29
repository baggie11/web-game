"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useGameStore } from "@/store/game-store";
import CharacterPortrait from "@/components/CharacterPortrait";
import type { PortraitKey } from "@/content/types";
import { useUI } from "@/components/Providers";

const avatars: { id: PortraitKey; label: string }[] = [
  { id: "amara", label: "Amara" },
  { id: "kai", label: "Kai" },
  { id: "lucia", label: "Lucia" },
  { id: "sam", label: "Sam" },
  { id: "yara", label: "Yara" },
  { id: "dev", label: "Dev" },
];

export default function HomePage() {
  const router = useRouter();
  const { chime } = useUI();
  const profile = useGameStore((s) => s.profile);
  const setProfile = useGameStore((s) => s.setProfile);
  const [name, setName] = useState(profile?.name ?? "");
  const [avatar, setAvatar] = useState<PortraitKey>((profile?.avatarId as PortraitKey) ?? "amara");
  const [tutorial, setTutorial] = useState(true);
  const [started, setStarted] = useState(false);

  const begin = (skip: boolean) => {
    setProfile({
      name: (name.trim() || "Explorer").slice(0, 24),
      avatarId: avatar,
      onboarded: true,
      tutorialSeen: skip ? true : !tutorial,
    });
    chime("pop");
    router.push(skip || !tutorial ? "/map" : "/map?welcome=1");
  };

  if (profile?.onboarded && !started) {
    return (
      <div className="mx-auto max-w-3xl">
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="card overflow-hidden p-6 text-center sm:p-10"
        >
          <p className="pill mx-auto mb-3">Welcome back, {profile.name}</p>
          <h1 className="font-display text-3xl font-bold sm:text-5xl">Ready for another little step?</h1>
          <p className="mx-auto mt-3 max-w-xl text-lg text-muted">
            The island is right where you left it. Your lighthouse, stamps and journal stay on this
            device.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/map" className="chunky-btn primary px-6 text-lg">Back to the map</Link>
            <button className="chunky-btn" onClick={() => setStarted(true)}>Change avatar</button>
          </div>
        </motion.section>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl">
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        className="card relative overflow-hidden p-5 sm:p-9"
      >
        <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand-soft" />
        <div className="relative grid gap-7 md:grid-cols-[1.1fr_0.9fr] md:items-center">
          <div>
            <p className="pill mb-3">A tiny island with a lot to find out</p>
            <h1 className="font-display text-4xl font-bold leading-tight sm:text-6xl">
              Little Steps
              <span className="block text-brand">The Wellbeing Adventure</span>
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
              Explore Wellbeing Town, help out in stories, try some quick skill games, and repair a
              lighthouse one supportive choice at a time. No quizzes about you. No scores. Just
              useful moves you can take with you.
            </p>
            <p className="mt-3 text-sm font-semibold text-muted">
              For ages 13–18, and the adults who support them.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button className="chunky-btn primary px-6 text-lg" onClick={() => begin(false)}>
                Start exploring
              </button>
              <button className="chunky-btn" onClick={() => begin(true)}>
                Skip setup, use Explorer
              </button>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-sm">
            <div className="border-4 border-[var(--line)] bg-[#00b4d8] p-4 shadow-[8px_8px_0_var(--line)]">
              <svg viewBox="0 0 300 210" className="w-full" aria-hidden="true">
                <rect width="300" height="210" fill="#00b4d8" />
                <g className="twinkle" fill="#fff">
                  <circle cx="42" cy="34" r="4" />
                  <circle cx="76" cy="24" r="3" />
                  <circle cx="252" cy="42" r="4" />
                  <circle cx="220" cy="20" r="2" />
                </g>
                <path d="M0 156q50-24 100 0t100 0 100 0v54H0Z" fill="#0096c7" />
                <path d="M20 156q60-70 140-62 90 8 120 62Z" fill="#a3e635" stroke="#121212" strokeWidth="5" />
                <g opacity="0.9">
                  <path d="M160 58 20 30v80Z" fill="#ffe066" opacity="0.65" />
                  <path d="M160 58 290 28v86Z" fill="#ffe066" opacity="0.65" />
                </g>
                <path d="M146 150 152 62h20l6 88Z" fill="#fffbe6" stroke="#121212" strokeWidth="4" />
                <path d="M144 62h36l-4-14h-28Z" fill="#ff4d00" stroke="#121212" strokeWidth="4" />
                <circle cx="162" cy="80" r="10" fill="#ffd60a" stroke="#121212" strokeWidth="4" />
                <path d="M150 110h24M152 128h20" stroke="#121212" strokeWidth="4" />
              </svg>
            </div>
            <div className="absolute -bottom-5 -left-2 rounded-2xl border-2 border-line bg-surface px-3 py-2 font-display font-bold shadow-md">
              🗼 Your lighthouse is waiting
            </div>
          </div>
        </div>
      </motion.section>

      <section className="card mt-6 p-5 sm:p-7" aria-labelledby="setup-title">
        <h2 id="setup-title" className="font-display text-2xl font-bold">Make it yours <span className="text-base font-semibold text-muted">(optional)</span></h2>
        <p className="mt-1 text-sm text-muted">Pick a look and a name. You can change these any time in Settings.</p>
        <div className="mt-4 grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="player-name" className="block font-bold">What should we call you?</label>
            <input
              id="player-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={24}
              placeholder="Explorer"
              className="mt-2 min-h-12 w-full rounded-2xl border-2 border-line bg-surface px-4 text-lg"
            />
            <label className="mt-4 flex min-h-11 items-center gap-3 font-semibold">
              <input
                type="checkbox"
                checked={tutorial}
                onChange={(e) => setTutorial(e.target.checked)}
                className="h-5 w-5 accent-[var(--brand)]"
              />
              Show me a quick tutorial
            </label>
          </div>
          <div>
            <p className="font-bold">Choose an avatar</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {avatars.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => {
                    setAvatar(a.id);
                    chime("click");
                  }}
                  aria-pressed={avatar === a.id}
                  aria-label={`Avatar ${a.label}`}
                  className={`min-h-12 rounded-2xl border-2 p-1 ${avatar === a.id ? "border-brand bg-brand-soft" : "border-line bg-surface"}`}
                >
                  <CharacterPortrait portrait={a.id} size={44} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <p className="mt-4 text-center text-xs text-muted">
        Everything stays on this device. This game is an educational tool, not a medical tool.
      </p>
    </div>
  );
}
