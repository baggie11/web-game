"use client";

import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="border-t-2 border-line bg-surface-2 px-4 py-8 text-center text-sm">
      <p className="mx-auto max-w-3xl font-semibold leading-relaxed">
        Little Steps is an educational game, not a medical tool.
      </p>
      <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
        <Link className="underline" href="/about">Privacy &amp; content notes</Link>
        <Link className="underline" href="/educators">For educators</Link>
        <Link className="underline" href="/settings">Settings</Link>
      </div>
    </footer>
  );
}
