"use client";

import { useEffect, useRef, useState } from "react";
import { useGameStore } from "@/store/game-store";
import type { JournalEntry } from "@/content/types";

export default function JournalPage() {
  const entries = useGameStore((s) => s.journal);
  const addEntry = useGameStore((s) => s.addJournalEntry);
  const updateEntry = useGameStore((s) => s.updateJournalEntry);
  const deleteEntry = useGameStore((s) => s.deleteJournalEntry);
  const [text, setText] = useState("");
  const [moodWord, setMoodWord] = useState("");
  const [editing, setEditing] = useState<string | null>(null);
  const [drawing, setDrawing] = useState<string | undefined>();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawingRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "var(--surface)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    if (drawing) {
      const img = new Image();
      img.onload = () => ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      img.src = drawing;
    }
  }, [drawing]);

  const point = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const onPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    drawingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    const p = point(e);
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    const p = point(e);
    ctx.strokeStyle = "var(--brand)";
    ctx.lineWidth = 4;
    ctx.lineCap = "round";
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
  };

  const onPointerUp = () => {
    drawingRef.current = false;
    setDrawing(canvasRef.current?.toDataURL("image/png"));
  };

  const clearDrawing = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    ctx.fillStyle = "var(--surface)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    setDrawing(undefined);
  };

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() && !drawing) return;
    if (editing) {
      updateEntry(editing, { text: text.trim(), moodWord: moodWord.trim(), drawing });
      setEditing(null);
    } else {
      addEntry({ text: text.trim(), moodWord: moodWord.trim(), drawing });
    }
    setText("");
    setMoodWord("");
    setDrawing(undefined);
  };

  const edit = (entry: JournalEntry) => {
    setEditing(entry.id);
    setText(entry.text);
    setMoodWord(entry.moodWord ?? "");
    setDrawing(entry.drawing);
  };

  return (
    <div className="space-y-5">
      <header className="card p-5 sm:p-7">
        <p className="pill mb-2">Just for you</p>
        <h1 className="font-display text-3xl font-bold sm:text-5xl">Private journal</h1>
        <p className="mt-2 max-w-2xl text-muted">
          Private, local-only, and completely optional. Your words stay in this browser&apos;s
          storage. Nothing is scored, analysed, sent anywhere, or shared with the game.
        </p>
        <p className="mt-2 text-sm font-bold text-brand">
          If you share this device, use your browser&apos;s privacy settings. You can erase everything in Settings.
        </p>
      </header>

      <form onSubmit={save} className="card space-y-4 p-5">
        <h2 className="font-display text-2xl font-bold">{editing ? "Edit this entry" : "New entry"}</h2>
        <div>
          <label htmlFor="journal-text" className="block font-bold">Write whatever you want</label>
          <textarea
            id="journal-text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={5}
            placeholder="Today I noticed..."
            className="mt-2 min-h-28 w-full rounded-2xl border-2 border-line bg-surface p-4 text-lg"
          />
        </div>
        <div>
          <label htmlFor="journal-word" className="block font-bold">A word for the day <span className="text-sm font-normal text-muted">(optional)</span></label>
          <input
            id="journal-word"
            value={moodWord}
            onChange={(e) => setMoodWord(e.target.value)}
            maxLength={30}
            placeholder="e.g. busy, hopeful, meh"
            className="mt-2 min-h-12 w-full rounded-2xl border-2 border-line bg-surface px-4"
          />
        </div>
        <div>
          <p className="font-bold">Draw <span className="text-sm font-normal text-muted">(optional — writing is enough)</span></p>
          <canvas
            ref={canvasRef}
            width={640}
            height={200}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            className="mt-2 h-48 w-full touch-none rounded-2xl border-2 border-line bg-surface"
            aria-label="Optional drawing canvas. Use a mouse, finger or stylus. Keyboard users can skip this."
          />
          <button type="button" onClick={clearDrawing} className="chunky-btn ghost mt-2">Clear drawing</button>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="submit" className="chunky-btn primary" disabled={!text.trim() && !drawing}>
            {editing ? "Save changes" : "Save to this device"}
          </button>
          {editing && (
            <button type="button" className="chunky-btn" onClick={() => { setEditing(null); setText(""); setMoodWord(""); setDrawing(undefined); }}>
              Cancel
            </button>
          )}
        </div>
      </form>

      <section aria-labelledby="entries-heading">
        <h2 id="entries-heading" className="font-display text-2xl font-bold">Your entries ({entries.length})</h2>
        {entries.length === 0 ? (
          <p className="card mt-3 p-5 text-muted">Nothing here yet. That&apos;s completely fine.</p>
        ) : (
          <ul className="mt-3 grid gap-3 md:grid-cols-2">
            {entries.map((entry) => (
              <li key={entry.id} className="card flex flex-col gap-2 p-4">
                <p className="text-xs font-bold text-muted">
                  {new Date(entry.createdAt).toLocaleString()}
                  {entry.moodWord ? ` · ${entry.moodWord}` : ""}
                </p>
                {entry.text && <p className="whitespace-pre-wrap leading-relaxed">{entry.text}</p>}
                {entry.drawing && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={entry.drawing} alt="Drawing saved with this journal entry" className="w-full rounded-xl border-2 border-line" />
                )}
                <div className="mt-auto flex gap-2">
                  <button className="chunky-btn ghost" onClick={() => edit(entry)}>Edit</button>
                  <button className="chunky-btn ghost text-brand" onClick={() => deleteEntry(entry.id)}>Delete</button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
