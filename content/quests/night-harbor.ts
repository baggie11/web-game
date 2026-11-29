import type { Quest } from "../types";

export const nightHarborQuests: Quest[] = [
  {
    id: "night-harbor-1",
    district: "night-harbor",
    title: "The Bedroom Light",
    summary:
      "Fatima wants an evening that ends without a fight, in a room she shares with two younger sisters.",
    character: {
      name: "Fatima",
      age: 14,
      pronouns: "she/her",
      background:
        "Shares a room with her two younger sisters, helps pack market baskets before dawn on Saturdays, and does homework at the kitchen table.",
      arc: "She wants a wind-down that fits a shared room, without turning bedtime into another thing to get right.",
      portrait: "fatima",
    },
    beats: [
      {
        id: "start",
        speaker: "Fatima",
        expression: "thoughtful",
        text: "My sisters are already asleep and I'm still scrolling in bed. I keep saying \"five more minutes\" and then it's ages. How do I make the evening end without a fight?",
        options: [
          {
            id: "n1-s-a",
            text: "Try one small order: phone on the shelf, teeth, then a page of something quiet.",
            feedback: {
              kind: "supportive",
              explanation:
                "A short, repeatable order gives your brain something to follow instead of a decision each night. It doesn't need to be elaborate.",
            },
            nextBeatId: "support",
          },
          {
            id: "n1-s-b",
            text: "Just put the phone down. Problem solved.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "That's the idea, but 'just' skips the bit you're stuck on â€” the leaving. A tiny repeated step is easier to actually do.",
            },
            nextBeatId: "tricky",
          },
          {
            id: "n1-s-c",
            text: "Stay up later and get more done while the room's quiet.",
            feedback: {
              kind: "tricky",
              explanation:
                "A quiet room is nice, but it turns rest into whatever's left at the end. Starting with one wind-down step gives the evening an ending.",
            },
            nextBeatId: "neutral",
          },
        ],
      },
      {
        id: "support",
        speaker: "Fatima",
        text: "Phone on the shelf works, except my sister borrows the shelf for her homework. Where would you put it?",
        options: [
          {
            id: "n1-sup-a",
            text: "A bag by the door, or under your pillow â€” anywhere that's boring to reach.",
            feedback: {
              kind: "supportive",
              explanation:
                "The spot just needs to be a bit less handy than your hand. It can change if your sister needs the shelf.",
            },
            nextBeatId: "end",
          },
          {
            id: "n1-sup-b",
            text: "Tell your sister the shelf is yours after eight.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "A boundary is fair, but it adds a negotiation to bedtime. Finding a different boring spot keeps the routine yours.",
            },
            nextBeatId: "end",
          },
          {
            id: "n1-sup-c",
            text: "Put it across the room and use a small alarm clock instead of your phone.",
            feedback: {
              kind: "supportive",
              explanation:
                "That removes the reason to grab the phone 'just to check the time'. A separate alarm is a small change you can keep.",
            },
            nextBeatId: "end",
          },
          {
            id: "n1-sup-d",
            text: "Keep it next to you but turn the screen down. That counts.",
            feedback: {
              kind: "tricky",
              explanation:
                "Dimming helps a bit, but the phone is still within reach. Moving it is the part that changes the habit.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "tricky",
        speaker: "Fatima",
        text: "If I finish homework at nine, going to bed at ten feels like I've wasted an hour. Rest should be after the list.",
        options: [
          {
            id: "n1-tr-a",
            text: "Rest isn't a reward for finishing â€” your body needs it whatever the list says.",
            feedback: {
              kind: "supportive",
              explanation:
                "A full list doesn't make sleep less necessary. Treating rest as a need makes it easier to stop without earning it.",
            },
            nextBeatId: "end",
          },
          {
            id: "n1-tr-b",
            text: "Fine, add \"sleep\" to the list as the last tick.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "Putting it on the list is a neat trick, but it keeps rest in the same column as chores. It still might help you start the wind-down.",
            },
            nextBeatId: "end",
          },
          {
            id: "n1-tr-c",
            text: "Skip the extra hour. Finish homework and go straight to bed.",
            feedback: {
              kind: "tricky",
              explanation:
                "That swings from one rule to another. A short, calm gap between work and sleep is enough.",
            },
            nextBeatId: "end",
          },
          {
            id: "n1-tr-d",
            text: "Write tomorrow's first job on a note, then close the book.",
            feedback: {
              kind: "supportive",
              explanation:
                "The note gives the list a resting place. You can stop for the night without pretending the work is gone.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "neutral",
        speaker: "Fatima",
        text: "Market baskets start at five on Saturdays. Everyone says I should just sleep when I'm tired.",
        options: [
          {
            id: "n1-neu-a",
            text: "A regular wind-down is useful even on early days â€” that's when it matters most.",
            feedback: {
              kind: "supportive",
              explanation:
                "You can't always choose the wake-up time, but you can make the run-up to bed calmer. That's the part you control.",
            },
            nextBeatId: "end",
          },
          {
            id: "n1-neu-b",
            text: "You'll be tired enough by then. Don't worry about a routine.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "Being tired is real, but a routine is what makes the stop predictable. It doesn't have to be a big one.",
            },
            nextBeatId: "end",
          },
          {
            id: "n1-neu-c",
            text: "Sleep during the day instead, if you're up late.",
            feedback: {
              kind: "tricky",
              explanation:
                "That swaps the problem rather than solving the evening. A calmer night is easier to repeat than catching up later.",
            },
            nextBeatId: "end",
          },
          {
            id: "n1-neu-d",
            text: "Ask your sisters for one quiet ten minutes before lights out.",
            feedback: {
              kind: "supportive",
              explanation:
                "A small shared agreement can fit a shared room. You're asking for a window, not silence all evening.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "end",
        speaker: "Fatima",
        expression: "relieved",
        text: "Phone in a bag by the door, note for tomorrow, and my sister's using the shelf again. I was asleep before the hallway light went off.",
        options: [
          {
            id: "n1-e-a",
            text: "One boring spot for the phone did most of the work.",
            feedback: {
              kind: "supportive",
              explanation:
                "The routine didn't need new equipment or a rule for everyone. One change you could repeat was enough.",
            },
          },
          {
            id: "n1-e-b",
            text: "The note let the list wait until morning.",
            feedback: {
              kind: "supportive",
              explanation:
                "Writing the first job down gave the evening a clean ending. The work is still there, just not in your head.",
            },
          },
          {
            id: "n1-e-c",
            text: "Next week you can add three more steps to the routine.",
            feedback: {
              kind: "tricky",
              explanation:
                "More steps can turn a simple habit into a checklist. What worked here was small and easy to repeat.",
            },
          },
          {
            id: "n1-e-d",
            text: "Your sisters will want the same routine now.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "Maybe, but it doesn't have to be a family rule tonight. What mattered was finding something that worked in your room.",
            },
          },
        ],
      },
    ],
    learningGoal:
      "A short, repeatable wind-down works better in a shared room than a big bedtime plan.",
    educatorNotes: {
      learningGoals: [
        "A short, repeatable wind-down works better in a shared room than a big bedtime plan.",
        "Rest is a need, not something you have to earn by finishing every task.",
      ],
      discussionQuestions: [
        "Why did moving the phone matter more than dimming the screen?",
        "What made the note for tomorrow different from staying up to finish the list?",
      ],
      facilitationTips: [
        "Encourage players to name one step they could repeat, rather than a perfect routine.",
        "If players bring up early shifts or shared rooms, keep the focus on what the character can change tonight.",
      ],
    },
    noteId: "note-night-harbor-1",
    estimatedMinutes: 4,
    tags: ["wind-down", "rest", "shared-room"],
  },
  {
    id: "night-harbor-2",
    district: "night-harbor",
    title: "One More Game",
    summary:
      "Noah's \"one more game\" keeps running into his early swimming practice. Find a stopping point he can actually keep.",
    character: {
      name: "Noah",
      age: 16,
      pronouns: "he/him",
      background:
        "Lives with his dad, shares a room with his younger brother, games online with friends after homework, and has swimming before school.",
      arc: "He wants the evening to end without the 'one more game' loop spilling into his mornings.",
      portrait: "noah",
    },
    beats: [
      {
        id: "start",
        speaker: "Noah",
        expression: "thoughtful",
        text: "It's \"one more game\" and then it's half past midnight. Swimming's at six. I know I should stop, but the chat's still going.",
        options: [
          {
            id: "n2-s-a",
            text: "Pick a stopping point before you start â€” a round or a time â€” and tell your friends.",
            feedback: {
              kind: "supportive",
              explanation:
                "Deciding the end while you're calm is easier than deciding mid-game. Telling the chat makes the stop a plan, not a disappearing act.",
            },
            nextBeatId: "support",
          },
          {
            id: "n2-s-b",
            text: "Just close it. You know it's late.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "You're right about the time, but 'just' doesn't help with the pull of an open chat. A set stopping point does that job.",
            },
            nextBeatId: "tricky",
          },
          {
            id: "n2-s-c",
            text: "Play until you win, then stop. At least it's a proper ending.",
            feedback: {
              kind: "tricky",
              explanation:
                "That hands the finish line to the game. On a bad run, 'one more' can go on for ages.",
            },
            nextBeatId: "neutral",
          },
        ],
      },
      {
        id: "support",
        speaker: "Noah",
        text: "I said \"two games then off\". My mate's already queued a third. How do I leave without being weird about it?",
        options: [
          {
            id: "n2-sup-a",
            text: "\"G'night, two was plenty\" is a whole sentence. You can send it and put the controller down.",
            feedback: {
              kind: "supportive",
              explanation:
                "A short goodbye gives your friends a clear signal. You don't need a long explanation to step away.",
            },
            nextBeatId: "end",
          },
          {
            id: "n2-sup-b",
            text: "Stay for the third and make it the last. One game won't matter.",
            feedback: {
              kind: "tricky",
              explanation:
                "That's how the loop usually starts. Your own two-game plan was the clear one.",
            },
            nextBeatId: "end",
          },
          {
            id: "n2-sup-c",
            text: "Mute the chat and leave the phone charging outside the room.",
            feedback: {
              kind: "supportive",
              explanation:
                "Taking the screen out of reach makes the goodbye stick. It's a change to the setup, not to your willpower.",
            },
            nextBeatId: "end",
          },
          {
            id: "n2-sup-d",
            text: "Tell them you've got practice in the morning so they'll understand.",
            feedback: {
              kind: "supportive",
              explanation:
                "A real reason is useful, and it's yours to share. They don't need to agree with it for you to stop.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "tricky",
        speaker: "Noah",
        text: "Dad says I'm always on my phone. That makes me want to play more, honestly.",
        options: [
          {
            id: "n2-tr-a",
            text: "He's commenting on the habit, not on you. You can say what your plan is for tonight.",
            feedback: {
              kind: "supportive",
              explanation:
                "A short plan gives him something to respond to instead of an argument about the whole evening. It keeps the focus on what you'll do next.",
            },
            nextBeatId: "end",
          },
          {
            id: "n2-tr-b",
            text: "Tell him he's wrong â€” you only play for an hour.",
            feedback: {
              kind: "tricky",
              explanation:
                "That turns a comment into a court case about the exact number. A plan for tonight is easier to agree on than a tally.",
            },
            nextBeatId: "end",
          },
          {
            id: "n2-tr-c",
            text: "Play with the door shut so no one sees the screen light.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "That might stop the comments, but it doesn't change the late finish. Hiding it can make the habit harder to talk about.",
            },
            nextBeatId: "end",
          },
          {
            id: "n2-tr-d",
            text: "Ask him what a fair stop would look like for him, then pick your own.",
            feedback: {
              kind: "supportive",
              explanation:
                "Letting him name his view can lower the heat. You still get to choose a stopping point you can keep.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "neutral",
        speaker: "Noah",
        text: "My brother's in the bottom bunk and he swears the screen keeps him awake too.",
        options: [
          {
            id: "n2-neu-a",
            text: "A screen in the corner of the room affects both of you. Charging it outside is a fair fix.",
            feedback: {
              kind: "supportive",
              explanation:
                "That treats his comment as information, not a complaint. One change helps both of you without a rule for the whole house.",
            },
            nextBeatId: "end",
          },
          {
            id: "n2-neu-b",
            text: "He's probably just making that up to get you in trouble.",
            feedback: {
              kind: "tricky",
              explanation:
                "That guesses at his reason when you can't know it. Taking what he said at face value is simpler.",
            },
            nextBeatId: "end",
          },
          {
            id: "n2-neu-c",
            text: "If this keeps happening for weeks, talk to a trusted adult about it.",
            feedback: {
              kind: "supportive",
              explanation:
                "An adult can help you look at the pattern without telling you off. You don't need to wait until it's a big problem.",
            },
            nextBeatId: "end",
          },
          {
            id: "n2-neu-d",
            text: "Tell him you're stopping at ten and ask him to remind you.",
            feedback: {
              kind: "supportive",
              explanation:
                "A reminder from someone in the room is practical. He gets a say without having to police you.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "end",
        speaker: "Noah",
        expression: "relieved",
        text: "Two games, goodbye sent, phone on the kitchen shelf. Practice still felt awful at six, but I got there.",
        options: [
          {
            id: "n2-e-a",
            text: "The stop happened before the night got long. That's the bit to keep.",
            feedback: {
              kind: "supportive",
              explanation:
                "You chose the ending while it was still easy to choose. The same plan can work on another evening.",
            },
          },
          {
            id: "n2-e-b",
            text: "Your brother got a darker room out of it too.",
            feedback: {
              kind: "supportive",
              explanation:
                "One change helped two people. That's a useful thing to notice about shared rooms.",
            },
          },
          {
            id: "n2-e-c",
            text: "Next time, aim for one game. Two's still late.",
            feedback: {
              kind: "tricky",
              explanation:
                "Tightening the rule can make it harder to stick to. Two was a stopping point you actually used.",
            },
          },
          {
            id: "n2-e-d",
            text: "Practice was awful, so the plan didn't really work.",
            feedback: {
              kind: "tricky",
              explanation:
                "Early mornings can be rough regardless. Getting there after a shorter evening is still a result.",
            },
          },
        ],
      },
    ],
    learningGoal:
      "Choose a stopping point for gaming before you start, and put the screen somewhere it won't pull you back.",
    educatorNotes: {
      learningGoals: [
        "Choose a stopping point for gaming before you start, and put the screen somewhere it won't pull you back.",
        "If late nights keep happening and affect your days, talk to a trusted adult.",
      ],
      discussionQuestions: [
        "What changed when Noah picked the stopping point before the game started?",
        "Why does telling the chat 'two was plenty' work better than a long explanation?",
      ],
      facilitationTips: [
        "Remind players that an early morning isn't a character flaw â€” it's a scheduling problem to solve.",
        "If players describe sleep trouble that keeps happening, suggest talking to a trusted adult rather than giving advice.",
      ],
    },
    noteId: "note-night-harbor-2",
    estimatedMinutes: 4,
    tags: ["screens", "gaming", "mornings"],
  },
  {
    id: "night-harbor-3",
    district: "night-harbor",
    title: "Sleep Isn't on the List",
    summary:
      "Rosa treats sleep as the last item on a long list. Find a way to rest that doesn't have to be earned.",
    character: {
      name: "Rosa",
      age: 17,
      pronouns: "she/her",
      background:
        "Lives with her mum and stepdad, shares a room with her little sister, and opens the harbour cafÃ© on Saturdays at six.",
      arc: "She's putting rest at the end of an endless list and is beginning to notice the list never actually ends.",
      portrait: "rosa",
    },
    beats: [
      {
        id: "start",
        speaker: "Rosa",
        expression: "thoughtful",
        text: "I'll sleep when the list's done. Except the list grows. I'm up at six on Saturdays and I lie awake rehearsing the cafÃ© order.",
        options: [
          {
            id: "n3-s-a",
            text: "Rest isn't a reward for finishing â€” you need it even on a full list.",
            feedback: {
              kind: "supportive",
              explanation:
                "A list can always find one more job. Sleep is a need that doesn't wait for the last tick.",
            },
            nextBeatId: "support",
          },
          {
            id: "n3-s-b",
            text: "Just stop thinking about it. That's all it is.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "That sounds simple, but she said she's rehearsing the order in bed. A small way to park the list would help more than a command.",
            },
            nextBeatId: "tricky",
          },
          {
            id: "n3-s-c",
            text: "Use the late hours to get ahead. Mornings are busy anyway.",
            feedback: {
              kind: "tricky",
              explanation:
                "It feels productive, but it puts rest at the end of an endless queue. The cafÃ© shift will still be there tomorrow.",
            },
            nextBeatId: "neutral",
          },
        ],
      },
      {
        id: "support",
        speaker: "Rosa",
        text: "I wrote the list down. It's still on the pillow. Now there's a line for \"sleep\" at the bottom and I can't tick it.",
        options: [
          {
            id: "n3-sup-a",
            text: "Cross \"sleep\" off the list. It's not a job you have to complete.",
            feedback: {
              kind: "supportive",
              explanation:
                "Removing it from the list makes the point visible. Rest is the thing that happens after the list, not another item on it.",
            },
            nextBeatId: "end",
          },
          {
            id: "n3-sup-b",
            text: "Tick it now. You're in bed, so technically it's done.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "It's a cheeky workaround, but it keeps sleep in the chores column. Taking the line off entirely is clearer.",
            },
            nextBeatId: "end",
          },
          {
            id: "n3-sup-c",
            text: "Put the paper on the desk and turn the page over to a blank side.",
            feedback: {
              kind: "supportive",
              explanation:
                "Moving the list out of reach gives your eyes somewhere else to land. The jobs are written down, so nothing will vanish.",
            },
            nextBeatId: "end",
          },
          {
            id: "n3-sup-d",
            text: "Rewrite the list with sleep at the top so you do it first.",
            feedback: {
              kind: "tricky",
              explanation:
                "Putting it first still makes it a task to manage. It works better as the space around the list.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "tricky",
        speaker: "Rosa",
        text: "If I'm still lying awake at one, I start thinking I'm just bad at mornings.",
        options: [
          {
            id: "n3-tr-a",
            text: "That's one night, not a verdict on you. A calm run-up to bed is something you can try again.",
            feedback: {
              kind: "supportive",
              explanation:
                "She's describing a night, not making a statement about who she is. Keeping it to the night leaves room for a different one tomorrow.",
            },
            nextBeatId: "end",
          },
          {
            id: "n3-tr-b",
            text: "You're bad at mornings. Own it and stop fighting.",
            feedback: {
              kind: "tricky",
              explanation:
                "That agrees with a label she just questioned. Naming one difficult night is more useful than naming a person.",
            },
            nextBeatId: "end",
          },
          {
            id: "n3-tr-c",
            text: "Get up and do the order list properly at one in the morning. Then you'll sleep.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "Finishing the list might quiet your head, but it also teaches your body that 1am is list time. Parking the worry is gentler.",
            },
            nextBeatId: "end",
          },
          {
            id: "n3-tr-d",
            text: "If this keeps happening and your days are getting harder, talk to a trusted adult or the school counsellor.",
            feedback: {
              kind: "supportive",
              explanation:
                "An adult can help you look at the pattern without guessing why. You don't have to sort a run of difficult nights on your own.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "neutral",
        speaker: "Rosa",
        text: "My sister coughs half the night. I can't ask her to be quiet â€” she's little.",
        options: [
          {
            id: "n3-neu-a",
            text: "You can ask for one small change, like a lamp instead of the big light.",
            feedback: {
              kind: "supportive",
              explanation:
                "That's about the room, not about your sister behaving. A dim light is a wind-down step you can control.",
            },
            nextBeatId: "end",
          },
          {
            id: "n3-neu-b",
            text: "Just sleep through it. Everyone shares a room at some point.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "True, but she told you what's actually happening. A tiny change to the light is more useful than a reminder to cope.",
            },
            nextBeatId: "end",
          },
          {
            id: "n3-neu-c",
            text: "Move into the corridor with a blanket when it gets loud.",
            feedback: {
              kind: "tricky",
              explanation:
                "That might solve one night, but it turns rest into something you do anywhere. A repeatable in-room step is easier to keep.",
            },
            nextBeatId: "end",
          },
          {
            id: "n3-neu-d",
            text: "Ask your mum for a quiet ten minutes before lights out, on both your behalves.",
            feedback: {
              kind: "supportive",
              explanation:
                "That's a small family ask, not a complaint about your sister. An adult can help make it work.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "end",
        speaker: "Rosa",
        expression: "relieved",
        text: "List on the desk, lamp on, sleep crossed off the list. I still woke up at six. But I didn't spend the night getting ready for it.",
        options: [
          {
            id: "n3-e-a",
            text: "Rest isn't on the list any more. That's the bit that changed.",
            feedback: {
              kind: "supportive",
              explanation:
                "Taking sleep out of the chores column makes it easier to stop without earning it. The list can wait where you left it.",
            },
          },
          {
            id: "n3-e-b",
            text: "The lamp and the desk are two steps you can repeat.",
            feedback: {
              kind: "supportive",
              explanation:
                "Small, boring steps are the ones that survive a busy week. You don't need a new routine every night.",
            },
          },
          {
            id: "n3-e-c",
            text: "Next month you'll be sleeping through the night.",
            feedback: {
              kind: "tricky",
              explanation:
                "That promises an ending no one can guarantee. What you did tonight was enough to try again tomorrow.",
            },
          },
          {
            id: "n3-e-d",
            text: "6am is still 6am. Nothing really changed.",
            feedback: {
              kind: "tricky",
              explanation:
                "The wake-up time stayed, but the night before did change. Counting only the morning misses the part you worked on.",
            },
          },
        ],
      },
    ],
    learningGoal: "Rest is a need, not a reward you have to earn by finishing the list.",
    educatorNotes: {
      learningGoals: [
        "Rest is a need, not a reward you have to earn by finishing the list.",
        "If difficult nights keep happening, talk to a trusted adult instead of solving them alone.",
        "Use small repeatable changes to the room rather than a perfect bedtime routine.",
      ],
      discussionQuestions: [
        "What changed when Rosa crossed 'sleep' off the list instead of ticking it?",
        "Why is a lamp an easier wind-down step than a new rule for the whole room?",
      ],
      facilitationTips: [
        "Keep the focus on the repeatable habit, not on how much sleep anyone should get.",
        "If a player describes ongoing sleep difficulty, point them toward a trusted adult.",
      ],
    },
    noteId: "note-night-harbor-3",
    estimatedMinutes: 4,
    tags: ["rest", "early-mornings", "shared-room"],
  },
];
