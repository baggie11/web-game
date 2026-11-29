import type { LightNote } from "@/content/types";

/** A small "signal card" illustration for a story find. Decorative only. */
export default function NoteArt({
  note,
  found,
  size = 72,
}: {
  note: LightNote;
  found: boolean;
  size?: number;
}) {
  const glow = found ? note.color : "var(--line)";
  const ink = found ? "var(--ink)" : "var(--muted)";
  const rays =
    note.shape === "fern" || note.shape === "leaf"
      ? [0, 45, 90, 135]
      : [0, 60, 120, 180, 240, 300];

  return (
    <svg viewBox="0 0 80 90" width={size} height={size * 1.125} aria-hidden="true" focusable="false">
      <rect x="7" y="8" width="66" height="72" rx="4" fill="var(--surface)" stroke="var(--line)" strokeWidth="3" />
      <rect x="13" y="14" width="54" height="48" fill={found ? glow : "var(--surface-2)"} opacity={found ? 0.28 : 0.6} />
      <g stroke={glow} strokeWidth="2.5" strokeLinecap="round">
        {rays.map((deg) => (
          <line key={deg} x1="40" y1="38" x2="40" y2="18" transform={`rotate(${deg} 40 38)`} />
        ))}
      </g>
      <circle cx="40" cy="38" r="9" fill={glow} stroke="var(--line)" strokeWidth="2.5" />
      <circle cx="40" cy="38" r="3" fill={found ? "var(--surface)" : "var(--line)"} />
      <path d="M30 54h20" stroke={ink} strokeWidth="3" strokeLinecap="round" />
      <path d="M34 61h12" stroke={ink} strokeWidth="3" strokeLinecap="round" />
      {!found && (
        <text x="40" y="88" textAnchor="middle" fontSize="10" fill="var(--muted)" fontWeight="900">
          ?
        </text>
      )}
    </svg>
  );
}
