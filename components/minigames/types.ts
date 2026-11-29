export interface MiniGameProps {
  /** Call once the player has finished a round. `detail` is a short text summary only. */
  onComplete: (detail?: string) => void;
  onExit: () => void;
}

export const gameFeedbackLabel = (kind: "supportive" | "could-be-more-supportive" | "tricky") =>
  kind === "supportive"
    ? "Supportive"
    : kind === "could-be-more-supportive"
      ? "Could be more supportive"
      : "A tricky one";
