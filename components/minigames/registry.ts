"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import type { MiniGameProps } from "./types";

/** Lazy-loaded so the initial bundle stays small. */
export const gameRegistry: Record<string, ComponentType<MiniGameProps>> = {
  "box-breathing": dynamic(() => import("./BoxBreathing"), { ssr: false }),
  "feeling-fishing": dynamic(() => import("./FeelingFishing"), { ssr: false }),
  "thought-flip": dynamic(() => import("./ThoughtFlip"), { ssr: false }),
  "wind-down-sequencer": dynamic(() => import("./WindDownSequencer"), { ssr: false }),
  "spot-the-signal": dynamic(() => import("./SpotTheSignal"), { ssr: false }),
  "help-map": dynamic(() => import("./HelpMap"), { ssr: false }),
  "boundary-builder": dynamic(() => import("./BoundaryBuilder"), { ssr: false }),
  "kindness-cards": dynamic(() => import("./KindnessCards"), { ssr: false }),
  "grounding-521": dynamic(() => import("./Grounding521"), { ssr: false }),
};
