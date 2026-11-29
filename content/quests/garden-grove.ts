import type { Quest } from "../types";

export const gardenGroveQuests: Quest[] = [
  {
    id: "garden-grove-1",
    district: "garden-grove",
    title: "One Seed, Then Another",
    summary:
      "Amara's seed tray has three beans in it and the rest of the garden looks miles ahead. Help her pick one first step.",
    character: {
      name: "Amara",
      age: 14,
      pronouns: "she/her",
      background:
        "Lives with her mum and her nana, and brought her nana's seed-saving habit to the community garden after moving here last year.",
      arc: "Her tray is nearly empty and she wants to start anyway, without comparing her patch to every other one.",
      portrait: "amara",
    },
    beats: [
      {
        id: "start",
        speaker: "Amara",
        expression: "curious",
        text: "I tipped the whole tray out looking for the biggest bean. Now it's just me and three seeds, and everyone else's seedlings are already up. Where would you start?",
        options: [
          {
            id: "s1-a",
            text: "Let's pick one seed and give it a proper spot. You can add the others when you're ready.",
            feedback: {
              kind: "supportive",
              explanation:
                "Starting with one seed makes the job small enough to begin. Nothing says the other two have to wait forever.",
            },
            nextBeatId: "support",
          },
          {
            id: "s1-b",
            text: "Three seeds? That's basically a forest. Stick them all in and call it done.",
            feedback: {
              kind: "tricky",
              explanation:
                "It sounds upbeat, but it skips the bit she's stuck on. Choosing one first is what makes the rest feel doable.",
            },
            nextBeatId: "tricky",
          },
          {
            id: "s1-c",
            text: "I dunno, maybe get a bigger tray?",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "A bigger tray is an idea, but it doesn't answer where to start with what she has. Asking what she wants the tray for might help more.",
            },
            nextBeatId: "neutral",
          },
        ],
      },
      {
        id: "support",
        speaker: "Amara",
        text: "Okay, one seed. I've got the bean and a pot of compost. There's a bit of a draught by the fence, though.",
        options: [
          {
            id: "sup-a",
            text: "Let's try the sheltered corner by the wall first. You can check on it after lunch.",
            feedback: {
              kind: "supportive",
              explanation:
                "Picking a specific spot turns 'plant something' into one clear move. Checking back later gives you both something small to notice.",
            },
            nextBeatId: "end",
          },
          {
            id: "sup-b",
            text: "Just put it anywhere, honestly. Seeds are tough.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "That's meant to take the pressure off, but 'anywhere' can make the choice feel bigger, not smaller. A suggestion helps more than a shrug here.",
            },
            nextBeatId: "end",
          },
          {
            id: "sup-c",
            text: "You could ask Nana which corner she'd use. She saves seeds too.",
            feedback: {
              kind: "supportive",
              explanation:
                "Bringing in someone she already trusts adds help without taking over. It also keeps the choice hers.",
            },
            nextBeatId: "end",
          },
          {
            id: "sup-d",
            text: "Will the draught ruin it?",
            feedback: {
              kind: "tricky",
              explanation:
                "That question makes the first step feel high-stakes when it was meant to be simple. It's fine to try a spot and shift the pot later.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "tricky",
        speaker: "Amara",
        expression: "thoughtful",
        text: "Actually, forget the bean. I saw a photo of another plot with a whole row of tomatoes and now mine looks silly.",
        options: [
          {
            id: "tr-a",
            text: "That row didn't start as a row. Want to plant one seed and see what your plot looks like next week?",
            feedback: {
              kind: "supportive",
              explanation:
                "It keeps the focus on her own patch without pretending the other plot doesn't exist. One seed gives her something to look at next week.",
            },
            nextBeatId: "end",
          },
          {
            id: "tr-b",
            text: "Tomatoes are way harder than beans. You picked the easy one.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "Trying to make hers sound better can still feel like a comparison. Naming what she has to work with is steadier.",
            },
            nextBeatId: "end",
          },
          {
            id: "tr-c",
            text: "Well, if you want tomatoes we could just go buy a plant.",
            feedback: {
              kind: "tricky",
              explanation:
                "Switching the plan the moment she doubts it can quietly say her first idea wasn't good enough. It's okay to keep the small thing she chose.",
            },
            nextBeatId: "end",
          },
          {
            id: "tr-d",
            text: "Maybe your plot does look silly next to theirs.",
            feedback: {
              kind: "tricky",
              explanation:
                "Agreeing with the comparison can make a passing thought feel settled. She didn't ask for a verdict on the plot.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "neutral",
        speaker: "Amara",
        text: "If I plant one now, do I have to check it every day? Nana checks hers every morning.",
        options: [
          {
            id: "neu-a",
            text: "You don't have to do it every day. How about we look on Monday and see what's changed?",
            feedback: {
              kind: "supportive",
              explanation:
                "A named day makes checking in feel manageable rather than like a new chore. It also leaves space for other days to be ordinary.",
            },
            nextBeatId: "end",
          },
          {
            id: "neu-b",
            text: "Nana's been doing it for years. You'll get into the habit.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "That's encouraging, but it sets her routine as the bar. Starting with one check is enough for now.",
            },
            nextBeatId: "end",
          },
          {
            id: "neu-c",
            text: "If you don't check, it'll probably die.",
            feedback: {
              kind: "tricky",
              explanation:
                "That turns a small experiment into a test she could fail. Most seeds are fine with an uneven check-in.",
            },
            nextBeatId: "end",
          },
          {
            id: "neu-d",
            text: "Daily checks sound nice. I can send you a reminder.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "A daily reminder might help, but it also adds a ping she has to keep up with. Asking how often she wants one is kinder.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "end",
        speaker: "Amara",
        expression: "relieved",
        text: "Right. One bean, sheltered corner, look on Monday. I can live with that. What did I just collect â€” a fern or something?",
        options: [
          {
            id: "e-a",
            text: "A Beginner's Fern. One seed was the whole trick.",
            feedback: {
              kind: "supportive",
              explanation:
                "Naming the small step helps it stick. Starting small is a move, not a half-attempt.",
            },
          },
          {
            id: "e-b",
            text: "Three seeds, one plot, your pace.",
            feedback: {
              kind: "supportive",
              explanation:
                "It sums up what she chose without adding a new rule. Nothing here has to happen faster than she wants.",
            },
          },
          {
            id: "e-c",
            text: "Next time we can do the other two before you know it.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "Looking ahead is nice, but it can make today's one seed sound like just a warm-up. This step gets to count on its own.",
            },
          },
          {
            id: "e-d",
            text: "At least it's not a whole row of tomatoes.",
            feedback: {
              kind: "tricky",
              explanation:
                "It's a joke, but it brings the comparison back right at the finish. Leaving the other plot out lets her own win land.",
            },
          },
        ],
      },
    ],
    learningGoal:
      "Starting with one small, specific action makes a big-feeling task easier to begin.",
    educatorNotes: {
      learningGoals: [
        "Start with one concrete, doable action instead of waiting to feel ready.",
        "Notice how comparison can make a small task feel bigger than it is.",
      ],
      discussionQuestions: [
        "What made the sheltered-corner suggestion easier to act on than 'plant the seeds'?",
        "When has choosing one thing helped you start something bigger?",
      ],
      facilitationTips: [
        "Remind players that a small first step is allowed to be ordinary â€” it doesn't have to feel impressive.",
        "If players pick comparison-focused replies, ask what the character actually asked for in that moment.",
      ],
    },
    noteId: "note-garden-grove-1",
    estimatedMinutes: 4,
    tags: ["small-steps", "beginnings", "garden"],
  },
  {
    id: "garden-grove-2",
    district: "garden-grove",
    title: "Before You Send",
    summary:
      "Harun has a reply half typed to a friend and a shop counter to run. Find a way to pause without going quiet.",
    character: {
      name: "Harun",
      age: 15,
      pronouns: "he/him",
      background:
        "Lives above his family's corner shop, stocks the newspapers before school and grows mint in a crate by the till.",
      arc: "A short message from a friend about their poster project has landed oddly, and he's about to answer it.",
      portrait: "harun",
    },
    beats: [
      {
        id: "start",
        speaker: "Harun",
        expression: "thoughtful",
        text: "Zainab sent \"fine, do it your way I guess\" about the poster. I've got a reply half typed and it's getting longer every time I look. Should I just send it?",
        options: [
          {
            id: "s1-a",
            text: "Maybe read it once more before you send. What do you make of it?",
            feedback: {
              kind: "supportive",
              explanation:
                "A pause gives him a moment to choose his words instead of going with the first read. Asking what he makes of it keeps the decision his.",
            },
            nextBeatId: "support",
          },
          {
            id: "s1-b",
            text: "Send it. If it comes out wrong you can always explain later.",
            feedback: {
              kind: "tricky",
              explanation:
                "Sending first and fixing later can turn a small mix-up into a bigger conversation. A short pause is easier than a follow-up apology.",
            },
            nextBeatId: "tricky",
          },
          {
            id: "s1-c",
            text: "I'd just leave her on read until I know what to say.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "Waiting can feel safer, but silence can be read in a few different ways too. Saying he needs a minute is clearer than vanishing.",
            },
            nextBeatId: "neutral",
          },
        ],
      },
      {
        id: "support",
        speaker: "Harun",
        text: "Okay, I've put the phone face down. The reply says: \"I wasn't trying to take over, I just thought the glue was quicker.\"",
        options: [
          {
            id: "sup-a",
            text: "That's pretty clear. You could trim it to the first bit and send the rest tomorrow.",
            feedback: {
              kind: "supportive",
              explanation:
                "Cutting the reply down keeps the main point and leaves less to misread. It also gives the conversation a natural place to continue.",
            },
            nextBeatId: "end",
          },
          {
            id: "sup-b",
            text: "Take out the glue part â€” she'll think you're nitpicking.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "That's a reasonable guess, but it's still a guess about what she'll think. Asking him which part he cares about keeps him in charge.",
            },
            nextBeatId: "end",
          },
          {
            id: "sup-c",
            text: "You could wait until you're at school and say it out loud.",
            feedback: {
              kind: "supportive",
              explanation:
                "Moving the conversation to where they can see each other gives them more than typed words to work with. It's another way to pause without going quiet.",
            },
            nextBeatId: "end",
          },
          {
            id: "sup-d",
            text: "Face down for how long? Five minutes? I'd set a timer.",
            feedback: {
              kind: "tricky",
              explanation:
                "A timer can help some people, but turning the pause into a rule can add pressure. The point is a breath, not a perfect countdown.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "tricky",
        speaker: "Harun",
        text: "Actually the longer I wait, the more I keep re-reading that \"I guess\". Now I'm rewriting the whole thing.",
        options: [
          {
            id: "tr-a",
            text: "You've only got one message to go on. Maybe ask her what she meant by \"I guess\"?",
            feedback: {
              kind: "supportive",
              explanation:
                "A direct question is smaller than a long reply and gives her a chance to clear it up. It doesn't assume she meant the worst.",
            },
            nextBeatId: "end",
          },
          {
            id: "tr-b",
            text: "She probably didn't even mean it that way. Loads of people text like that.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "That's a possible reading, but he can't know it yet. It can leave him unsure whether to trust his own read of the message.",
            },
            nextBeatId: "end",
          },
          {
            id: "tr-c",
            text: "Rewrite it until it sounds casual. That usually sorts it.",
            feedback: {
              kind: "tricky",
              explanation:
                "Polishing the tone can hide what he wanted to say. A plain message is often easier to answer than a perfectly casual one.",
            },
            nextBeatId: "end",
          },
          {
            id: "tr-d",
            text: "Delete the reply and just say \"okay\".",
            feedback: {
              kind: "tricky",
              explanation:
                "That ends the thread quickly, but it drops the thing he wanted to clear up. Short is fine; silent about the issue is different.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "neutral",
        speaker: "Harun",
        text: "Mum needs me on the till in a bit. I might just leave it until tonight.",
        options: [
          {
            id: "neu-a",
            text: "That works. \"Can we talk about the poster tomorrow?\" is enough for now.",
            feedback: {
              kind: "supportive",
              explanation:
                "A tiny message buys time without leaving the question hanging all evening. It also fits the gap he actually has.",
            },
            nextBeatId: "end",
          },
          {
            id: "neu-b",
            text: "Tonight's fine, as long as you don't forget.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "The reminder is practical, but 'don't forget' adds a small bit of pressure. He already has a plan; he doesn't need a warning with it.",
            },
            nextBeatId: "end",
          },
          {
            id: "neu-c",
            text: "If you leave it too long it'll be weird to bring up.",
            feedback: {
              kind: "tricky",
              explanation:
                "That makes the delay feel like a mistake before he's even made it. A short check-in now can make tomorrow easy to bring up.",
            },
            nextBeatId: "end",
          },
          {
            id: "neu-d",
            text: "Get it done now, before the till. Two minutes.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "Quick can be good, but he just said he has a job to do. Letting the reply wait respects the thing he's already committed to.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "end",
        speaker: "Harun",
        expression: "relieved",
        text: "Sent it: \"Can we talk about the poster tomorrow?\" Done. The mint's looking annoyingly healthy too.",
        options: [
          {
            id: "e-a",
            text: "A short message and a mint crate that's thriving. Good day's work.",
            feedback: {
              kind: "supportive",
              explanation:
                "The pause gave him a smaller thing to send, and he still showed up for his shop shift. Both count.",
            },
          },
          {
            id: "e-b",
            text: "Tomorrow's conversation can wait until you're both there.",
            feedback: {
              kind: "supportive",
              explanation:
                "Leaving room for an in-person chat is a solid choice. He didn't have to solve the whole thing by text tonight.",
            },
          },
          {
            id: "e-c",
            text: "Next time you'll know to send it straight away.",
            feedback: {
              kind: "tricky",
              explanation:
                "Rushing isn't the lesson here â€” the pause helped him find shorter words. That's the bit worth keeping.",
            },
          },
          {
            id: "e-d",
            text: "Bet she replies with \"fine\" again.",
            feedback: {
              kind: "tricky",
              explanation:
                "That guesses at the ending before it happens. Letting the exchange be unfinished is okay.",
            },
          },
        ],
      },
    ],
    learningGoal:
      "Pausing before sending and asking a short question can clear up a message that felt odd.",
    educatorNotes: {
      learningGoals: [
        "Pause before sending a reply written in the heat of the moment.",
        "Ask for clarification instead of guessing what a short message means.",
      ],
      discussionQuestions: [
        "What changed when Harun turned his long reply into one question?",
        "Why might a face-to-face conversation be easier than an edited text?",
      ],
      facilitationTips: [
        "Note that pausing isn't the same as ignoring someone â€” a one-line 'can we talk tomorrow?' is a bridge.",
        "Avoid asking players to decide what Zainab 'really' meant; the skill is checking, not guessing.",
      ],
    },
    noteId: "note-garden-grove-2",
    estimatedMinutes: 4,
    tags: ["pausing", "friendship", "messages"],
  },
  {
    id: "garden-grove-3",
    district: "garden-grove",
    title: "The Four-Leaf Basil",
    summary:
      "Willow wants to encourage Noor's tiny basil plant without taking it over. Ask first, and see what turns up.",
    character: {
      name: "Willow",
      age: 13,
      pronouns: "they/them",
      background:
        "Lives with their two dads and a very loud dog, and built the garden's free-seed shelf out of an old bookcase.",
      arc: "A classmate keeps apologising for a four-leaf basil plant, and Willow is working out what kind help looks like.",
      portrait: "willow",
    },
    beats: [
      {
        id: "start",
        speaker: "Willow",
        expression: "curious",
        text: "Noor calls their basil \"pathetic\", but they carry the pot out every sunny day. I want to say something nice â€” last time I gave tips they went quiet on me.",
        options: [
          {
            id: "s3-a",
            text: "Ask what they like about it before you say anything.",
            feedback: {
              kind: "supportive",
              explanation:
                "Letting Noor talk first means the reply fits what they care about. It also avoids handing out tips they didn't ask for.",
            },
            nextBeatId: "support",
          },
          {
            id: "s3-b",
            text: "Just tell them it's a great plant â€” they need to hear it.",
            feedback: {
              kind: "tricky",
              explanation:
                "It's kind, but guessing what they need can still land like a verdict. Asking first leaves them room to answer in their own words.",
            },
            nextBeatId: "tricky",
          },
          {
            id: "s3-c",
            text: "Bring them a bigger pot. That's a nicer surprise than words.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "A gift is generous, but it changes their setup without asking. They might want to keep the tiny pot exactly as it is.",
            },
            nextBeatId: "neutral",
          },
        ],
      },
      {
        id: "support",
        speaker: "Willow",
        text: "I asked about the basil. They said the leaves smell like their grandma's kitchen. I wasn't expecting that.",
        options: [
          {
            id: "sup-a",
            text: "Then that's the thing to ask about â€” what's the smell like now?",
            feedback: {
              kind: "supportive",
              explanation:
                "Following their detail shows you heard it. It keeps the conversation on their terms instead of steering to plant care.",
            },
            nextBeatId: "end",
          },
          {
            id: "sup-b",
            text: "Mine smelled like that too when I was little. Anyway, they need more light.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "Sharing a memory builds a bridge, but the sudden advice changes the subject. Letting the story finish would land better.",
            },
            nextBeatId: "end",
          },
          {
            id: "sup-c",
            text: "You could say, \"Tell me more about the grandma bit.\"",
            feedback: {
              kind: "supportive",
              explanation:
                "An invitation gives Noor the choice to share more or stop. That's different from deciding what the plant means for them.",
            },
            nextBeatId: "end",
          },
          {
            id: "sup-d",
            text: "Ask them if their grandma would be impressed by four leaves.",
            feedback: {
              kind: "tricky",
              explanation:
                "It sounds like a warm link, but it puts someone else's opinion on the plant. Noor's own reason for keeping it is enough.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "tricky",
        speaker: "Willow",
        text: "Okay, but they also said the basil is \"basically a weed\". Do I correct that? I hate seeing them put it down.",
        options: [
          {
            id: "tr-a",
            text: "You could say what you noticed instead: \"You take it out every sunny day.\"",
            feedback: {
              kind: "supportive",
              explanation:
                "Noticing their actions is specific and doesn't argue with their words. It lets them hear a different view without being corrected.",
            },
            nextBeatId: "end",
          },
          {
            id: "tr-b",
            text: "Tell them basil isn't a weed. They're just being hard on themselves.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "Fact-checking the word may feel like siding against them. It also guesses at why they said it, which they haven't shared.",
            },
            nextBeatId: "end",
          },
          {
            id: "tr-c",
            text: "Say, \"Weeds are just plants with good PR.\"",
            feedback: {
              kind: "tricky",
              explanation:
                "It's a funny line, but it turns their comment into a joke. They might have wanted someone to take the little plant seriously.",
            },
            nextBeatId: "end",
          },
          {
            id: "tr-d",
            text: "Don't say anything about the plant. Change the subject to lunch.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "Changing the subject can give them a break, and that's sometimes welcome. Just don't expect it to answer the thing they brought up.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "neutral",
        speaker: "Willow",
        text: "Their grandma's kitchen, eh? I nearly sent a care guide. Good thing I didn't.",
        options: [
          {
            id: "neu-a",
            text: "The guide can wait. You've got a better question to ask first.",
            feedback: {
              kind: "supportive",
              explanation:
                "Holding back the guide isn't doing nothing â€” it's making room for their story. That's a real kind move.",
            },
            nextBeatId: "end",
          },
          {
            id: "neu-b",
            text: "Well, a care guide isn't wrong. It's useful stuff.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "It is useful, but usefulness isn't the same as what was asked for. Timing makes a bigger difference than the information does.",
            },
            nextBeatId: "end",
          },
          {
            id: "neu-c",
            text: "You nearly sent it? That would have been so embarrassing.",
            feedback: {
              kind: "tricky",
              explanation:
                "Laughing at the near-miss can make a thoughtful pause feel silly. Wanting to help isn't embarrassing.",
            },
            nextBeatId: "end",
          },
          {
            id: "neu-d",
            text: "Send the guide tomorrow, once you know if they want it.",
            feedback: {
              kind: "supportive",
              explanation:
                "Leaving the door open is a nice middle ground. Asking first still comes before the tips.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "end",
        speaker: "Willow",
        expression: "relieved",
        text: "Told Noor about the shelf's spare basil seeds. They asked if the pot had a lid. Small win, I think.",
        options: [
          {
            id: "e-a",
            text: "They asked a question â€” that's their conversation to carry.",
            feedback: {
              kind: "supportive",
              explanation:
                "A question back means they're engaged in their own way. You don't need to fill the quiet after it.",
            },
          },
          {
            id: "e-b",
            text: "Kindness isn't always advice. Sometimes it's staying curious.",
            feedback: {
              kind: "supportive",
              explanation:
                "That sums up what changed here. Listening first gave Noor space to say something unexpected.",
            },
          },
          {
            id: "e-c",
            text: "Next time, lead with the care guide and skip the small talk.",
            feedback: {
              kind: "tricky",
              explanation:
                "Skipping the chat is what they'd just moved away from. The small talk was the useful part.",
            },
          },
          {
            id: "e-d",
            text: "Four leaves and a lid question â€” that's a proper plant conversation.",
            feedback: {
              kind: "supportive",
              explanation:
                "It treats their tiny setup as worth talking about, which is what they showed up with. No upgrades needed.",
            },
          },
        ],
      },
    ],
    learningGoal:
      "Checking what someone wants before giving advice makes kindness fit the person, not the helper.",
    educatorNotes: {
      learningGoals: [
        "Ask before offering advice â€” support isn't one-size-fits-all.",
        "Notice and reflect a person's own details rather than deciding what they need.",
      ],
      discussionQuestions: [
        "What did Willow learn by asking about the smell before mentioning plant care?",
        "How is 'I noticed you take it out every sunny day' different from 'that plant needs more light'?",
      ],
      facilitationTips: [
        "Point out that kindness can land differently for different people â€” checking first is respectful, not awkward.",
        "Watch for replies that speak for Noor; the pattern to notice is asking, not guessing.",
      ],
    },
    noteId: "note-garden-grove-3",
    estimatedMinutes: 4,
    tags: ["kindness", "listening", "asking-first"],
  },
];
