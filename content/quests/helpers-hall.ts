import type { Quest } from "../types";

export const helpersHallQuests: Quest[] = [
  {
    id: "helpers-hall-1",
    district: "helpers-hall",
    title: "The First Thing to Say",
    summary:
      "Sam's friend holds up a maths test and says they're done with school. Sam wants to respond without grabbing the problem and making it theirs.",
    character: {
      name: "Sam",
      age: 15,
      pronouns: "they/them",
      background:
        "Lives with their mum and younger brother, helps at the homework table in Helpers' Hall, and is known for being easy to talk to.",
      arc: "They want to support a friend without fixing, minimising or turning the conversation into their own story.",
      portrait: "sam",
    },
    beats: [
      {
        id: "start",
        speaker: "Sam",
        expression: "thoughtful",
        text: "Ali showed me their maths test and said, \"I'm done with this place.\" I've got about three seconds before I reply and I don't want to get it wrong.",
        options: [
          {
            id: "hh1-s-a",
            text: "Ask what they need right now: \"Do you want me to listen, or shall we look at what happens next?\"",
            feedback: {
              kind: "supportive",
              explanation:
                "A question gives Ali a say in what kind of help they want. Listening first doesn't mean agreeing with everything they said.",
            },
            nextBeatId: "support",
          },
          {
            id: "hh1-s-b",
            text: "\"It's one test. Loads of people get a bad mark.\"",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "That might be true, but it shrinks what Ali just said before they've had room to explain. What they need may be a minute, not a fact.",
            },
            nextBeatId: "tricky",
          },
          {
            id: "hh1-s-c",
            text: "Tell the whole story: \"I failed that test too, and here's what I did...\"",
            feedback: {
              kind: "tricky",
              explanation:
                "Well-meant, but it moves the spotlight to you. Ali said something about themselves; give them the first turn.",
            },
            nextBeatId: "neutral",
          },
          {
            id: "hh1-s-d",
            text: "\"That sounds like a lot. I'm here â€” do you want to talk here or take a walk?\"",
            feedback: {
              kind: "supportive",
              explanation:
                "Naming what was said without guessing at feelings keeps the door open. Offering two options gives Ali a small choice.",
            },
            nextBeatId: "support",
          },
        ],
      },
      {
        id: "support",
        speaker: "Sam",
        text: "Ali says they just want someone to sit with them. Then they add, \"I've got no idea what to do about the resit.\"",
        options: [
          {
            id: "hh1-sup-a",
            text: "\"Let's sit here first. When you're ready, we can write down the resit date and one thing to ask the teacher.\"",
            feedback: {
              kind: "supportive",
              explanation:
                "Company now and one small practical step later are both help. You're not being asked to solve the whole thing at once.",
            },
            nextBeatId: "end",
          },
          {
            id: "hh1-sup-b",
            text: "\"I'll sort it out for you â€” I'll email the teacher tonight.\"",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "That's generous, but it takes the conversation away from Ali. Ask before you take over, so the plan stays theirs.",
            },
            nextBeatId: "end",
          },
          {
            id: "hh1-sup-c",
            text: "\"Don't worry about it. You'll be fine next time.\"",
            feedback: {
              kind: "tricky",
              explanation:
                "That closes the subject with a promise nobody can make. Ali asked for company, and a reassurance line can feel like being hurried along.",
            },
            nextBeatId: "end",
          },
          {
            id: "hh1-sup-d",
            text: "\"Do you want me to listen, or would a second pair of eyes on the date help more?\"",
            feedback: {
              kind: "supportive",
              explanation:
                "Offering a choice keeps Ali in charge of the kind of help they get. It's a small question, not a big speech.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "tricky",
        speaker: "Sam",
        text: "Another friend says, \"If you keep hanging round with Ali you'll be dragged down too.\" That's made me hesitate.",
        options: [
          {
            id: "hh1-tr-a",
            text: "\"Thanks for looking out for me. I can care about Ali and still keep my own time.\"",
            feedback: {
              kind: "supportive",
              explanation:
                "Both things can be true at once. A boundary lets you stay a friend without disappearing into the problem.",
            },
            nextBeatId: "end",
          },
          {
            id: "hh1-tr-b",
            text: "\"Yeah, maybe I should stop replying.\"",
            feedback: {
              kind: "tricky",
              explanation:
                "That solves the awkwardness by vanishing. You can step back without cutting Ali off, and you get to decide what your limit is.",
            },
            nextBeatId: "end",
          },
          {
            id: "hh1-tr-c",
            text: "\"They're just worried about me, I suppose.\"",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "That's one reading of it, but you don't know what's behind the comment. Your own limit is still yours to set.",
            },
            nextBeatId: "end",
          },
          {
            id: "hh1-tr-d",
            text: "\"I'll check in with you lot too, so it's not only me in Ali's corner.\"",
            feedback: {
              kind: "supportive",
              explanation:
                "Sharing the caring with more people takes the weight off one friendship. You can be a friend and still have friends of your own.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "neutral",
        speaker: "Sam",
        text: "The hall's rota has a \"peer listener\" slot, and the adult running it says I can sign up. Would that make it official or something?",
        options: [
          {
            id: "hh1-neu-a",
            text: "\"A rota is useful â€” it means one person isn't on call all the time. Ask what the slot actually involves.\"",
            feedback: {
              kind: "supportive",
              explanation:
                "A named slot can make helping clearer, not heavier. Knowing the limits of the role helps you decide if it fits.",
            },
            nextBeatId: "end",
          },
          {
            id: "hh1-neu-b",
            text: "\"Only sign up if you're really sure you can handle it.\"",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "That makes it sound like a test you have to pass. Trying a slot with an adult alongside is a reasonable way to find out.",
            },
            nextBeatId: "end",
          },
          {
            id: "hh1-neu-c",
            text: "\"Don't bother. Once it's on a rota it's your job forever.\"",
            feedback: {
              kind: "tricky",
              explanation:
                "A rota is usually the opposite of that â€” it shares the turns. Assuming the worst can close off a useful bit of support.",
            },
            nextBeatId: "end",
          },
          {
            id: "hh1-neu-d",
            text: "\"Ask the adult what they do when something's too big for a peer listener.\"",
            feedback: {
              kind: "supportive",
              explanation:
                "Knowing when to pass it on is part of being useful. It also tells you who picks up when you're not the right person.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "end",
        speaker: "Sam",
        expression: "relieved",
        text: "Sit first, ask what Ali wants, write down the resit date if they ask, and share the rota. I can do that.",
        options: [
          {
            id: "hh1-e-a",
            text: "Open-Door Plant. You started with the door, not the answer.",
            feedback: {
              kind: "supportive",
              explanation:
                "Letting Ali choose what they need is the bit that changes the conversation. You can still help with the date later.",
            },
          },
          {
            id: "hh1-e-b",
            text: "You also left room for your own afternoon.",
            feedback: {
              kind: "supportive",
              explanation:
                "Being a friend doesn't require you to be available every minute. That's a limit worth keeping.",
            },
          },
          {
            id: "hh1-e-c",
            text: "Now Ali will definitely be okay.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "There's no way to know that from one conversation. What you offered was a steady presence and a choice.",
            },
          },
          {
            id: "hh1-e-d",
            text: "Next time you'll know exactly what to say.",
            feedback: {
              kind: "tricky",
              explanation:
                "Conversations rarely come with a script. You've got a few moves you can try â€” that's more useful than a perfect line.",
            },
          },
        ],
      },
    ],
    learningGoal:
      "Listen first and ask what the person needs; share the load and keep a limit of your own while you help.",
    educatorNotes: {
      learningGoals: [
        "Ask what kind of help someone wants before offering advice or taking over.",
        "Notice when well-meant responses shrink or redirect what the person said.",
        "Keep a boundary and share the load so helping doesn't become carrying it alone.",
      ],
      discussionQuestions: [
        "What changed when Sam asked Ali whether they wanted company or a practical step?",
        "Why might a rota make helping safer than one person being always available?",
      ],
      facilitationTips: [
        "Keep the grade mention ordinary; the focus is the response, not the mark.",
        "If players choose the 'I'll email the teacher' reply, ask whether Ali asked for that.",
      ],
    },
    noteId: "note-helpers-hall-1",
    estimatedMinutes: 5,
    tags: ["listening", "supporting-others", "boundaries"],
  },
  {
    id: "helpers-hall-2",
    district: "helpers-hall",
    title: "The Note in the Pencil Case",
    summary:
      "A classmate's note worries Olive. She wants to check in without keeping it to herself or trying to be the only helper.",
    character: {
      name: "Olive",
      age: 17,
      pronouns: "she/her",
      background:
        "Lives with her two mums and younger sister, takes the school's peer-listener training, and writes little notes to friends who are having a rough week.",
      arc: "She has to decide what to do with a note that sounds like the writer may not be safe.",
      portrait: "olive",
    },
    beats: [
      {
        id: "start",
        speaker: "Olive",
        expression: "thoughtful",
        text: "A note was passed to me at break: \"I can't see the point in any of this anymore.\" There's no name on it, but I think I know who wrote it.",
        options: [
          {
            id: "hh2-s-a",
            text: "Listen if they want to talk. Don't keep it secret â€” tell a trusted adult or the school counsellor straight away. If there's immediate danger, contact emergency services.",
            feedback: {
              kind: "supportive",
              explanation:
                "A note like that is a reason to bring in someone who can act, not something to hold alone. Listening and passing it on can both happen, and neither needs you to have the perfect words.",
            },
            nextBeatId: "support",
            routeToSupport: true,
          },
          {
            id: "hh2-s-b",
            text: "\"Everyone has days like this. It'll pass.\"",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "That's a common thing to say, but it shrinks the note before anyone's checked in. Taking the words seriously doesn't mean you have to know what to fix.",
            },
            nextBeatId: "tricky",
          },
          {
            id: "hh2-s-c",
            text: "\"Promise me you'll keep it between us, whatever it says.\"",
            feedback: {
              kind: "tricky",
              explanation:
                "A promise of secrecy can leave you holding something too big for one person. You can be kind and still tell an adult.",
            },
            nextBeatId: "neutral",
          },
          {
            id: "hh2-s-d",
            text: "Find the writer and ask one plain question: \"Are you safe right now?\" Then find an adult with them.",
            feedback: {
              kind: "supportive",
              explanation:
                "A short, direct check-in gives them room to answer without a speech. Staying with them while you bring in an adult keeps the next step clear.",
            },
            nextBeatId: "support",
          },
        ],
      },
      {
        id: "support",
        speaker: "Olive",
        text: "I've asked around quietly and found them. They nodded when I asked if they were safe, but they didn't say much else. The tutor's in the room next door.",
        options: [
          {
            id: "hh2-sup-a",
            text: "Stay with them and ask the tutor to join you. You don't have to get the whole story first.",
            feedback: {
              kind: "supportive",
              explanation:
                "An adult can take it from here while you keep the company you offered. You were right to check in and right to pass it on.",
            },
            nextBeatId: "end",
          },
          {
            id: "hh2-sup-b",
            text: "\"See, you're fine â€” I told you it would pass.\"",
            feedback: {
              kind: "tricky",
              explanation:
                "One nod isn't the end of the conversation, and that line could shut it down. Keep the adult involved and keep checking in.",
            },
            nextBeatId: "end",
          },
          {
            id: "hh2-sup-c",
            text: "Send a funny video to lighten the mood, then leave it there.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "A kind thought, but it moves away from what the note said. Company and a trusted adult are steadier than a change of subject.",
            },
            nextBeatId: "end",
          },
          {
            id: "hh2-sup-d",
            text: "Ask them what would help in the next ten minutes, while the tutor comes in.",
            feedback: {
              kind: "supportive",
              explanation:
                "A small, immediate question gives them a choice without a lot of pressure. The adult still needs the note and the words in it.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "tricky",
        speaker: "Olive",
        text: "Two people in the corridor say I'm making a fuss over a note. One of them says I should just forget I saw it.",
        options: [
          {
            id: "hh2-tr-a",
            text: "You can't un-see it. Passing it to an adult isn't a fuss â€” it's what the note asked for.",
            feedback: {
              kind: "supportive",
              explanation:
                "Acting on a concern is not the same as making a scene. You can keep it quiet without keeping it secret.",
            },
            nextBeatId: "end",
          },
          {
            id: "hh2-tr-b",
            text: "They're probably right. It was only a note.",
            feedback: {
              kind: "tricky",
              explanation:
                "It's easy to talk yourself out of acting once other people shrug. The note is still worth handing to someone who can respond.",
            },
            nextBeatId: "end",
          },
          {
            id: "hh2-tr-c",
            text: "Argue with them until they admit you're right.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "That turns the moment into a debate about you. The person who wrote the note needs the adult more than the corridor needs a winner.",
            },
            nextBeatId: "end",
          },
          {
            id: "hh2-tr-d",
            text: "Walk away from the argument and go to the tutor. You can explain it once, calmly.",
            feedback: {
              kind: "supportive",
              explanation:
                "Leaving the debate doesn't mean dropping the concern. One calm retelling to an adult does more than a crowd deciding who's right.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "neutral",
        speaker: "Olive",
        text: "Mum's due to pick me up. I don't want to be late and I don't want to leave the tutor with this on their own.",
        options: [
          {
            id: "hh2-neu-a",
            text: "Tell the tutor what you saw before you go â€” even five minutes is enough to hand it over.",
            feedback: {
              kind: "supportive",
              explanation:
                "A short handover gives the adult what they need and lets you keep your plans. You don't have to stay all evening to have helped.",
            },
            nextBeatId: "end",
          },
          {
            id: "hh2-neu-b",
            text: "Wait until tomorrow so everyone's had a chance to calm down.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "Waiting might feel gentler, but the note doesn't wait. Passing it on now doesn't commit you to anything beyond that handover.",
            },
            nextBeatId: "end",
          },
          {
            id: "hh2-neu-c",
            text: "Text mum that you're staying late and don't say why.",
            feedback: {
              kind: "tricky",
              explanation:
                "That leaves your own adult without context and doesn't help the tutor. A sentence to each of them is enough.",
            },
            nextBeatId: "end",
          },
          {
            id: "hh2-neu-d",
            text: "Ask the tutor to let you know how it's going, if they're able to.",
            feedback: {
              kind: "supportive",
              explanation:
                "Handing over doesn't mean you stop caring. Being told a little, when they can, gives you a way to keep checking in.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "end",
        speaker: "Olive",
        expression: "relieved",
        text: "The tutor's with them now. I handed over the note, told mum where I was, and I'm going home. I didn't have to be the only one.",
        options: [
          {
            id: "hh2-e-a",
            text: "Pass-It-On Fern. You listened, then you passed it on.",
            feedback: {
              kind: "supportive",
              explanation:
                "That's the whole move: notice, check in, bring in someone who can act. It's a pattern you can use again.",
            },
          },
          {
            id: "hh2-e-b",
            text: "And you told your mum where you were.",
            feedback: {
              kind: "supportive",
              explanation:
                "Your own adult gets to be part of this too. You don't have to disappear into someone else's problem to be useful.",
            },
          },
          {
            id: "hh2-e-c",
            text: "Now it's sorted, you can stop thinking about it.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "Handing over is a real step, but you may still think about them. That's allowed â€” a short check-in later is fine.",
            },
          },
          {
            id: "hh2-e-d",
            text: "Next time, keep it to yourself until you know exactly what to say.",
            feedback: {
              kind: "tricky",
              explanation:
                "Waiting for the perfect words can cost the time when an adult could act. You already had enough to pass it on.",
            },
          },
        ],
      },
    ],
    learningGoal:
      "When a note suggests someone may not be safe, check in, don't keep it secret, and bring in a trusted adult straight away.",
    educatorNotes: {
      learningGoals: [
        "Treat a note that suggests someone may not be safe as a reason to check in and involve an adult right away.",
        "Listening and passing it on can happen together; you don't need perfect words.",
        "Know that emergency services are for immediate danger.",
      ],
      discussionQuestions: [
        "What did Olive do before she knew who wrote the note?",
        "Why can keeping something secret feel kind and still not be helpful?",
        "Who are two adults Olive could tell at school?",
      ],
      facilitationTips: [
        "Do not discuss methods or details; keep the focus on the words and the handover.",
        "If a player says they are worried about their own safety, follow your setting's process.",
        "Remind players that emergency services are for immediate danger.",
      ],
    },
    noteId: "note-helpers-hall-2",
    estimatedMinutes: 6,
    tags: ["checking-in", "safety", "trusted-adults"],
    safetyTopic: true,
  },
  {
    id: "helpers-hall-3",
    district: "helpers-hall",
    title: "The Lunch You Keep Moving",
    summary:
      "Ben keeps postponing lunch to answer messages from a friend. The hall's table has room for him too.",
    character: {
      name: "Ben",
      age: 16,
      pronouns: "he/him",
      background:
        "Lives with his dad and stepsister, walks to school, and is the person his friends message first when something goes wrong.",
      arc: "He's learning that looking after himself doesn't make him a bad friend.",
      portrait: "ben",
    },
    beats: [
      {
        id: "start",
        speaker: "Ben",
        expression: "thoughtful",
        text: "I've moved lunch three times this week because Jay keeps messaging me. I know I should eat, but if I don't reply they'll think I don't care.",
        options: [
          {
            id: "hh3-s-a",
            text: "\"You can care and still eat. Try: 'I'm at lunch â€” I'll message you at one.'\"",
            feedback: {
              kind: "supportive",
              explanation:
                "A short note tells Jay you've got them without disappearing. A time you can actually keep is more reliable than being always on.",
            },
            nextBeatId: "support",
          },
          {
            id: "hh3-s-b",
            text: "Just eat faster and reply in between.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "That treats lunch as a gap to squeeze through. It might work once, but it doesn't leave you much of a break.",
            },
            nextBeatId: "tricky",
          },
          {
            id: "hh3-s-c",
            text: "If you stop replying, they'll find someone else. That's probably better for everyone.",
            feedback: {
              kind: "tricky",
              explanation:
                "That swings from always available to vanishing. You can tell Jay what you can do instead of guessing how they'll react.",
            },
            nextBeatId: "neutral",
          },
          {
            id: "hh3-s-d",
            text: "\"Tell Jay you're taking twenty minutes and ask what would help after.\"",
            feedback: {
              kind: "supportive",
              explanation:
                "A bounded pause with a return time keeps the friendship intact. You get a break and they get an answer.",
            },
            nextBeatId: "support",
          },
        ],
      },
      {
        id: "support",
        speaker: "Ben",
        text: "I sent the message. Jay replied \"okay\" and then sent three more. Now I feel guilty about the sandwich I haven't eaten.",
        options: [
          {
            id: "hh3-sup-a",
            text: "\"Okay\" is an answer. Eat the sandwich, then reply to the three when you're done.",
            feedback: {
              kind: "supportive",
              explanation:
                "Their reply didn't ask you to skip lunch. Taking the break you said you'd take makes the boundary real.",
            },
            nextBeatId: "end",
          },
          {
            id: "hh3-sup-b",
            text: "Maybe read them while you eat. That counts as lunch.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "That's a compromise, but your head's still in the messages. A real break is allowed to be a break.",
            },
            nextBeatId: "end",
          },
          {
            id: "hh3-sup-c",
            text: "You should've explained why lunch matters so much.",
            feedback: {
              kind: "tricky",
              explanation:
                "That adds a job to an already busy moment. A simple 'I'll reply at one' was enough â€” no justification needed.",
            },
            nextBeatId: "end",
          },
          {
            id: "hh3-sup-d",
            text: "Put the phone face down for ten minutes. The messages will still be there.",
            feedback: {
              kind: "supportive",
              explanation:
                "Nothing disappears while you eat. Ten minutes is a small, doable version of a break.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "tricky",
        speaker: "Ben",
        text: "Someone at the hall said, \"If you're the helper, you're not allowed to be tired.\" I laughed, but it's stuck.",
        options: [
          {
            id: "hh3-tr-a",
            text: "Helpers need breaks too. Being tired doesn't cancel out the help you've given.",
            feedback: {
              kind: "supportive",
              explanation:
                "That comment sets a rule nobody actually has to follow. Rest is part of looking after people, not a reward for finishing.",
            },
            nextBeatId: "end",
          },
          {
            id: "hh3-tr-b",
            text: "They've got a point. You should push through.",
            feedback: {
              kind: "tricky",
              explanation:
                "That's a rule that quietly runs you down. You can help and still have limits.",
            },
            nextBeatId: "end",
          },
          {
            id: "hh3-tr-c",
            text: "Laugh it off. They didn't mean anything by it.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "Probably a joke, but it's still fair to notice that it landed. You don't have to argue to take your break.",
            },
            nextBeatId: "end",
          },
          {
            id: "hh3-tr-d",
            text: "Ask the adult at the hall to take the next message with you.",
            feedback: {
              kind: "supportive",
              explanation:
                "Sharing a turn means you can step away without wondering what happens. The hall is meant to have more than one helper.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "neutral",
        speaker: "Ben",
        text: "There's a rota at the hall and a box for messages. I've never used either â€” it feels like admitting I can't cope.",
        options: [
          {
            id: "hh3-neu-a",
            text: "Using the rota is how the hall works. It's a plan, not a confession.",
            feedback: {
              kind: "supportive",
              explanation:
                "A shared system exists so nobody is on their own. Putting a name on a rota is a practical move.",
            },
            nextBeatId: "end",
          },
          {
            id: "hh3-neu-b",
            text: "Only use it if it gets really bad.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "Waiting until it's big makes the help feel heavier than it needs to be. A quiet turn on the rota is allowed now.",
            },
            nextBeatId: "end",
          },
          {
            id: "hh3-neu-c",
            text: "Leave the box alone. Someone might think you're slacking.",
            feedback: {
              kind: "tricky",
              explanation:
                "That hands your break over to other people's opinions. The box is there for exactly this.",
            },
            nextBeatId: "end",
          },
          {
            id: "hh3-neu-d",
            text: "Try one lunch shift off this week and see how the rota handles it.",
            feedback: {
              kind: "supportive",
              explanation:
                "A small test tells you more than guessing. If it works, you've found a break you can keep.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "end",
        speaker: "Ben",
        expression: "relieved",
        text: "Sandwich first, messages at one, rota on Thursday. Jay gets an answer and I get lunch. Turns out I can do both.",
        options: [
          {
            id: "hh3-e-a",
            text: "Own-Oxygen Flower. You kept your own break in the plan.",
            feedback: {
              kind: "supportive",
              explanation:
                "Both things mattered, and you found a version that holds them. That's a skill, not a small thing.",
            },
          },
          {
            id: "hh3-e-b",
            text: "And you didn't have to explain yourself to Jay.",
            feedback: {
              kind: "supportive",
              explanation:
                "A short 'I'll reply at one' was enough. Boundaries don't need a long defence.",
            },
          },
          {
            id: "hh3-e-c",
            text: "Now Jay won't message you so much.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "That might happen or it might not. What you control is the reply you send and the break you keep.",
            },
          },
          {
            id: "hh3-e-d",
            text: "Next time, just ignore your phone all afternoon.",
            feedback: {
              kind: "tricky",
              explanation:
                "That's the other extreme â€” no reply at all. A time you'll get back to them is easier for everyone.",
            },
          },
        ],
      },
    ],
    learningGoal:
      "You can support a friend and keep your own breaks; a clear return time and a shared rota help you do both.",
    educatorNotes: {
      learningGoals: [
        "Set a small boundary with a clear time you'll get back to someone.",
        "Recognise that rest is part of helping, not a reward for finishing.",
        "Use shared systems such as a rota so one person isn't always on call.",
      ],
      discussionQuestions: [
        "What did \"I'll message you at one\" do that silence wouldn't?",
        "Why might a rota make it easier to take a break?",
      ],
      facilitationTips: [
        "Keep Jay's messages ordinary; the focus is Ben's boundary, not a crisis.",
        "If players suggest cutting the friend off, ask about a middle option with a return time.",
      ],
    },
    noteId: "note-helpers-hall-3",
    estimatedMinutes: 5,
    tags: ["self-care", "boundaries", "shared-help"],
  },
];
