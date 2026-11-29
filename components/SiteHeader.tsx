"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useGameStore } from "@/store/game-store";
import Icon from "./Icons";

const links = [
  { href: "/map", label: "Map" },
  { href: "/lighthouse", label: "Lighthouse" },
  { href: "/passport", label: "Passport" },
  { href: "/toolkit", label: "Toolkit" },
  { href: "/journal", label: "Journal" },
  { href: "/educators", label: "For educators" },
  { href: "/settings", label: "Settings" },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const settings = useGameStore((s) => s.settings);
  const updateSettings = useGameStore((s) => s.updateSettings);

  const nextTheme = () => {
    const order = ["system", "light", "dark"] as const;
    const i = order.indexOf(settings.theme);
    updateSettings({ theme: order[(i + 1) % order.length] });
  };

  return (
    <header className="sticky top-0 z-40 border-b-2 border-line bg-bg/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-2 px-4 py-2 sm:px-6">
        <Link href="/" className="flex min-h-11 items-center gap-2 rounded-2xl pr-2 font-display text-lg font-bold">
          <span aria-hidden className="grid h-10 w-10 place-items-center bg-[var(--brand-pop)] text-xl text-[#121212]">
            🗼
          </span>
          <span className="leading-tight">
            Little Steps
            <span className="block text-xs font-semibold text-muted">The Wellbeing Adventure</span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="ml-auto hidden items-center gap-1 lg:flex">
          {links.slice(0, 7).map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={pathname === l.href ? "page" : undefined}
              className={`min-h-11 rounded-xl px-3 py-2 text-sm font-extrabold hover:bg-surface-2 ${
                pathname.startsWith(l.href) && l.href !== "/" ? "text-brand" : ""
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <button
          className="chunky-btn ghost min-h-11 px-2"
          onClick={nextTheme}
          aria-label={`Theme: ${settings.theme}. Change theme`}
          title="Change theme"
        >
          <span aria-hidden>{settings.theme === "dark" ? "🌙" : settings.theme === "light" ? "☀️" : "🌗"}</span>
        </button>
        <button
          className="chunky-btn ghost min-h-11 px-2 lg:hidden"
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label="Open menu"
        >
          <span aria-hidden className="text-xl">☰</span>
        </button>
      </div>

      {menuOpen && (
        <nav id="mobile-nav" aria-label="Mobile navigation" className="border-t-2 border-line bg-surface px-4 py-3 lg:hidden">
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={pathname === l.href ? "page" : undefined}
                  className="flex min-h-11 items-center gap-2 rounded-2xl border-2 border-line px-3 py-2 font-bold hover:bg-surface-2"
                >
                  <Icon
                    name={
                      l.href === "/map"
                        ? "map"
                        : l.href === "/lighthouse"
                          ? "tower"
                          : "arrow"
                    }
                    size={20}
                  />
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
