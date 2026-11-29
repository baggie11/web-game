"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useGameStore } from "@/store/game-store";
import { exportSave } from "@/lib/storage";
import { useUI } from "@/components/Providers";

function Toggle({
  label,
  description,
  checked,
  onChange,
}: {
  label: string;
  description: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <label className="flex min-h-14 items-center justify-between gap-4 rounded-2xl border-2 border-line bg-surface-2 p-3">
      <span>
        <span className="block font-bold">{label}</span>
        <span className="block text-sm text-muted">{description}</span>
      </span>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="h-6 w-6 shrink-0 accent-[var(--brand)]"
      />
    </label>
  );
}

export default function SettingsPage() {
  const router = useRouter();
  const { chime } = useUI();
  const settings = useGameStore((s) => s.settings);
  const profile = useGameStore((s) => s.profile);
  const updateSettings = useGameStore((s) => s.updateSettings);
  const eraseEverything = useGameStore((s) => s.eraseEverything);
  const setProfile = useGameStore((s) => s.setProfile);
  const [message, setMessage] = useState("");

  const download = () => {
    try {
      const data = exportSave() ?? JSON.stringify(useGameStore.getState(), null, 2);
      const blob = new Blob([data], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "little-steps-save.json";
      a.click();
      URL.revokeObjectURL(url);
      setMessage("Your save file was downloaded. Keep it somewhere private.");
    } catch {
      setMessage("Your browser did not allow a download. Your data is still on this device.");
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <header className="card p-5 sm:p-8">
        <p className="pill mb-2">Make it comfortable</p>
        <h1 className="font-display text-3xl font-bold sm:text-5xl">Settings</h1>
        <p className="mt-2 text-muted">Everything here is stored on this device.</p>
      </header>

      <section className="card space-y-3 p-5 sm:p-7" aria-labelledby="display-heading">
        <h2 id="display-heading" className="font-display text-2xl font-bold">Display &amp; sound</h2>
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-bold">Theme:</span>
          {(["system", "light", "dark"] as const).map((t) => (
            <button
              key={t}
              className={`chunky-btn ${settings.theme === t ? "primary" : ""}`}
              aria-pressed={settings.theme === t}
              onClick={() => updateSettings({ theme: t })}
            >
              {t === "system" ? "Device default" : t === "light" ? "Light" : "Dark"}
            </button>
          ))}
        </div>
        <Toggle
          label="Sound effects"
          description="Off by default. Short generated chimes only — all information is also shown as text."
          checked={settings.sound}
          onChange={(v) => {
            updateSettings({ sound: v });
            if (v) chime("click");
          }}
        />
        <Toggle
          label="Dyslexia-friendly font"
          description="Uses Atkinson Hyperlegible for body text."
          checked={settings.dyslexiaFriendly}
          onChange={(v) => updateSettings({ dyslexiaFriendly: v })}
        />
        <Toggle
          label="Larger text"
          description="Increases the base text size by about 12%."
          checked={settings.largeText}
          onChange={(v) => updateSettings({ largeText: v })}
        />
        <Toggle
          label="Reduce motion"
          description="Turns off non-essential animation. Your device setting is respected too."
          checked={settings.reduceMotion}
          onChange={(v) => updateSettings({ reduceMotion: v })}
        />
      </section>

      <section className="card p-5 sm:p-7" aria-labelledby="player-heading">
        <h2 id="player-heading" className="font-display text-2xl font-bold">Player &amp; tutorial</h2>
        <p className="mt-1 text-muted">Current name: {profile?.name ?? "Explorer"}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button className="chunky-btn" onClick={() => { setProfile({ ...(profile ?? { name: "Explorer", avatarId: "amara", onboarded: true, tutorialSeen: true }), tutorialSeen: false }); router.push("/map"); }}>
            Show the tutorial again
          </button>
          <button className="chunky-btn" onClick={() => { setProfile({ ...(profile ?? { name: "Explorer", avatarId: "amara", onboarded: true, tutorialSeen: true }), onboarded: false }); router.push("/"); }}>
            Change name or avatar
          </button>
        </div>
      </section>

      <section className="card p-5 sm:p-7" aria-labelledby="data-heading">
        <h2 id="data-heading" className="font-display text-2xl font-bold">Your data</h2>
        <p className="mt-1 text-muted">
          Export a copy of your save, or erase everything on this device. There is no server copy.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <button className="chunky-btn primary" onClick={download}>Export my save</button>
          <button
            className="chunky-btn"
            onClick={() => {
              if (window.confirm("Erase all progress, journal entries and settings on this device? This cannot be undone.")) {
                eraseEverything();
                setMessage("Everything on this device was erased.");
                router.push("/");
              }
            }}
          >
            Erase everything
          </button>
        </div>
        <p role="status" aria-live="polite" className="mt-3 min-h-6 font-semibold text-brand">{message}</p>
      </section>
    </div>
  );
}
