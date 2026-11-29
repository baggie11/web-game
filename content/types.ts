/**
 * Shared, typed content contracts for Little Steps.
 * Writers can add quests, districts, collectibles and mini-game data here
 * without touching any React component.
 */

export type DistrictSlug =
  | "garden-grove"
  | "campus-hill"
  | "chat-corner"
  | "night-harbor"
  | "mind-gym"
  | "family-lane"
  | "helpers-hall"
  | "reflection-tower";

export type FeedbackKind = "supportive" | "could-be-more-supportive" | "tricky";

export type Expression = "neutral" | "curious" | "relieved" | "thoughtful";

export type PortraitKey =
  | "amara"
  | "ben"
  | "cherry"
  | "dev"
  | "eli"
  | "fatima"
  | "grace"
  | "harun"
  | "imani"
  | "jonah"
  | "kai"
  | "lucia"
  | "maya"
  | "noah"
  | "olive"
  | "priya"
  | "quinn"
  | "rosa"
  | "sam"
  | "tariq"
  | "uma"
  | "vic"
  | "willow"
  | "xavier"
  | "yara"
  | "zoe";

export interface DialogueFeedback {
  /** Label describes the choice, never the player or a character. */
  kind: FeedbackKind;
  /** 1–3 plain-language sentences. No diagnosis, score or labels for people. */
  explanation: string;
}

export interface DialogueOption {
  id: string;
  text: string;
  feedback: DialogueFeedback;
  /** If set, the story continues at this beat instead of the next one in the array. */
  nextBeatId?: string;
  /** Reserved for future safety routing UI; not currently displayed. */
  routeToSupport?: boolean;
}

export interface DialogueBeat {
  id: string;
  speaker: string;
  expression?: Expression;
  text: string;
  /** 3–4 options. Rendered in a rotated/shuffled order at runtime. */
  options: DialogueOption[];
}

export interface EducatorNotes {
  learningGoals: string[];
  discussionQuestions: string[];
  facilitationTips?: string[];
}

export interface QuestCharacter {
  name: string;
  age: number;
  background: string;
  /** A short arc — what the character is navigating in this quest. */
  arc: string;
  pronouns?: string;
  portrait: PortraitKey;
}

export interface Quest {
  id: string;
  district: DistrictSlug;
  title: string;
  summary: string;
  character: QuestCharacter;
  beats: DialogueBeat[];
  learningGoal: string;
  educatorNotes: EducatorNotes;
  /** Light note added to the collection when this quest is completed. */
  noteId?: string;
  estimatedMinutes: number;
  tags?: string[];
  /** True when the quest touches safety / hopelessness and must route to support. */
  safetyTopic?: boolean;
}

export interface District {
  slug: DistrictSlug;
  name: string;
  tagline: string;
  theme: string;
  description: string;
  color: string;
  accent: string;
  /** SVG-friendly position on the 1000x700 map viewBox. */
  map: { x: number; y: number; w: number; h: number };
  icon: "sprout" | "book" | "chat" | "moon" | "spark" | "home" | "heart" | "tower";
  /** Companion awarded when every quest in this district is complete. */
  companionId: string;
  /** Mini-games that count toward this district's stamp. */
  minigameIds: string[];
  /** Hidden until the lighthouse beam reaches this stage. Undefined = visible from the start. */
  revealAtStage?: string;
}

export interface LightNote {
  id: string;
  name: string;
  /** Short description of the skill this note represents. */
  description: string;
  district: DistrictSlug;
  color: string;
  shape: "leaf" | "bloom" | "fern" | "succulent" | "flower" | "berry";
}

export interface Companion {
  id: string;
  name: string;
  description: string;
  district: DistrictSlug;
  color: string;
  kind: "fox" | "owl" | "rabbit" | "whale" | "turtle" | "cat" | "deer" | "frog";
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon:
    | "star"
    | "leaf"
    | "sprout"
    | "compass"
    | "shield"
    | "sun"
    | "moon"
    | "heart"
    | "map"
    | "book"
    | "chat"
    | "spark"
    | "home"
    | "tower";
}

export interface ToolkitTip {
  id: string;
  title: string;
  body: string;
  category: "check-in" | "reset" | "help" | "boundaries" | "others" | "routines";
  /** Which quest ids unlock this tip. Empty means available from the start. */
  unlockedBy: string[];
  minutes?: number;
}

export interface MiniGameEducatorNotes extends EducatorNotes {}

export interface MiniGameDefinition {
  id: string;
  slug: string;
  title: string;
  district: DistrictSlug;
  description: string;
  learningGoal: string;
  duration: string;
  educatorNotes: MiniGameEducatorNotes;
}

export interface RegionResource {
  id: string;
  name: string;
  /** Plain text only. Team must verify before release. */
  detail: string;
  kind: "trusted-adult" | "school" | "helpline" | "emergency" | "online";
  /** Only for emergency kind; rendered from region config, never hardcoded in a component. */
  number?: string;
  url?: string;
  availability?: string;
}

export interface RegionConfig {
  id: string;
  name: string;
  /** ISO date (YYYY-MM-DD). Displayed with a "check locally" note. */
  lastVerified: string;
  verifiedBy: string;
  note: string;
  emergencyNumber: string;
  resources: RegionResource[];
}

/** Persisted player progress. Never stores a mental-health score or rating. */
export interface PlayerProfile {
  name: string;
  avatarId: string;
  onboarded: boolean;
  tutorialSeen: boolean;
}

export interface QuestRecord {
  completedAt: number;
  /** Ids of choices the player made — learning history, not a score. */
  choiceIds: string[];
}

export interface JournalEntry {
  id: string;
  createdAt: number;
  text: string;
  /** Optional data URL from the drawing canvas. Stored locally only. */
  drawing?: string;
  moodWord?: string;
}

export interface Settings {
  theme: "light" | "dark" | "system";
  sound: boolean;
  dyslexiaFriendly: boolean;
  largeText: boolean;
  reduceMotion: boolean;
  regionId: string;
}
