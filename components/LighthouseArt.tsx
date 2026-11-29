export default function LighthouseArt({
  stageIndex,
  className = "",
}: {
  /** -1 before the first repair, 0–4 for the five stages. */
  stageIndex: number;
  className?: string;
}) {
  const scaffolding = stageIndex === 0;
  const towerReady = stageIndex >= 1;
  const lamp = stageIndex >= 1;
  const lens = stageIndex >= 2;
  const beam = stageIndex >= 3;
  const finale = stageIndex >= 4;
  const tower = towerReady ? "#fffbe6" : "#9aa0a6";
  const stripe = towerReady ? "#ff4d00" : "#6f7479";
  const light = lamp ? (finale ? "#ffe066" : "#ffd60a") : "transparent";

  return (
    <svg
      viewBox="0 0 240 300"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <rect x="0" y="0" width="240" height="300" fill={finale ? "#17133a" : "#20305c"} />
      <g fill="#fff">
        <circle cx="28" cy="38" r="3" />
        <circle cx="62" cy="22" r="2" />
        <circle cx="198" cy="46" r="3" />
        <circle cx="215" cy="20" r="2" />
        {finale && (
          <>
            <circle cx="90" cy="30" r="4" />
            <circle cx="150" cy="18" r="3" />
            <circle cx="178" cy="70" r="2" />
            <circle cx="44" cy="82" r="2" />
          </>
        )}
      </g>

      {beam && (
        <g opacity={finale ? 0.95 : 0.75}>
          <path d="M120 92 L-10 40 L-10 150 Z" fill="#ffe066" />
          <path d="M120 92 L250 40 L250 150 Z" fill="#ffe066" />
          {finale && <circle cx="120" cy="92" r="120" fill="#ffe066" opacity="0.18" />}
        </g>
      )}

      <path d="M0 236q40-18 80 0t80 0 80 0v64H0Z" fill="#00b4d8" />
      <path d="M0 252q40-16 80 0t80 0 80 0v48H0Z" fill="#0096c7" />
      <path d="M76 250q44-34 88 0Z" fill="#2b2b2b" />

      {/* Tower */}
      <path d="M88 248 98 104h44l10 144Z" fill={tower} stroke="#121212" strokeWidth="4" />
      <path d="M91 180h58l2 18H89Z" fill={stripe} />
      <path d="M95 136h50l2 18H93Z" fill={stripe} />
      <path d="M99 104h42l-4-18h-34Z" fill={tower} stroke="#121212" strokeWidth="4" />

      {/* Scaffolding */}
      {scaffolding && (
        <g stroke="#ff8a00" strokeWidth="5" fill="none">
          <path d="M66 252V96M174 252V96M66 120h108M66 180h108M66 240h108" />
          <path d="M66 120l108 60M174 120 66 180M66 180l108 60M174 180 66 240" />
        </g>
      )}
      {towerReady && (
        <g stroke="#121212" strokeWidth="4" fill="none">
          <path d="M92 206h56M94 222h52M96 238h48" />
        </g>
      )}

      {/* Lamp room and lens */}
      <rect x="92" y="70" width="56" height="18" fill={tower} stroke="#121212" strokeWidth="4" />
      <path d="M86 70h68l-8-14H94Z" fill={stripe} stroke="#121212" strokeWidth="4" />
      {lamp && <circle cx="120" cy="92" r="13" fill={light} stroke="#121212" strokeWidth="4" />}
      {lens && (
        <g stroke="#00e5b0" strokeWidth="4" fill="none">
          <circle cx="120" cy="92" r="20" />
          <path d="M120 72v40M100 92h40" />
        </g>
      )}
      {!lamp && (
        <circle cx="120" cy="92" r="10" fill="#5c6270" stroke="#121212" strokeWidth="4" />
      )}
    </svg>
  );
}
