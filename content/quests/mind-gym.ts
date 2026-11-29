import type { Quest } from "../types";

export const mindGymQuests: Quest[] = [
  {
    id: "mind-gym-1",
    district: "mind-gym",
    title: "A Breath Before the Mic",
    summary:
      "Dev has two minutes before he introduces the school band at a concert. He wants a quiet move he can try without making a fuss.",
    character: {
      name: "Dev",
      age: 15,
      pronouns: "he/him",
      background:
        "Plays bass in the school band and helps his older sister close the cafÃ© on Saturdays.",
      arc: "He is about to speak to a hall full of people and wants one small thing he can choose to try.",
      portrait: "dev",
    },
    beats: [
      {
        id: "start",
        speaker: "Dev",
        expression: "thoughtful",
        text: "They've just called our band up. My hands are shaking and the card with my intro has gone blurry. What should I do with two minutes?",
        options: [
          {
            id: "mg1-s-a",
            text: "Want to try one slow breath together â€” in, hold, out, hold â€” then decide if you're ready to stand up?",
            feedback: {
              kind: "supportive",
              explanation:
                "A slow breath is something you can try and then set down. It doesn't have to change the whole moment to be worth a go.",
            },
            nextBeatId: "support",
          },
          {
            id: "mg1-s-b",
            text: "Shaking hands are normal. Just go up and read the card.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "Bodies do odd things in front of a crowd, and 'just' skips the two minutes he actually has. Having one thing to try makes the wait less flat.",
            },
            nextBeatId: "tricky",
          },
          {
            id: "mg1-s-c",
            text: "Everyone gets nervous, you'll be fine once you start.",
            feedback: {
              kind: "tricky",
              explanation:
                "It's meant to cheer him on, but it guesses how the next few minutes will go. Letting him choose his own move keeps it his.",
            },
            nextBeatId: "neutral",
          },
          {
            id: "mg1-s-d",
            text: "You could step to the side and notice your feet on the floor before you go on.",
            feedback: {
              kind: "supportive",
              explanation:
                "Feet on the floor is a move he can make without an audience. It gives the wait one simple thing to sit on.",
            },
            nextBeatId: "support",
          },
        ],
      },
      {
        id: "support",
        speaker: "Dev",
        text: "Okay, I did one breath. My feet are on the floor, but I can still hear the crowd. Do I keep going?",
        options: [
          {
            id: "mg1-sup-a",
            text: "You can do one more, or stop. It's your tool â€” try what you want and then walk on.",
            feedback: {
              kind: "supportive",
              explanation:
                "A skill is optional; you can pick it up and put it down. Choosing to stop is part of using it well.",
            },
            nextBeatId: "end",
          },
          {
            id: "mg1-sup-b",
            text: "Keep breathing until the noise doesn't bother you.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "That sets a big target for two minutes. Noticing the floor for a few seconds is plenty to try.",
            },
            nextBeatId: "end",
          },
          {
            id: "mg1-sup-c",
            text: "Count three things you can see in front of you, then read the first line of the card.",
            feedback: {
              kind: "supportive",
              explanation:
                "Noticing the room gives attention somewhere specific to land. It doesn't promise the nerves go away, but it's a move he can make.",
            },
            nextBeatId: "end",
          },
          {
            id: "mg1-sup-d",
            text: "Crowds are always loud, you just have to ignore it.",
            feedback: {
              kind: "tricky",
              explanation:
                "Well-meant, but 'ignore it' isn't a move he can switch on. Noticing something concrete is easier to actually try.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "tricky",
        speaker: "Dev",
        expression: "thoughtful",
        text: "If I mess up the intro, everyone will think the band isn't any good. That thought keeps coming back.",
        options: [
          {
            id: "mg1-tr-a",
            text: "That's a thought showing up, not a review from the hall. Want to read only the first line and see what happens?",
            feedback: {
              kind: "supportive",
              explanation:
                "A thought can be loud without being a fact. Giving him one small line to read is more useful than arguing with the thought.",
            },
            nextBeatId: "end",
          },
          {
            id: "mg1-tr-b",
            text: "Don't think it then. Just blank your mind.",
            feedback: {
              kind: "tricky",
              explanation:
                "Blanking your mind isn't something you can do on command. Making room for the thought and taking the next step is more workable.",
            },
            nextBeatId: "end",
          },
          {
            id: "mg1-tr-c",
            text: "The band is good, so that thought is wrong.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "Arguing can help sometimes, but here it turns the moment into a debate. He doesn't need to win it to walk on.",
            },
            nextBeatId: "end",
          },
          {
            id: "mg1-tr-d",
            text: "Would you say that to someone else in your band if they were holding the card?",
            feedback: {
              kind: "supportive",
              explanation:
                "It borrows a kinder voice without telling him what he feels. How he'd speak to a friend is a useful check.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "neutral",
        speaker: "Dev",
        text: "My sister says breathing is a waste of time before a gig. She just walks on and gets on with it.",
        options: [
          {
            id: "mg1-neu-a",
            text: "Different moves work for different people. If it's not yours, leave it â€” you've still got your feet on the floor.",
            feedback: {
              kind: "supportive",
              explanation:
                "His sister's way isn't the only way. A tool that isn't useful is allowed to be put down.",
            },
            nextBeatId: "end",
          },
          {
            id: "mg1-neu-b",
            text: "She's right, breathing never does anything.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "That's a firm no from someone else, but it closes the door on a tool he hasn't finished trying. He gets to decide.",
            },
            nextBeatId: "end",
          },
          {
            id: "mg1-neu-c",
            text: "You should do exactly what she does, she's played more gigs.",
            feedback: {
              kind: "tricky",
              explanation:
                "Copying someone else's routine can crowd out his own. Experience is useful, but it doesn't make her way the only way.",
            },
            nextBeatId: "end",
          },
          {
            id: "mg1-neu-d",
            text: "Maybe try it at home first, where it's quieter.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "Practising somewhere calm is a reasonable idea. It also leaves tonight free for whatever he wants to do.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "end",
        speaker: "Dev",
        expression: "relieved",
        text: "Right. One breath, feet on the floor, first line of the card. And if I don't want the breath, I don't have to use it.",
        options: [
          {
            id: "mg1-e-a",
            text: "Box-Breath Bloom. You found a move you could choose â€” or not.",
            feedback: {
              kind: "supportive",
              explanation:
                "Naming the tool makes it easier to remember later. Keeping the choice with him matters as much as the breath.",
            },
          },
          {
            id: "mg1-e-b",
            text: "One line at a time is a fine way to start.",
            feedback: {
              kind: "supportive",
              explanation:
                "It keeps the task to a size he can carry. Nothing else has to be settled before he walks on.",
            },
          },
          {
            id: "mg1-e-c",
            text: "Next time you can do the whole intro without the card.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "Looking ahead is fine, but it makes today's small move sound like a warm-up. Tonight's version counts.",
            },
          },
          {
            id: "mg1-e-d",
            text: "So breathing fixed it, then?",
            feedback: {
              kind: "tricky",
              explanation:
                "That turns a tool into a promise. He picked a move and decided how to use it â€” that's the bit that sticks.",
            },
          },
        ],
      },
    ],
    learningGoal:
      "A slow breath is an optional tool you can try or set down; a thought is not a fact.",
    educatorNotes: {
      learningGoals: [
        "Describe a slow breathing move as a tool to try, not a promise.",
        "Notice the difference between a thought that shows up and a fact about what will happen.",
        "Respect that a coping skill is optional and belongs to the person using it.",
      ],
      discussionQuestions: [
        "Which reply left Dev the most room to decide for himself?",
        "Why might 'just ignore it' be harder to act on than noticing your feet on the floor?",
      ],
      facilitationTips: [
        "Avoid framing the breath as something that worked or failed; ask what Dev chose to try.",
        "If players pick the 'everyone gets nervous' line, ask what he actually has two minutes to do.",
      ],
    },
    noteId: "note-mind-gym-1",
    estimatedMinutes: 4,
    tags: ["coping-skills", "breathing", "thoughts"],
  },
  {
    id: "mind-gym-2",
    district: "mind-gym",
    title: "Five Things, No Worksheet",
    summary:
      "Harun wants a way to settle himself in a noisy corridor that doesn't involve reading or writing at speed.",
    character: {
      name: "Harun",
      age: 14,
      pronouns: "he/him",
      background:
        "Started at a new school this year, where most lessons are in a language he is still getting used to. He reads happily at his own pace.",
      arc: "A poster tells him to write down five things he can see, and he wants a version that fits how his day works.",
      portrait: "harun",
    },
    beats: [
      {
        id: "start",
        speaker: "Harun",
        expression: "curious",
        text: "The corridor between lessons is so loud today. The poster says to write down five things you can see, but reading and writing on the spot takes me ages. Is there another way?",
        options: [
          {
            id: "mg2-s-a",
            text: "Sure â€” do it silently. Press your feet down and find five blue things without saying or writing a word.",
            feedback: {
              kind: "supportive",
              explanation:
                "Noticing doesn't need reading or speaking. Keeping it silent also means nobody has to know he's doing it.",
            },
            nextBeatId: "support",
          },
          {
            id: "mg2-s-b",
            text: "Just look at the poster a bit longer, you'll get it.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "The poster is one version of the skill, not the only one. His point was about reading under pressure, not effort.",
            },
            nextBeatId: "tricky",
          },
          {
            id: "mg2-s-c",
            text: "You'll get faster at reading if you practise while it's loud.",
            feedback: {
              kind: "tricky",
              explanation:
                "That turns a settled moment into a reading test. The grounding part is about noticing the room, not speed.",
            },
            nextBeatId: "neutral",
          },
          {
            id: "mg2-s-d",
            text: "You could trace a shape on your palm and notice what the floor feels like through your shoes.",
            feedback: {
              kind: "supportive",
              explanation:
                "Touch and pressure are quiet ways to notice where you are. They work with no paper and no audience.",
            },
            nextBeatId: "support",
          },
        ],
      },
      {
        id: "support",
        speaker: "Harun",
        text: "Silent works. But what if I can't find five of anything? The corridor's all grey.",
        options: [
          {
            id: "mg2-sup-a",
            text: "Then find three, or two. Or notice one sound and one thing your hands touch.",
            feedback: {
              kind: "supportive",
              explanation:
                "The number is a prompt, not a test. Any concrete noticing counts, even if it's smaller than five.",
            },
            nextBeatId: "end",
          },
          {
            id: "mg2-sup-b",
            text: "There must be five of something â€” look harder.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "Well-meant, but it turns the skill into a search task. Changing what he notices is easier than hunting for grey things.",
            },
            nextBeatId: "end",
          },
          {
            id: "mg2-sup-c",
            text: "Count the steps to the next doorway instead. Numbers are enough.",
            feedback: {
              kind: "supportive",
              explanation:
                "Counting steps uses the same idea â€” attention on right now â€” without needing to name objects.",
            },
            nextBeatId: "end",
          },
          {
            id: "mg2-sup-d",
            text: "Grey is a colour too. Five grey things, easy.",
            feedback: {
              kind: "tricky",
              explanation:
                "That's a neat answer, but it still asks him to do a task he said is tiring. Letting him pick the noticing is kinder.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "tricky",
        speaker: "Harun",
        text: "A boy in my form says doing that stuff is babyish. I don't want him to see me doing it.",
        options: [
          {
            id: "mg2-tr-a",
            text: "It's invisible if you want it to be. Nobody can see what you're noticing.",
            feedback: {
              kind: "supportive",
              explanation:
                "A silent move is his to keep private. He doesn't have to explain it to anyone.",
            },
            nextBeatId: "end",
          },
          {
            id: "mg2-tr-b",
            text: "Tell him it's actually really useful, he'll stop.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "That asks him to defend the skill to someone else. He didn't ask for a debate â€” he asked to do it unnoticed.",
            },
            nextBeatId: "end",
          },
          {
            id: "mg2-tr-c",
            text: "Then don't do it. Clearly you don't need it.",
            feedback: {
              kind: "tricky",
              explanation:
                "That lets another person's comment decide for him. The tool is optional, but the reason to drop it should be his.",
            },
            nextBeatId: "end",
          },
          {
            id: "mg2-tr-d",
            text: "You can save it for a quieter moment, like before registration.",
            feedback: {
              kind: "supportive",
              explanation:
                "He can move the skill to a place where nobody's watching. It's still his tool.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "neutral",
        speaker: "Harun",
        text: "My cousin says I should just listen to music in the corridor. That works for her.",
        options: [
          {
            id: "mg2-neu-a",
            text: "Then that's her move. You've already found one that fits you â€” quiet and no worksheet.",
            feedback: {
              kind: "supportive",
              explanation:
                "Different people need different things. Having a tool that fits his day matters more than copying hers.",
            },
            nextBeatId: "end",
          },
          {
            id: "mg2-neu-b",
            text: "Music's probably better anyway, it blocks the noise out.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "It might help her, but it isn't a better or worse tool for him. He gets to keep what's already working.",
            },
            nextBeatId: "end",
          },
          {
            id: "mg2-neu-c",
            text: "Try music and the palm thing at once, that'll be strongest.",
            feedback: {
              kind: "tricky",
              explanation:
                "Stacking tools can turn a small move into a performance. One simple thing is enough.",
            },
            nextBeatId: "end",
          },
          {
            id: "mg2-neu-d",
            text: "Ask her what she listens to, maybe you'll like it too.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "That's a friendly idea, but it adds a new thing to manage. He can borrow it later if he wants.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "end",
        speaker: "Harun",
        expression: "relieved",
        text: "Feet, palm, three grey things or four steps. None of it on paper. I can do that between lessons.",
        options: [
          {
            id: "mg2-e-a",
            text: "Grounding Root. You noticed the room in a way that fits you.",
            feedback: {
              kind: "supportive",
              explanation:
                "The skill belongs to him now, not to the poster. Quiet counts.",
            },
          },
          {
            id: "mg2-e-b",
            text: "And you can leave it any time.",
            feedback: {
              kind: "supportive",
              explanation:
                "Remembering that the tool is optional keeps it useful. Nothing here has to be done every day.",
            },
          },
          {
            id: "mg2-e-c",
            text: "Tomorrow you can try the worksheet too.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "Maybe, but it isn't the prize for doing it this way. Today's quiet version is the whole skill.",
            },
          },
          {
            id: "mg2-e-d",
            text: "So you didn't really need another way, then.",
            feedback: {
              kind: "tricky",
              explanation:
                "That shrinks the thing he asked for. He said the worksheet didn't fit, and a different way does.",
            },
          },
        ],
      },
    ],
    learningGoal:
      "Grounding can be done silently without reading or writing; noticing the room is a flexible skill.",
    educatorNotes: {
      learningGoals: [
        "Grounding means bringing attention to the present moment through what you can see, touch or hear.",
        "Adapt a coping tool so it does not require reading, writing or speaking aloud.",
        "Treat skills as optional and private; nobody has to perform them for others.",
      ],
      discussionQuestions: [
        "Which parts of Harun's version removed the reading and writing?",
        "Why might a silent tool feel easier to use at school? When might it not suit someone?",
      ],
      facilitationTips: [
        "Do not present the printed poster as the correct version of grounding.",
        "If players suggest making Harun do the worksheet anyway, ask what he actually said was hard.",
      ],
    },
    noteId: "note-mind-gym-2",
    estimatedMinutes: 5,
    tags: ["grounding", "quiet-skill", "accessibility"],
  },
  {
    id: "mind-gym-3",
    district: "mind-gym",
    title: "One Missed Step",
    summary:
      "Imani missed a step in a dance routine and a harsh thought about the whole show keeps repeating.",
    character: {
      name: "Imani",
      age: 17,
      pronouns: "she/her",
      background:
        "Dances with a community group on Saturdays and helps her gran at the market stall on Sundays.",
      arc: "She is trying to answer a thought that turns one missed step into a verdict on the whole performance.",
      portrait: "imani",
    },
    beats: [
      {
        id: "start",
        speaker: "Imani",
        expression: "thoughtful",
        text: "I missed a step in the middle of the routine on Saturday. Now the thought says I ruined the whole show. How do you get a thought like that to stop?",
        options: [
          {
            id: "mg3-s-a",
            text: "You don't have to stop it. Try answering it with what you actually saw â€” one missed step, and the rest of the routine happened.",
            feedback: {
              kind: "supportive",
              explanation:
                "A thought can be loud without being accurate. Checking it against what she saw gives her something steadier than arguing.",
            },
            nextBeatId: "support",
          },
          {
            id: "mg3-s-b",
            text: "One step is nothing, nobody noticed.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "It's meant to shrink the moment, but it guesses what other people noticed. What she saw herself is enough to work with.",
            },
            nextBeatId: "tricky",
          },
          {
            id: "mg3-s-c",
            text: "If you stop thinking about it, it'll go away.",
            feedback: {
              kind: "tricky",
              explanation:
                "Thoughts don't always leave on command. Making room for it and checking the story is a more workable move.",
            },
            nextBeatId: "neutral",
          },
          {
            id: "mg3-s-d",
            text: "What would you say to someone in the group who missed a step?",
            feedback: {
              kind: "supportive",
              explanation:
                "Asking about a friend borrows a kinder voice without telling her what she feels.",
            },
            nextBeatId: "support",
          },
        ],
      },
      {
        id: "support",
        speaker: "Imani",
        text: "Okay, one step. But the thought says 'you always mess up when it matters'. That's not just one step.",
        options: [
          {
            id: "mg3-sup-a",
            text: "'Always' is a big word. What are two times you got through a routine without missing one?",
            feedback: {
              kind: "supportive",
              explanation:
                "Looking for real examples tests the word 'always' without pretending the hard moment didn't happen.",
            },
            nextBeatId: "end",
          },
          {
            id: "mg3-sup-b",
            text: "You don't mess up usually, so the thought is lying.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "Calling the thought a liar might feel satisfying, but it makes the conversation about winning. Counting the actual times is clearer.",
            },
            nextBeatId: "end",
          },
          {
            id: "mg3-sup-c",
            text: "Maybe say to yourself: I missed a step and I kept dancing. Both bits are true.",
            feedback: {
              kind: "supportive",
              explanation:
                "Keeping both parts stops a reframe from turning into denial. It's a kinder sentence she can actually believe.",
            },
            nextBeatId: "end",
          },
          {
            id: "mg3-sup-d",
            text: "Just don't use the word 'always'. Problem solved.",
            feedback: {
              kind: "tricky",
              explanation:
                "Swapping the word is a tidy trick, but it doesn't touch the story behind it. The examples matter more.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "tricky",
        speaker: "Imani",
        text: "I keep replaying it in my head at school. I'd rather do literally anything else than sit with it.",
        options: [
          {
            id: "mg3-tr-a",
            text: "Then move â€” go outside for a lap or walk to the library. The thought can come along; you don't have to solve it sitting still.",
            feedback: {
              kind: "supportive",
              explanation:
                "Moving your body changes the moment without demanding the thought be gone first. It's a tool, not a promise.",
            },
            nextBeatId: "end",
          },
          {
            id: "mg3-tr-b",
            text: "Sit still and really focus on the thought until it passes.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "Staying put is one option, but she's already said it isn't working. Movement is another honest option.",
            },
            nextBeatId: "end",
          },
          {
            id: "mg3-tr-c",
            text: "If you ignore it long enough, you'll be fine.",
            feedback: {
              kind: "tricky",
              explanation:
                "That promises an ending she can't control. A walk gives her something to do now, without a guarantee.",
            },
            nextBeatId: "end",
          },
          {
            id: "mg3-tr-d",
            text: "Notice the air outside, or the smell from the cafÃ© on the way. Anything that's right here.",
            feedback: {
              kind: "supportive",
              explanation:
                "Noticing the street gives attention somewhere concrete. It can change the moment a little.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "neutral",
        speaker: "Imani",
        text: "Gran says I should just laugh it off. She means well, but it makes me feel like I shouldn't bring it up.",
        options: [
          {
            id: "mg3-neu-a",
            text: "She's trying to help. You could tell her: 'I know, but I want to say it out loud first.'",
            feedback: {
              kind: "supportive",
              explanation:
                "It keeps her gran's good intent and still makes room for Imani. Asking for a listen is a specific request.",
            },
            nextBeatId: "end",
          },
          {
            id: "mg3-neu-b",
            text: "Laughing it off is probably easiest. Do that.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "She said it leaves the thought unspoken, so telling her to laugh it off repeats the same problem.",
            },
            nextBeatId: "end",
          },
          {
            id: "mg3-neu-c",
            text: "Gran's right â€” you should be able to laugh at yourself.",
            feedback: {
              kind: "tricky",
              explanation:
                "That adds a rule about how she's meant to respond. She can laugh later if she wants; right now she said she wants to talk.",
            },
            nextBeatId: "end",
          },
          {
            id: "mg3-neu-d",
            text: "Take it outside with you. You can tell the walk about it, no audience needed.",
            feedback: {
              kind: "supportive",
              explanation:
                "Saying it out loud on a walk gives it space without a tricky conversation. It's an option, not a requirement.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "end",
        speaker: "Imani",
        expression: "thoughtful",
        text: "One step, not the whole show. 'Always' was a big word. And a walk if I need one. That's enough to start with.",
        options: [
          {
            id: "mg3-e-a",
            text: "Reframe Reed. A thought isn't a fact you have to obey.",
            feedback: {
              kind: "supportive",
              explanation:
                "She found a sentence that fits what happened. That's a skill she can reuse, not a promise about next time.",
            },
          },
          {
            id: "mg3-e-b",
            text: "You kept both bits true â€” the missed step and the rest.",
            feedback: {
              kind: "supportive",
              explanation:
                "A reframe that stays honest tends to last longer than one that argues everything away.",
            },
          },
          {
            id: "mg3-e-c",
            text: "Now you'll never think about it again, hopefully.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "That's a nice wish, but thoughts don't work on request. The useful bit is what she does when one shows up.",
            },
          },
          {
            id: "mg3-e-d",
            text: "So the whole show was fine, then.",
            feedback: {
              kind: "tricky",
              explanation:
                "That swings to the opposite extreme. Keeping the missed step in the story is what made the new thought believable.",
            },
          },
        ],
      },
    ],
    learningGoal:
      "A harsh thought is not a fact; reframe it using what actually happened and treat movement as an optional tool.",
    educatorNotes: {
      learningGoals: [
        "Identify an all-or-nothing word like 'always' and test it against specific examples.",
        "Build a reframe that keeps the true parts instead of denying the event.",
        "Use movement or noticing the environment as an optional tool, not a promise.",
      ],
      discussionQuestions: [
        "Why was 'I missed a step and I kept dancing' easier to believe than 'nothing happened'?",
        "When might moving your body be more useful than sitting and thinking?",
      ],
      facilitationTips: [
        "Keep the reframe grounded in what the character saw; avoid asking players to decide what she feels.",
        "If players choose the 'laugh it off' replies, ask what Imani said she wanted from her gran.",
      ],
    },
    noteId: "note-mind-gym-3",
    estimatedMinutes: 5,
    tags: ["reframing", "self-compassion", "movement"],
  },
];
