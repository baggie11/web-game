import type { MiniGameDefinition } from "./types";

/**
 * Mini-game metadata lives here; the playable components live in
 * /components/minigames and are lazy-loaded by /minigame/[slug].
 */
export const minigames: MiniGameDefinition[] = [
  {
    id: "box-breathing",
    slug: "box-breathing",
    title: "Box Breathing",
    district: "mind-gym",
    description: "Follow the shape as it grows and shrinks. No timer pressure — just a rhythm to borrow.",
    learningGoal: "Practise a slow, steady breathing pattern that can be used anywhere.",
    duration: "2 min",
    educatorNotes: {
      learningGoals: ["Notice the rhythm of a slow breath", "Have a portable reset students can choose to use"],
      discussionQuestions: ["Where might a slow breath be useful during a school day?", "What did you notice when you followed the shape?"],
      facilitationTips: ["Always optional; students can watch instead of joining in."],
    },
  },
  {
    id: "feeling-fishing",
    slug: "feeling-fishing",
    title: "Feeling Fishing",
    district: "reflection-tower",
    description: "Cast a line and reel in the word that fits the situation. More words = more ways to explain yourself.",
    learningGoal: "Build emotional vocabulary beyond 'good', 'bad' and 'fine'.",
    duration: "3 min",
    educatorNotes: {
      learningGoals: ["Name a feeling with more precision", "See that more than one feeling can fit a situation"],
      discussionQuestions: ["Why might two people pick different words for the same moment?", "Which word surprised you?"],
    },
  },
  {
    id: "thought-flip",
    slug: "thought-flip",
    title: "Thought Flip",
    district: "campus-hill",
    description: "Turn a harsh thought over and see the other side. Cards flip, nothing gets graded.",
    learningGoal: "Notice a harsh thought and try a more balanced version.",
    duration: "3 min",
    educatorNotes: {
      learningGoals: ["Recognise all-or-nothing wording", "Generate a balanced alternative"],
      discussionQuestions: ["What makes the flipped version more balanced?", "Is the first thought always wrong? (No — it's just one angle.)"],
      facilitationTips: ["Avoid presenting reframing as 'positive thinking'."],
    },
  },
  {
    id: "wind-down-sequencer",
    slug: "wind-down-sequencer",
    title: "Wind-Down Sequencer",
    district: "night-harbor",
    description: "Put the bedtime steps in an order that makes sense. Tap instead of drag if that's easier.",
    learningGoal: "Understand how a simple, repeatable routine supports sleep.",
    duration: "3 min",
    educatorNotes: {
      learningGoals: ["Sequence a realistic wind-down", "Recognise that small changes are enough"],
      discussionQuestions: ["Which step would be hardest on a real school night?", "What small version could you actually try?"],
    },
  },
  {
    id: "spot-the-signal",
    slug: "spot-the-signal",
    title: "Spot the Signal",
    district: "chat-corner",
    description: "Tap the phrases in a chat that might mean someone needs support, then see why each one matters.",
    learningGoal: "Notice possible signs in messages and respond with care.",
    duration: "3 min",
    educatorNotes: {
      learningGoals: ["Identify possible support signals in text", "Understand that a signal is a reason to check in, not a diagnosis"],
      discussionQuestions: ["What would you say after noticing one of these?", "Who could you tell if you were worried?"],
      facilitationTips: ["Emphasise curiosity over certainty: we can't know what someone feels from a message."],
    },
  },
  {
    id: "help-map",
    slug: "help-map",
    title: "Help Map",
    district: "helpers-hall",
    description: "Drop each situation onto the right helper and see the thinking behind it.",
    learningGoal: "Match different situations to different kinds of help.",
    duration: "4 min",
    educatorNotes: {
      learningGoals: ["Distinguish friend, teacher, counsellor, GP, family, helpline and emergency help", "Know that it's fine to ask an adult to help you find help"],
      discussionQuestions: ["When would you go to a friend first? When would you go straight to an adult?", "What if the first helper isn't the right one?"],
    },
  },
  {
    id: "boundary-builder",
    slug: "boundary-builder",
    title: "Boundary Builder",
    district: "family-lane",
    description: "Build a fence with a gate: say no kindly, and leave room for a conversation.",
    learningGoal: "Practise a clear, respectful 'no' with an alternative offered.",
    duration: "3 min",
    educatorNotes: {
      learningGoals: ["Separate the boundary from the relationship", "Use short, specific wording"],
      discussionQuestions: ["Why is a gate useful on a fence?", "How does the wording change when the person is a friend vs a family member?"],
    },
  },
  {
    id: "kindness-cards",
    slug: "kindness-cards",
    title: "Kindness Cards",
    district: "garden-grove",
    description: "Pick the reply that would actually land well. Then find out why the others miss.",
    learningGoal: "Compare supportive and unhelpful replies to a peer's message.",
    duration: "3 min",
    educatorNotes: {
      learningGoals: ["Recognise dismissive vs supportive phrasing", "Practise a short check-in reply"],
      discussionQuestions: ["Which reply felt least judgemental, and why?", "What could you add to make it even better?"],
    },
  },
  {
    id: "grounding-521",
    slug: "grounding-521",
    title: "Grounding 5-4-3-2-1",
    district: "mind-gym",
    description: "A guided senses game with big buttons and spoken prompts — reading fluency not needed.",
    learningGoal: "Use the five senses to bring attention back to the present moment.",
    duration: "3 min",
    educatorNotes: {
      learningGoals: ["Name things you can notice right now", "Have a non-reading, low-pressure grounding option"],
      discussionQuestions: ["Which sense was easiest to use?", "Where could you do this without anyone noticing?"],
      facilitationTips: ["Works with non-verbal responses: point, tap or draw instead of speaking."],
    },
  },
];

export const minigameBySlug = (slug: string): MiniGameDefinition | undefined =>
  minigames.find((m) => m.slug === slug);

export const minigameById = (id: string): MiniGameDefinition | undefined =>
  minigames.find((m) => m.id === id);
