import type { Companion } from "@/content/types";

export default function CompanionArt({
  companion,
  found,
  size = 72,
}: {
  companion: Companion;
  found: boolean;
  size?: number;
}) {
  const c = found ? companion.color : "var(--line)";
  const eye = found ? "#20243a" : "var(--muted)";
  return (
    <svg viewBox="0 0 80 70" width={size} height={size * 0.875} aria-hidden="true" focusable="false">
      {companion.kind === "fox" && (
        <>
          <path d="m18 20 8 15-10 3Z" fill={c} />
          <path d="m62 20-8 15 10 3Z" fill={c} />
        </>
      )}
      {companion.kind === "rabbit" && (
        <>
          <ellipse cx="29" cy="13" rx="6" ry="15" fill={c} />
          <ellipse cx="51" cy="13" rx="6" ry="15" fill={c} />
        </>
      )}
      {companion.kind === "owl" && (
        <>
          <path d="m20 22-4-10 12 6ZM60 22l4-10-12 6Z" fill={c} />
        </>
      )}
      {companion.kind === "deer" && (
        <>
          <path d="M28 22 20 8M24 14l10-4M52 22l8-14M56 14l-10-4" stroke={c} strokeWidth="4" fill="none" />
        </>
      )}
      {companion.kind === "turtle" && <ellipse cx="40" cy="45" rx="27" ry="18" fill={c} opacity="0.6" />}
      <ellipse cx="40" cy="42" rx={companion.kind === "whale" ? 29 : 22} ry={companion.kind === "whale" ? 16 : 20} fill={c} />
      {companion.kind === "whale" && <path d="M66 42 78 30v26Z" fill={c} />}
      <circle cx="32" cy="39" r="2.6" fill={eye} />
      <circle cx="48" cy="39" r="2.6" fill={eye} />
      {companion.kind === "cat" && <path d="M34 48q6 5 12 0" stroke={eye} strokeWidth="2" fill="none" />}
      {!found && (
        <text x="40" y="69" textAnchor="middle" fontSize="9" fill="var(--muted)" fontWeight="800">
          ?
        </text>
      )}
    </svg>
  );
}
