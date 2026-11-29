import type { District, DistrictSlug } from "./types";

export const districts: District[] = [
  {
    slug: "garden-grove",
    name: "Garden Grove",
    tagline: "Start here. Take one small step.",
    theme: "Home base, light notes and small wins",
    description:
      "Your own patch of the island. Meet the harbour crew, pick up a few tricks, and get the old lighthouse ready before you head out.",
    color: "#a3e635",
    accent: "#d9ff73",
    map: { x: 390, y: 470, w: 190, h: 140 },
    icon: "sprout",
    companionId: "comp-garden-fox",
    minigameIds: ["grounding-521", "kindness-cards"],
  },
  {
    slug: "campus-hill",
    name: "Campus Hill",
    tagline: "Big deadlines, small steps",
    theme: "School pressure, exams, comparison and asking for help",
    description:
      "The bell rings up here. Everyone seems to be moving faster — until you find out what's actually going on.",
    color: "#ff8a00",
    accent: "#ffc266",
    map: { x: 100, y: 85, w: 185, h: 140 },
    icon: "book",
    companionId: "comp-campus-owl",
    minigameIds: ["thought-flip", "boundary-builder"],
  },
  {
    slug: "chat-corner",
    name: "Chat Corner",
    tagline: "Read between the lines",
    theme: "Group chats, tone, online harassment and checking in",
    description:
      "A place where words travel fast. Learn what a message can mean, and when a joke stops being a joke.",
    color: "#7a5cff",
    accent: "#c4b4ff",
    map: { x: 95, y: 305, w: 180, h: 135 },
    icon: "chat",
    companionId: "comp-chat-rabbit",
    minigameIds: ["spot-the-signal"],
  },
  {
    slug: "night-harbor",
    name: "Night Harbor",
    tagline: "Rest is a superpower",
    theme: "Sleep, screens at night and wind-down routines",
    description:
      "The island slows down here. Boats bob, lights dim, and there's more than one way to get a decent night.",
    color: "#4cc9f0",
    accent: "#a8e9ff",
    map: { x: 720, y: 445, w: 195, h: 140 },
    icon: "moon",
    companionId: "comp-harbor-whale",
    minigameIds: ["wind-down-sequencer", "box-breathing"],
    revealAtStage: "beam",
  },
  {
    slug: "mind-gym",
    name: "Mind Gym",
    tagline: "Practise the moves",
    theme: "Coping skills, grounding, reframing and movement",
    description:
      "No treadmill in sight. This is where you try out small moves you can take anywhere — a breath, a pause, a different angle.",
    color: "#ff2e88",
    accent: "#ff9ecb",
    map: { x: 405, y: 75, w: 180, h: 135 },
    icon: "spark",
    companionId: "comp-gym-turtle",
    minigameIds: ["box-breathing", "grounding-521"],
  },
  {
    slug: "family-lane",
    name: "Family Lane",
    tagline: "Home is complicated",
    theme: "Family conflict, feeling unheard and boundaries",
    description:
      "Front doors, kitchen tables and the conversations that get stuck. Find words for what you need without starting a fight.",
    color: "#ffb703",
    accent: "#ffe08a",
    map: { x: 130, y: 500, w: 180, h: 125 },
    icon: "home",
    companionId: "comp-family-cat",
    minigameIds: ["boundary-builder"],
  },
  {
    slug: "helpers-hall",
    name: "Helpers' Hall",
    tagline: "Care without burning out",
    theme: "Supporting others, right help and self-care while helping",
    description:
      "A big hall with a bigger table. Everyone wants to help — the trick is knowing what actually helps, and when to pass it on.",
    color: "#00c9a7",
    accent: "#9df7e5",
    map: { x: 720, y: 130, w: 195, h: 135 },
    icon: "heart",
    companionId: "comp-helpers-deer",
    minigameIds: ["help-map"],
    revealAtStage: "beam",
  },
  {
    slug: "reflection-tower",
    name: "Reflection Tower",
    tagline: "Words that make sense",
    theme: "Mental health literacy, stigma and when to get extra help",
    description:
      "Climb the tower for the big picture: what 'mental health' even means, why normal ups and downs aren't a flaw, and when extra support is worth asking for.",
    color: "#b15cff",
    accent: "#dfb8ff",
    map: { x: 405, y: 265, w: 180, h: 140 },
    icon: "tower",
    companionId: "comp-reflection-frog",
    minigameIds: ["feeling-fishing", "thought-flip"],
    revealAtStage: "beam",
  },
];

export const districtBySlug = (slug: DistrictSlug): District =>
  districts.find((d) => d.slug === slug) ?? districts[0];

export const districtSlugs = districts.map((d) => d.slug);
