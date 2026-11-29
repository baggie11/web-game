import type { Expression, PortraitKey } from "@/content/types";

const palette: [string, string][] = [
  ["#f0b98e", "#3a2a26"], ["#c98d62", "#1f1a2b"], ["#f5cfa8", "#8a4b2a"],
  ["#a86f4d", "#20242c"], ["#e7b58c", "#c98b3a"], ["#d59b72", "#2b2020"],
  ["#f2c6a0", "#6b3f2a"], ["#b57a56", "#171a26"], ["#8c5a3c", "#211d30"],
  ["#efc39c", "#4a3327"], ["#d8a67d", "#3d2a1f"], ["#e8b28f", "#7a3f2b"],
  ["#f5d0ae", "#2b2320"], ["#c08a63", "#111827"], ["#edbe94", "#a35a2f"],
  ["#b77b54", "#241c28"], ["#f0c7a2", "#5a3528"], ["#dba77f", "#3a3128"],
  ["#eec29b", "#2e2a3a"], ["#a9714f", "#1c1b21"], ["#f3cba7", "#8a5233"],
  ["#cd946c", "#2a2330"], ["#f1c49c", "#6d422f"], ["#d7a17b", "#33252a"],
  ["#e9bb93", "#4a3a35"], ["#c48e66", "#1d2233"],
];

export default function CharacterPortrait({
  portrait,
  expression = "neutral",
  size = 96,
  className = "",
}: {
  portrait: PortraitKey;
  expression?: Expression;
  size?: number;
  className?: string;
}) {
  const index = portrait.split("").reduce((a, c) => a + c.charCodeAt(0), 0) % palette.length;
  const [skin, hair] = palette[index];
  const mouth =
    expression === "relieved"
      ? "M35 58q5 6 10 0"
      : expression === "thoughtful"
        ? "M36 59h8"
        : expression === "curious"
          ? "M36 58q4 4 8 0"
          : "M36 59h8";

  return (
    <svg
      viewBox="0 0 80 80"
      width={size}
      height={size}
      className={className}
      role="img"
      aria-label={`Illustrated portrait of ${portrait}, ${expression} expression`}
    >
      <circle cx="40" cy="40" r="38" fill="var(--surface-2)" stroke="var(--line)" strokeWidth="3" />
      <path d="M14 78c2-14 12-22 26-22s24 8 26 22Z" fill={hair} />
      <ellipse cx="40" cy="38" rx="21" ry="24" fill={skin} />
      <path d="M18 34c0-14 9-22 22-22s22 8 22 22c-3-6-6-9-10-10-6 4-18 5-26 1-3 2-6 5-8 9Z" fill={hair} />
      <circle cx="32" cy="39" r="2.4" fill="#20243a" />
      <circle cx="48" cy="39" r="2.4" fill="#20243a" />
      {expression === "curious" && <path d="M31 31h7M46 31h7" stroke={hair} strokeWidth="2" />}
      <path d={mouth} stroke="#7a3d3d" strokeWidth="2.4" fill="none" strokeLinecap="round" />
    </svg>
  );
}
