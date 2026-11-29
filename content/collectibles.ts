import type { Badge, Companion, LightNote } from "./types";

/**
 * 24 light notes (one per quest), 12 companions and theme/milestone badges.
 * Notes are a record of stories visited; the lighthouse is repaired by
 * supportive choices. Silhouettes are rendered for ids not found yet.
 */
export const notes: LightNote[] = [
  // Garden Grove
  { id: "note-garden-grove-1", name: "First Little Step", description: "Starting small counts. A tiny step is still a step.", district: "garden-grove", color: "#a3e635", shape: "fern" },
  { id: "note-garden-grove-2", name: "Pause Before Sending", description: "A short pause gives you a moment to choose your words.", district: "garden-grove", color: "#ffd60a", shape: "bloom" },
  { id: "note-garden-grove-3", name: "Kind Word", description: "A kind word can travel further than you think.", district: "garden-grove", color: "#ff4d8d", shape: "flower" },
  // Campus Hill
  { id: "note-campus-hill-1", name: "One Thing At A Time", description: "Breaking a big task into one next move makes it startable.", district: "campus-hill", color: "#ff8a00", shape: "leaf" },
  { id: "note-campus-hill-2", name: "Ask For Time", description: "Asking for an extension early is a skill, not a failure.", district: "campus-hill", color: "#7cff6b", shape: "fern" },
  { id: "note-campus-hill-3", name: "Own Lane", description: "Comparing your Chapter 3 to someone's highlight reel misses the page you're on.", district: "campus-hill", color: "#c77dff", shape: "flower" },
  // Chat Corner
  { id: "note-chat-corner-1", name: "Tone Check", description: "Checking how something might land before you send it.", district: "chat-corner", color: "#7a5cff", shape: "leaf" },
  { id: "note-chat-corner-2", name: "Signal Spotter", description: "Noticing a message that might mean someone needs a hand.", district: "chat-corner", color: "#00d4b8", shape: "fern" },
  { id: "note-chat-corner-3", name: "Step Away", description: "You can leave a chat that's turning nasty.", district: "chat-corner", color: "#ffb703", shape: "succulent" },
  // Night Harbor
  { id: "note-night-harbor-1", name: "Wind-Down Rhythm", description: "A regular wind-down tells your body it's safe to slow down.", district: "night-harbor", color: "#4cc9f0", shape: "fern" },
  { id: "note-night-harbor-2", name: "Screen Down", description: "Putting the phone down earlier can make tomorrow feel easier.", district: "night-harbor", color: "#48cae4", shape: "flower" },
  { id: "note-night-harbor-3", name: "Rest Is Needed", description: "Rest is something you need, not something you have to earn.", district: "night-harbor", color: "#00b4d8", shape: "leaf" },
  // Mind Gym
  { id: "note-mind-gym-1", name: "Box Breath", description: "A slow, steady breath you can take anywhere.", district: "mind-gym", color: "#ff4d8d", shape: "bloom" },
  { id: "note-mind-gym-2", name: "Five Things", description: "Noticing five things you can see brings attention back to right now.", district: "mind-gym", color: "#a3e635", shape: "fern" },
  { id: "note-mind-gym-3", name: "Thought, Not Fact", description: "A thought is a thought, not a fact you have to obey.", district: "mind-gym", color: "#ffd60a", shape: "leaf" },
  // Family Lane
  { id: "note-family-lane-1", name: "Reflect Back", description: "Reflecting what you heard can turn a row into a conversation.", district: "family-lane", color: "#ff8a00", shape: "bloom" },
  { id: "note-family-lane-2", name: "Firm And Kind", description: "A boundary can be firm and kind at the same time.", district: "family-lane", color: "#00c9a7", shape: "fern" },
  { id: "note-family-lane-3", name: "Specific Ask", description: "Asking for a specific kind of help is easier than hoping someone guesses.", district: "family-lane", color: "#ff4d8d", shape: "berry" },
  // Helpers' Hall
  { id: "note-helpers-hall-1", name: "Open Door", description: "Listening first is often more useful than fixing.", district: "helpers-hall", color: "#00e5b0", shape: "leaf" },
  { id: "note-helpers-hall-2", name: "Pass It On", description: "Knowing when to bring in a trusted adult is part of helping.", district: "helpers-hall", color: "#4cc9f0", shape: "fern" },
  { id: "note-helpers-hall-3", name: "Own Oxygen", description: "You still matter while you're looking after someone else.", district: "helpers-hall", color: "#ffd60a", shape: "flower" },
  // Reflection Tower
  { id: "note-reflection-tower-1", name: "Plain Words", description: "Mental health is something everybody has, like physical health.", district: "reflection-tower", color: "#c77dff", shape: "leaf" },
  { id: "note-reflection-tower-2", name: "Stigma Shield", description: "Language shapes whether someone feels safe asking for help.", district: "reflection-tower", color: "#7a5cff", shape: "fern" },
  { id: "note-reflection-tower-3", name: "Extra Help", description: "Getting extra support is a sensible move, not an overreaction.", district: "reflection-tower", color: "#80ed99", shape: "fern" },
];

export const companions: Companion[] = [
  { id: "comp-garden-fox", name: "Pip the Fox", description: "Keeps the harbour gate open for anyone new.", district: "garden-grove", color: "#ff8a00", kind: "fox" },
  { id: "comp-campus-owl", name: "Ollie the Owl", description: "Reminds you that one page at a time is a plan.", district: "campus-hill", color: "#c77dff", kind: "owl" },
  { id: "comp-chat-rabbit", name: "Bibi the Rabbit", description: "Reads the room — and the group chat — twice.", district: "chat-corner", color: "#ff4d8d", kind: "rabbit" },
  { id: "comp-harbor-whale", name: "Milo the Whale", description: "Slows the harbour down when the screens go bright.", district: "night-harbor", color: "#4cc9f0", kind: "whale" },
  { id: "comp-gym-turtle", name: "T Terry the Turtle", description: "Never rushed, always arrives.", district: "mind-gym", color: "#00b4d8", kind: "turtle" },
  { id: "comp-family-cat", name: "Socks the Cat", description: "Expert in leaving a room politely when it gets loud.", district: "family-lane", color: "#ffb703", kind: "cat" },
  { id: "comp-helpers-deer", name: "Fern the Deer", description: "Knows when to listen, when to ask, and when to fetch help.", district: "helpers-hall", color: "#80ed99", kind: "deer" },
  { id: "comp-reflection-frog", name: "Quill the Frog", description: "Asks the big questions from the top step of the tower.", district: "reflection-tower", color: "#7a5cff", kind: "frog" },
  // Bonus companions unlocked by exploration and lighthouse milestones.
  { id: "comp-bonus-pipkin", name: "Pipkin the Fox", description: "Turns up after five stories and trots along beside you.", district: "garden-grove", color: "#ffab00", kind: "fox" },
  { id: "comp-bonus-lantern", name: "Lantern the Owl", description: "Arrives when you've tried every skill game on the island.", district: "night-harbor", color: "#ffd60a", kind: "owl" },
  { id: "comp-bonus-moss", name: "Moss the Turtle", description: "Joins the crew once ten light notes are found.", district: "mind-gym", color: "#00c9a7", kind: "turtle" },
  { id: "comp-bonus-island", name: "Bubble the Whale", description: "Circles the whole island after the map is fully explored.", district: "reflection-tower", color: "#48cae4", kind: "whale" },
];

export const badges: Badge[] = [
  { id: "badge-first-quest", name: "First Footstep", description: "Finished your first quest.", icon: "star" },
  { id: "badge-first-light", name: "First Repair", description: "Made the first supportive choice in a story.", icon: "spark" },
  { id: "badge-five-quests", name: "Trail Walker", description: "Finished five quests.", icon: "compass" },
  { id: "badge-grove", name: "Grove Guardian", description: "All of Garden Grove.", icon: "sprout" },
  { id: "badge-campus", name: "Hill Climber", description: "All of Campus Hill.", icon: "book" },
  { id: "badge-chat", name: "Message Reader", description: "All of Chat Corner.", icon: "chat" },
  { id: "badge-harbor", name: "Night Owl (the good kind)", description: "All of Night Harbor.", icon: "moon" },
  { id: "badge-gym", name: "Move Maker", description: "All of Mind Gym.", icon: "spark" },
  { id: "badge-family", name: "Lane Listener", description: "All of Family Lane.", icon: "home" },
  { id: "badge-helpers", name: "Helper's Helper", description: "All of Helpers' Hall.", icon: "heart" },
  { id: "badge-tower", name: "Tower Thinker", description: "All of Reflection Tower.", icon: "tower" },
  { id: "badge-beam", name: "Beam Keeper", description: "Lit the beam and opened the far districts.", icon: "sun" },
  { id: "badge-finale", name: "Full Night", description: "Completed the lighthouse's full-night finale.", icon: "star" },
  { id: "badge-full-map", name: "Full Map Explored", description: "Every quest and mini-game on the island.", icon: "map" },
  { id: "badge-collector", name: "Signal Collector", description: "Found ten different light notes.", icon: "shield" },
  { id: "badge-ten-quests", name: "Island Explorer", description: "Finished ten quests.", icon: "compass" },
];

export const noteById = (id: string) => notes.find((n) => n.id === id);
export const companionById = (id: string) => companions.find((c) => c.id === id);
export const badgeById = (id: string) => badges.find((b) => b.id === id);
