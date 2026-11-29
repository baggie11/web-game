"use client";

import { useRouter } from "next/navigation";
import { districts } from "@/content/districts";
import {
  districtProgress,
  isDistrictRevealed,
  lighthouseStatus,
  type ProgressSnapshot,
} from "@/lib/progress";
import Icon from "./Icons";

export default function TownMap({ progress }: { progress: ProgressSnapshot }) {
  const router = useRouter();
  const light = lighthouseStatus(progress);
  const dark = districts.filter((d) => !isDistrictRevealed(progress, d.slug));

  return (
    <div className="relative w-full overflow-hidden border-4 border-[var(--line)] bg-[#00b4d8] shadow-[8px_8px_0_var(--line)]">
      <div className="relative aspect-[10/7] w-full">
        <svg
          viewBox="0 0 1000 700"
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
          focusable="false"
          preserveAspectRatio="xMidYMid slice"
        >
          <rect width="1000" height="700" fill="#00b4d8" />
          <g stroke="#b8f3ff" strokeOpacity="0.8" strokeWidth="6" fill="none">
            <path d="M0 60q25-14 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0" />
            <path d="M0 640q25-14 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0 50 0" />
          </g>

          {/* Island */}
          <path
            d="M78 322C58 226 150 118 280 92c94-19 129 32 224 22 102-11 161-55 260-8 96 45 160 139 143 238-16 92-90 114-160 162-83 57-170 105-291 96-124-9-220-66-283-133-53-56-80-105-95-147Z"
            fill="#ffe066"
            stroke="#121212"
            strokeWidth="10"
          />
          <path
            d="M110 320c8-80 86-170 190-190 80-16 130 28 214 20 96-9 150-48 232-4 78 42 131 124 116 204-14 76-77 96-140 140-72 50-148 89-250 82-106-8-190-59-244-116-44-47-74-89-84-136Z"
            fill="#a3e635"
          />

          {/* Hills */}
          <g opacity="0.95">
            <ellipse cx="250" cy="180" rx="100" ry="48" fill="#7ed957" />
            <ellipse cx="330" cy="160" rx="72" ry="38" fill="#4cc9a0" />
            <ellipse cx="640" cy="210" rx="120" ry="52" fill="#7ed957" />
            <ellipse cx="740" cy="195" rx="78" ry="40" fill="#4cc9a0" />
            <path d="M420 470q70-62 140 0Z" fill="#7ed957" />
          </g>

          {/* Paths between districts */}
          <g stroke="#121212" strokeWidth="16" strokeLinecap="round" fill="none" strokeDasharray="2 26">
            <path d="M192 155 495 142 817 198" />
            <path d="M185 372 495 335 817 198" />
            <path d="M185 372 220 563 485 540" />
            <path d="M485 142 495 335 485 540" />
            <path d="M485 540 817 515" />
            <path d="M817 515 817 198" />
            <path d="M495 335 817 515" />
          </g>

          {/* Trees and details */}
          <g className="bob">
            {[
              [60, 400], [90, 440], [300, 250], [350, 620], [620, 320], [900, 380], [930, 420],
            ].map(([x, y], i) => (
              <g key={i} transform={`translate(${x} ${y})`}>
                <rect x="-4" y="0" width="8" height="18" fill="#8b4513" />
                <circle cy="-6" r="16" fill="#00c9a7" />
                <circle cx="-10" cy="2" r="11" fill="#7ed957" />
                <circle cx="10" cy="2" r="11" fill="#ff2e88" />
              </g>
            ))}
          </g>

          {/* The lighthouse and its beam */}
          <g transform="translate(865 335)">
            {light.beamLit && (
              <g opacity="0.9">
                <path d="M0 -30 L-330 -120 L-330 40 Z" fill="#ffe066" opacity="0.55" />
                <path d="M0 -30 L120 -180 L230 -180 Z" fill="#ffe066" opacity="0.55" />
              </g>
            )}
            <path d="M-16 42 -10 -14h20l6 56Z" fill={light.stageIndex >= 1 ? "#fffbe6" : "#9aa0a6"} stroke="#121212" strokeWidth="4" />
            <rect x="-14" y="-30" width="28" height="16" fill={light.stageIndex >= 1 ? "#ff4d00" : "#6f7479"} stroke="#121212" strokeWidth="4" />
            <circle cy="-22" r={light.stageIndex >= 1 ? 9 : 5} fill={light.stageIndex >= 1 ? "#ffe066" : "#5c6270"} stroke="#121212" strokeWidth="3" />
          </g>

          {/* Clouds */}
          <g fill="#ffffff" opacity="0.92">
            <ellipse cx="120" cy="70" rx="52" ry="20" />
            <ellipse cx="155" cy="62" rx="36" ry="16" />
            <ellipse cx="860" cy="90" rx="58" ry="22" />
            <ellipse cx="900" cy="82" rx="40" ry="16" />
          </g>
          <g transform="translate(255 570)">
            <rect x="-20" y="-16" width="40" height="30" fill="#fff3d8" stroke="#121212" strokeWidth="4" />
            <path d="M-26-16 0-38 26-16Z" fill="#ff4d00" stroke="#121212" strokeWidth="4" />
          </g>

          {/* Dark districts */}
          {dark.map((d) => (
            <g key={d.slug}>
              <rect
                x={d.map.x - 8}
                y={d.map.y - 8}
                width={d.map.w + 16}
                height={d.map.h + 16}
                fill="#0b1024"
                opacity="0.86"
                stroke="#121212"
                strokeWidth="6"
              />
              <text
                x={d.map.x + d.map.w / 2}
                y={d.map.y + d.map.h / 2}
                textAnchor="middle"
                fontSize="54"
                fontWeight="900"
                fill="#ffe066"
              >
                ?
              </text>
            </g>
          ))}
        </svg>

        {districts.map((d) => {
          const revealed = !dark.some((hidden) => hidden.slug === d.slug);
          const p = districtProgress(progress, d.slug);
          const left = ((d.map.x + d.map.w / 2) / 1000) * 100;
          const top = ((d.map.y + d.map.h / 2) / 700) * 100;
          return (
            <button
              key={d.slug}
              type="button"
              onClick={() => revealed && router.push(`/district/${d.slug}`)}
              aria-disabled={!revealed}
              aria-label={
                revealed
                  ? `${d.name}. ${p.done} of ${p.total} activities complete. ${p.percent}% complete.`
                  : `In the darkBeam stage. ${d.name} is revealed when the lighthouse beam is lit.`
              }
              className={`group absolute z-10 flex min-h-12 min-w-12 -translate-x-1/2 -translate-y-1/2 flex-col items-center border-[3px] border-[var(--line)] px-2 py-1 text-center shadow-[0_4px_0_var(--line)] transition ${
                revealed
                  ? "bg-[var(--surface)] hover:-translate-y-[calc(50%+3px)] hover:scale-105"
                  : "bg-[#0b1024] text-[#fffbe6]"
              }`}
              style={{ left: `${left}%`, top: `${top}%`, width: "clamp(78px, 15vw, 132px)" }}
            >
              <span
                className="grid h-8 w-8 place-items-center"
                style={{ background: revealed ? d.color : "#1b2340", color: revealed ? "#121212" : "#ffe066" }}
              >
                <Icon name={revealed ? d.icon : "lock"} size={22} />
              </span>
              <span className="mt-0.5 font-display text-[11px] font-bold leading-tight sm:text-xs">
                {revealed ? d.name : "In the dark"}
              </span>
              {revealed ? (
                <span className="progress-track mt-1 h-2 w-full">
                  <span className="progress-fill block h-full" style={{ width: `${p.percent}%` }} />
                </span>
              ) : (
                <span className="mt-1 text-[10px] font-bold">Beam stage</span>
              )}
              {revealed && <span className="sr-only">{p.percent}% complete</span>}
            </button>
          );
        })}
      </div>
      <p className="sr-only">
        Illustrated map of Wellbeing Town with eight districts. Lit districts have buttons to
        travel there. Darker districts appear when the lighthouse beam stage is reached.
      </p>
    </div>
  );
}
