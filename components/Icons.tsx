import type { District, Badge } from "@/content/types";

type IconName = District["icon"] | Badge["icon"] | "arrow" | "check" | "lock" | "sound" | "mute";

const paths: Record<IconName, React.ReactNode> = {
  sprout: (
    <>
      <path d="M24 41V23" />
      <path d="M24 27C15 27 10 22 10 14c8 0 14 4 14 13Z" />
      <path d="M24 31c9 0 14-5 14-13-8 0-14 4-14 13Z" />
    </>
  ),
  book: (
    <>
      <path d="M8 12c7-2 12-1 16 2 4-3 9-4 16-2v24c-7-2-12-1-16 2-4-3-9-4-16-2V12Z" />
      <path d="M24 14v24" />
    </>
  ),
  chat: (
    <>
      <path d="M8 11h32v21H20l-8 7v-7H8V11Z" />
      <path d="M16 19h16M16 25h10" />
    </>
  ),
  moon: <path d="M31 8a16 16 0 1 0 9 27A17 17 0 0 1 31 8Z" />,
  spark: (
    <>
      <path d="m24 6 4 12 12 4-12 4-4 12-4-12-12-4 12-4 4-12Z" />
      <path d="M39 8v7M35.5 11.5h7" />
    </>
  ),
  home: (
    <>
      <path d="m7 23 17-14 17 14" />
      <path d="M12 21v18h24V21" />
      <path d="M20 39V28h8v11" />
    </>
  ),
  heart: <path d="M24 40C12 32 6 26 6 18a9 9 0 0 1 18-3 9 9 0 0 1 18 3c0 8-6 14-18 22Z" />,
  tower: (
    <>
      <path d="M16 41V15h16v26" />
      <path d="M13 15h22l-3-8H16l-3 8Z" />
      <path d="M21 41V30h6v11M20 23h8" />
    </>
  ),
  star: <path d="m24 5 5.5 12 13 1.5-9.8 8.7 2.9 12.8L24 33l-11.6 7 2.9-12.8-9.8-8.7L19 17 24 5Z" />,
  leaf: (
    <>
      <path d="M40 8C18 8 8 17 8 30c0 5 3 8 8 8 13 0 22-12 24-30Z" />
      <path d="M10 39c6-11 14-18 24-23" />
    </>
  ),
  compass: (
    <>
      <circle cx="24" cy="24" r="16" />
      <path d="m30 18-4 8-8 4 4-8 8-4Z" />
    </>
  ),
  shield: <path d="M24 5 40 11v12c0 10-7 16-16 20-9-4-16-10-16-20V11L24 5Z" />,
  sun: (
    <>
      <circle cx="24" cy="24" r="9" />
      <path d="M24 4v6M24 38v6M4 24h6M38 24h6M10 10l4 4M34 34l4 4M38 10l-4 4M14 34l-4 4" />
    </>
  ),
  map: (
    <>
      <path d="m6 12 12-4 12 4 12-4v28l-12 4-12-4-12 4V12Z" />
      <path d="M18 8v28M30 12v28" />
    </>
  ),
  arrow: <path d="M8 24h30m-10-10 10 10-10 10" />,
  check: <path d="m8 24 11 11L40 13" />,
  lock: (
    <>
      <rect x="10" y="21" width="28" height="19" rx="5" />
      <path d="M16 21v-6a8 8 0 0 1 16 0v6" />
    </>
  ),
  sound: (
    <>
      <path d="M8 19h7l9-7v24l-9-7H8V19Z" />
      <path d="M29 18c4 3 4 9 0 12M34 14c7 5 7 15 0 20" />
    </>
  ),
  mute: (
    <>
      <path d="M8 19h7l9-7v24l-9-7H8V19Z" />
      <path d="m30 19 10 10M40 19 30 29" />
    </>
  ),
};

export default function Icon({
  name,
  size = 32,
  className = "",
}: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 48 48"
      width={size}
      height={size}
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths[name]}
    </svg>
  );
}
