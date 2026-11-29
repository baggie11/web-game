import type { Quest } from "../types";

export const reflectionTowerQuests: Quest[] = [
  {
    id: "reflection-tower-1",
    district: "reflection-tower",
    title: "Plain Words on the Poster",
    summary:
      "Cherry is making a wellbeing poster and her cousin says \"mental health\" is only for people who are really unwell.",
    character: {
      name: "Cherry",
      age: 15,
      pronouns: "she/her",
      background:
        "Lives with her grandad and older cousin, draws for the school noticeboard, and asks a lot of questions at the tower's open stair.",
      arc: "She wants a plain way to explain that everyone has mental health, without turning it into a big claim.",
      portrait: "cherry",
    },
    beats: [
      {
        id: "start",
        speaker: "Cherry",
        expression: "thoughtful",
        text: "My cousin saw my poster and said, \"Mental health is for people who are really bad.\" I said everyone has it and now I can't think how to explain why.",
        options: [
          {
            id: "rt1-s-a",
            text: "Try: \"Everyone has mental health, a bit like everyone has physical health. It's about how we think, feel and get through the day.\"",
            feedback: {
              kind: "supportive",
              explanation:
                "Plain words do more work than a big slogan. It's a description that includes everyone, not a label for one group.",
            },
            nextBeatId: "support",
          },
          {
            id: "rt1-s-b",
            text: "Just say it's complicated and change the subject.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "That avoids the argument, but it leaves your cousin with the same idea. A simple sentence is enough to offer.",
            },
            nextBeatId: "tricky",
          },
          {
            id: "rt1-s-c",
            text: "Tell them they're wrong and walk off.",
            feedback: {
              kind: "tricky",
              explanation:
                "That wins the moment and loses the conversation. A question back might show what they meant by 'really bad'.",
            },
            nextBeatId: "neutral",
          },
          {
            id: "rt1-s-d",
            text: "Ask what they think \"really bad\" means, then use their words to explain the everyday bit.",
            feedback: {
              kind: "supportive",
              explanation:
                "Starting from their idea makes the explanation easier to hear. You still get to say what you think.",
            },
            nextBeatId: "support",
          },
        ],
      },
      {
        id: "support",
        speaker: "Cherry",
        text: "My cousin says, \"But I'm fine. I don't need mental health.\" How do I answer without telling them how they feel?",
        options: [
          {
            id: "rt1-sup-a",
            text: "You don't need to tell them how they feel. Try: \"Me neither, in the way you mean. I still have days that are more effort.\"",
            feedback: {
              kind: "supportive",
              explanation:
                "Speaking from your own experience avoids deciding what's true for them. It shows the everyday version without a label.",
            },
            nextBeatId: "end",
          },
          {
            id: "rt1-sup-b",
            text: "Say \"everyone needs it really\" and leave it at that.",
            feedback: {
              kind: "tricky",
              explanation:
                "That's a true idea, but it sounds like an argument when it's said with no example. One ordinary example makes it clearer.",
            },
            nextBeatId: "end",
          },
          {
            id: "rt1-sup-c",
            text: "Nod and put the poster away. Not worth it.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "You can stop a conversation, but this one has an easy answer. A short example doesn't have to turn into a debate.",
            },
            nextBeatId: "end",
          },
          {
            id: "rt1-sup-d",
            text: "Ask: \"What do you call it when a week feels like a lot?\" Let them answer.",
            feedback: {
              kind: "supportive",
              explanation:
                "Their own words can show that ups and downs are normal. You're asking, not telling.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "tricky",
        speaker: "Cherry",
        text: "Someone at school wrote \"that's so mental\" as a joke about a broken locker. It made me wince, but I don't want to be the humour police.",
        options: [
          {
            id: "rt1-tr-a",
            text: "\"I know you meant it as a joke, but that phrase gets used about people too.\"",
            feedback: {
              kind: "supportive",
              explanation:
                "Naming the problem without naming the person gives them room to respond. Language shapes whether people feel safe asking for help.",
            },
            nextBeatId: "end",
          },
          {
            id: "rt1-tr-b",
            text: "Laugh along. It's only a joke.",
            feedback: {
              kind: "tricky",
              explanation:
                "Joining in can make the phrase feel normal to use. You don't have to make a speech to not join in.",
            },
            nextBeatId: "end",
          },
          {
            id: "rt1-tr-c",
            text: "Report them straight away and don't say anything.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "Skipping the conversation is an option, but a short comment often lands better than silence. You can still ask an adult if it keeps happening.",
            },
            nextBeatId: "end",
          },
          {
            id: "rt1-tr-d",
            text: "Ask what they meant by it â€” sometimes people don't realise the phrase has a history.",
            feedback: {
              kind: "supportive",
              explanation:
                "A question gives them a chance to think about the words. It's less heated than an accusation.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "neutral",
        speaker: "Cherry",
        text: "Grandad says people talked differently when he was at school. Maybe this is just a word thing.",
        options: [
          {
            id: "rt1-neu-a",
            text: "Words do change, and they still matter now. The point isn't the word itself â€” it's whether people feel safe asking for help.",
            feedback: {
              kind: "supportive",
              explanation:
                "That keeps the focus on the effect of language, not on being correct. Both things can be true at once.",
            },
            nextBeatId: "end",
          },
          {
            id: "rt1-neu-b",
            text: "He's probably right. Just don't use the word at all.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "Avoiding the word is one choice, but it doesn't answer your cousin. You can use plain words carefully instead.",
            },
            nextBeatId: "end",
          },
          {
            id: "rt1-neu-c",
            text: "Older people never get this stuff. Drop it.",
            feedback: {
              kind: "tricky",
              explanation:
                "That closes the conversation by writing off a whole group. Grandad's point about changing words is still worth hearing.",
            },
            nextBeatId: "end",
          },
          {
            id: "rt1-neu-d",
            text: "Ask him what words people used, then compare them with your poster.",
            feedback: {
              kind: "supportive",
              explanation:
                "His view gives you material, not an argument. You can decide what belongs on the poster.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "end",
        speaker: "Cherry",
        expression: "relieved",
        text: "New poster line: \"Everyone has mental health, like everyone has physical health. Ups and downs are normal.\" I can say that out loud.",
        options: [
          {
            id: "rt1-e-a",
            text: "Plain-Words Plant. You explained it without labelling anyone.",
            feedback: {
              kind: "supportive",
              explanation:
                "The sentence is about something everybody has, not about who's 'okay'. That's what makes it easy to say.",
            },
          },
          {
            id: "rt1-e-b",
            text: "And you left the joke alone without laughing along.",
            feedback: {
              kind: "supportive",
              explanation:
                "You gave them a chance to hear it differently. Small comments can change what feels safe to say.",
            },
          },
          {
            id: "rt1-e-c",
            text: "Now your cousin will completely get it.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "One conversation rarely settles it. You gave them a plain answer they can come back to.",
            },
          },
          {
            id: "rt1-e-d",
            text: "Next time, make the poster longer and explain everything.",
            feedback: {
              kind: "tricky",
              explanation:
                "A longer poster isn't necessarily clearer. One good sentence can do the job.",
            },
          },
        ],
      },
    ],
    learningGoal:
      "Describe mental health in plain words as something everyone has, and notice how everyday language can affect whether people feel safe asking for help.",
    educatorNotes: {
      learningGoals: [
        "Explain mental health as something everyone has, like physical health.",
        "Use everyday examples instead of labels for people.",
        "Notice how phrases used as jokes can affect whether someone feels safe asking for help.",
      ],
      discussionQuestions: [
        "What did Cherry's 'everyday bit' example add to the word 'everyone'?",
        "Why might a question work better than 'you're wrong' here?",
      ],
      facilitationTips: [
        "Keep the conversation about language and meaning; don't ask players to decide if anyone is unwell.",
        "If players bring up a word they've heard used as an insult, keep it general and avoid repeating it.",
      ],
    },
    noteId: "note-reflection-tower-1",
    estimatedMinutes: 5,
    tags: ["mental-health-literacy", "language", "stigma"],
  },
  {
    id: "reflection-tower-2",
    district: "reflection-tower",
    title: "Not Tough Enough",
    summary:
      "A school paper comment says a student who left a club early \"wasn't tough enough\". Xavier is writing a reply and wants words that don't make things worse.",
    character: {
      name: "Xavier",
      age: 16,
      pronouns: "he/him",
      background:
        "Lives with his two dads and a rescue dog, writes the \"Over the Wall\" column for the school paper, and usually finds the funny angle.",
      arc: "He wants to say that taking a break is normal without turning the reply into a fight.",
      portrait: "xavier",
    },
    beats: [
      {
        id: "start",
        speaker: "Xavier",
        expression: "thoughtful",
        text: "Someone commented on our paper that Maya leaving the chess club early means she \"isn't tough enough\". I've got to write a reply by Friday.",
        options: [
          {
            id: "rt2-s-a",
            text: "Say what you know: she had a lot on that week, and taking a break is a normal thing to do. Leave her the choice of what to share.",
            feedback: {
              kind: "supportive",
              explanation:
                "Sticking to what's stated avoids deciding what's going on for her. It also answers the comment without exposing her.",
            },
            nextBeatId: "support",
          },
          {
            id: "rt2-s-b",
            text: "Write that everyone's tough in their own way and move on.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "That's a kind thought, but it doesn't answer the phrase itself. Naming why the comment lands differently is clearer.",
            },
            nextBeatId: "tricky",
          },
          {
            id: "rt2-s-c",
            text: "Write back calling the commenter a coward. That'll show them.",
            feedback: {
              kind: "tricky",
              explanation:
                "That repeats the same move in reverse. The reply should be about the words, not about who wrote them.",
            },
            nextBeatId: "neutral",
          },
          {
            id: "rt2-s-d",
            text: "Ask Maya first what she'd be comfortable with you saying.",
            feedback: {
              kind: "supportive",
              explanation:
                "She gets to decide what's public. Asking first is a small step that keeps trust intact.",
            },
            nextBeatId: "support",
          },
        ],
      },
      {
        id: "support",
        speaker: "Xavier",
        text: "Maya says, \"I'm fine with you saying I needed a break. Just don't say why.\" The commenter's posted it again.",
        options: [
          {
            id: "rt2-sup-a",
            text: "Keep it to the words: \"Needing a break is normal. 'Not tough enough' isn't a fair thing to say.\"",
            feedback: {
              kind: "supportive",
              explanation:
                "That addresses the comment without sharing anything Maya didn't ask to share. It's short enough to publish.",
            },
            nextBeatId: "end",
          },
          {
            id: "rt2-sup-b",
            text: "Tell them exactly why Maya left so they'll stop.",
            feedback: {
              kind: "tricky",
              explanation:
                "That answers the comment by giving away her story. She's already said what she wants out of it.",
            },
            nextBeatId: "end",
          },
          {
            id: "rt2-sup-c",
            text: "Delete the comment and pretend it wasn't there.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "Clearing one comment doesn't change the idea behind it. A short reply can say something useful without a row.",
            },
            nextBeatId: "end",
          },
          {
            id: "rt2-sup-d",
            text: "Ask an adult to check the reply before it goes up.",
            feedback: {
              kind: "supportive",
              explanation:
                "A second pair of eyes helps you keep it fair and within what Maya agreed to. That's a sensible step, not a delay.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "tricky",
        speaker: "Xavier",
        text: "My dad says the paper should just not reply â€” \"if you feed it, it grows\". I can see his point.",
        options: [
          {
            id: "rt2-tr-a",
            text: "He's got a point about not feeding a pile-on. A reply about the words, not the person, is a different thing.",
            feedback: {
              kind: "supportive",
              explanation:
                "You can choose not to escalate and still say something. The length and the target are what matter.",
            },
            nextBeatId: "end",
          },
          {
            id: "rt2-tr-b",
            text: "He's right. Delete the whole draft.",
            feedback: {
              kind: "tricky",
              explanation:
                "Walking away is allowed, but it leaves the comment as the last word. You already offered a version that doesn't feed the row.",
            },
            nextBeatId: "end",
          },
          {
            id: "rt2-tr-c",
            text: "Argue with him until he agrees with you.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "That turns a useful caution into a row at home. You can take the caution and still make your own choice.",
            },
            nextBeatId: "end",
          },
          {
            id: "rt2-tr-d",
            text: "Show him the two-sentence draft and ask which line feeds it, if any.",
            feedback: {
              kind: "supportive",
              explanation:
                "A concrete draft is easier to judge than an idea. He might spot a line you can cut.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "neutral",
        speaker: "Xavier",
        text: "A year 7 reader says they liked the reply idea but worried it'll make the paper look \"soft\".",
        options: [
          {
            id: "rt2-neu-a",
            text: "You can be clear and still be kind. Saying 'that phrase isn't fair' isn't soft â€” it's a specific objection.",
            feedback: {
              kind: "supportive",
              explanation:
                "Firmness doesn't have to sound harsh. Naming the exact line keeps the reply strong without a personal attack.",
            },
            nextBeatId: "end",
          },
          {
            id: "rt2-neu-b",
            text: "Maybe add a joke so it doesn't sound serious.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "A joke could soften it, but it might also blur the point. Straight words are allowed in a school paper.",
            },
            nextBeatId: "end",
          },
          {
            id: "rt2-neu-c",
            text: "Prove it by writing something harsher.",
            feedback: {
              kind: "tricky",
              explanation:
                "That takes the reply back to the tone you're objecting to. The point is the words, not winning a toughness contest.",
            },
            nextBeatId: "end",
          },
          {
            id: "rt2-neu-d",
            text: "Ask them which sentence they'd change, and keep what works.",
            feedback: {
              kind: "supportive",
              explanation:
                "Their worry gives you something practical to check. You still decide what goes out.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "end",
        speaker: "Xavier",
        expression: "relieved",
        text: "Two sentences, Maya's okay with them, dad's seen the draft. The paper goes out tomorrow.",
        options: [
          {
            id: "rt2-e-a",
            text: "Stigma Shield Fern. You changed the words without outing anyone.",
            feedback: {
              kind: "supportive",
              explanation:
                "You kept the focus on the comment and left Maya's story hers. That's what made the reply usable.",
            },
          },
          {
            id: "rt2-e-b",
            text: "And you kept it short.",
            feedback: {
              kind: "supportive",
              explanation:
                "Short replies are easier to check and easier to stand behind. Not every point needs a whole column.",
            },
          },
          {
            id: "rt2-e-c",
            text: "Now nobody will ever write that again.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "One reply can't guarantee that. What it can do is offer a different line next to the comment.",
            },
          },
          {
            id: "rt2-e-d",
            text: "You should've argued with the commenter in the comments too.",
            feedback: {
              kind: "tricky",
              explanation:
                "That pulls the reply back into the thread. The published version already says what you wanted to say.",
            },
          },
        ],
      },
    ],
    learningGoal:
      "Challenge stigmatising language with a short, specific reply that respects the person's privacy, and recognise that ups and downs are normal.",
    educatorNotes: {
      learningGoals: [
        "Respond to the words of a stigmatising comment without attacking the person who wrote it.",
        "Respect what the person concerned wants shared before publishing anything.",
        "Recognise that needing a break is a normal part of everyday ups and downs.",
      ],
      discussionQuestions: [
        "Why did checking with Maya first matter more than writing a clever reply?",
        "What made a two-sentence response stronger than a long one?",
      ],
      facilitationTips: [
        "Keep the comment general; don't add labels for people into the discussion.",
        "If players suggest sharing private details to win the argument, ask what Maya agreed to.",
      ],
    },
    noteId: "note-reflection-tower-2",
    estimatedMinutes: 5,
    tags: ["stigma", "language", "privacy"],
  },
  {
    id: "reflection-tower-3",
    district: "reflection-tower",
    title: "The Empty Seat on the Stair",
    summary:
      "Uma's friend has stopped coming to the tower's open stair and wrote that they can't see a reason to get up in the morning. Uma wants to check in and find the right help.",
    character: {
      name: "Uma",
      age: 18,
      pronouns: "she/her",
      background:
        "Lives with her aunt and cousin in the flat above the library, helps run the tower's open stair on Wednesdays, and is saving for a place of her own.",
      arc: "She's deciding what to do when a friend's words worry her, and how to say that extra support is a sensible move.",
      portrait: "uma",
    },
    beats: [
      {
        id: "start",
        speaker: "Uma",
        expression: "thoughtful",
        text: "Kai hasn't been to the open stair in three weeks. Last night they messaged, \"I can't see a reason to get up in the morning.\" I've re-read it about ten times.",
        options: [
          {
            id: "rt3-s-a",
            text: "Listen if they'll talk. Don't keep it secret â€” tell a trusted adult or the school counsellor straight away. If there's immediate danger, contact emergency services.",
            feedback: {
              kind: "supportive",
              explanation:
                "A message like this needs more than one person holding it. Listening and telling an adult can happen together, and you don't need to know what to fix first.",
            },
            nextBeatId: "support",
            routeToSupport: true,
          },
          {
            id: "rt3-s-b",
            text: "Everyone gets like that sometimes. Give it a week.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "Ups and downs are normal, but that line can shrink what they actually wrote. Taking it seriously doesn't mean deciding what's wrong.",
            },
            nextBeatId: "tricky",
          },
          {
            id: "rt3-s-c",
            text: "Promise them you won't tell anyone they showed you that.",
            feedback: {
              kind: "tricky",
              explanation:
                "That would leave you holding it alone. You can keep their details private and still bring in someone who can help.",
            },
            nextBeatId: "neutral",
          },
          {
            id: "rt3-s-d",
            text: "Reply simply: \"I saw your message. Are you safe right now?\" Then tell an adult you trust.",
            feedback: {
              kind: "supportive",
              explanation:
                "A short check-in gives them a chance to answer in their own words. Telling an adult means you're not the only one responding.",
            },
            nextBeatId: "support",
          },
        ],
      },
      {
        id: "support",
        speaker: "Uma",
        text: "Kai replied \"I don't know\" and then \"don't make a big thing of it\". The counsellor's office is downstairs.",
        options: [
          {
            id: "rt3-sup-a",
            text: "Say \"I'm not making a big thing of it, I'm staying with you. Can we go downstairs together?\"",
            feedback: {
              kind: "supportive",
              explanation:
                "That keeps the offer of company without arguing about the size of the problem. Going together makes the next step smaller.",
            },
            nextBeatId: "end",
          },
          {
            id: "rt3-sup-b",
            text: "Fine. I won't say anything then.",
            feedback: {
              kind: "tricky",
              explanation:
                "That backs off at exactly the wrong moment. You can respect their words and still involve an adult.",
            },
            nextBeatId: "end",
          },
          {
            id: "rt3-sup-c",
            text: "Send them a list of things to try at home.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "Practical ideas have a place, but the message called for a check-in first. Let the counsellor help work out what fits.",
            },
            nextBeatId: "end",
          },
          {
            id: "rt3-sup-d",
            text: "Ask an adult to sit with you both while you decide what Kai wants to say.",
            feedback: {
              kind: "supportive",
              explanation:
                "An adult can take the lead while you keep the friendship. You don't have to choose between helping and passing it on.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "tricky",
        speaker: "Uma",
        text: "My cousin says asking a counsellor is an overreaction. \"They just need to get on with it,\" they said.",
        options: [
          {
            id: "rt3-tr-a",
            text: "Extra support isn't an overreaction. It's something people use when the ordinary stuff isn't enough.",
            feedback: {
              kind: "supportive",
              explanation:
                "Asking for help is a sensible move, not a failure. Needing more than friends can provide says nothing bad about anyone.",
            },
            nextBeatId: "end",
          },
          {
            id: "rt3-tr-b",
            text: "Maybe they're right. I'll wait and see.",
            feedback: {
              kind: "tricky",
              explanation:
                "Waiting feels easier, but the message is still there. Passing it to someone who can respond doesn't have to be a big declaration.",
            },
            nextBeatId: "end",
          },
          {
            id: "rt3-tr-c",
            text: "Tell your cousin they're wrong about everything.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "That turns the concern into a family argument. You can disagree about the next step without winning the whole debate.",
            },
            nextBeatId: "end",
          },
          {
            id: "rt3-tr-d",
            text: "Ask your cousin what they'd do if the message was from someone they cared about.",
            feedback: {
              kind: "supportive",
              explanation:
                "That turns a slogan into a real situation. It may help them see why you're acting.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "neutral",
        speaker: "Uma",
        text: "Kai says they don't want anyone \"making a fuss\". I also don't want to be the person who did nothing.",
        options: [
          {
            id: "rt3-neu-a",
            text: "You can be quiet about it and still tell an adult. Those aren't the same thing.",
            feedback: {
              kind: "supportive",
              explanation:
                "Keeping it calm is kind. Keeping it secret is what leaves you carrying it alone.",
            },
            nextBeatId: "end",
          },
          {
            id: "rt3-neu-b",
            text: "Wait until they ask you to help.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "They may not ask in words, and the message is already a signal. A gentle check-in now is allowed.",
            },
            nextBeatId: "end",
          },
          {
            id: "rt3-neu-c",
            text: "Tell the whole open stair so everyone can keep an eye on them.",
            feedback: {
              kind: "tricky",
              explanation:
                "That shares Kai's words with people who don't need them. Tell the adults who can act and keep the circle small.",
            },
            nextBeatId: "end",
          },
          {
            id: "rt3-neu-d",
            text: "Ask Kai who they'd be okay with you telling, while making sure an adult knows today.",
            feedback: {
              kind: "supportive",
              explanation:
                "Giving them a say respects their privacy. The adult still needs to know now, whatever Kai prefers.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "end",
        speaker: "Uma",
        expression: "relieved",
        text: "The counsellor's coming up with me. Kai's not coming, but they said I could sit with them after. I told my aunt where I was going.",
        options: [
          {
            id: "rt3-e-a",
            text: "Extra-Help Clover. You treated extra support as a sensible move.",
            feedback: {
              kind: "supportive",
              explanation:
                "Passing it on doesn't mean you stopped caring. You found the right person while staying a friend.",
            },
          },
          {
            id: "rt3-e-b",
            text: "And you kept Kai's words to the people who need to know.",
            feedback: {
              kind: "supportive",
              explanation:
                "A small circle is kinder than a group chat. You were careful with something that was shared with you.",
            },
          },
          {
            id: "rt3-e-c",
            text: "Now Kai will want to come back to the stair.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "That would be nice, but you can't know it from one conversation. What matters is that help is available when they want it.",
            },
          },
          {
            id: "rt3-e-d",
            text: "Next time, keep waiting until they ask directly.",
            feedback: {
              kind: "tricky",
              explanation:
                "They didn't ask directly this time, and you still did the right thing. A check-in doesn't need permission to be kind.",
            },
          },
        ],
      },
    ],
    learningGoal:
      "When someone's words suggest they may not be safe, check in and bring in a trusted adult straight away; extra support is sensible, not an overreaction.",
    educatorNotes: {
      learningGoals: [
        "Check in plainly and involve a trusted adult or school counsellor when a message suggests someone may not be safe.",
        "Explain that extra support is a sensible step, not an overreaction.",
        "Keep the circle of people who know small, while making sure an adult acts.",
      ],
      discussionQuestions: [
        "What did Uma do that was both private and not secret?",
        "How did \"I'm staying with you\" differ from \"don't make a big thing of it\"?",
      ],
      facilitationTips: [
        "Don't discuss methods or details; stay with the words and the handover.",
        "If a player says they're worried about their own safety, follow your setting's process.",
        "Remind players that emergency services are for immediate danger.",
      ],
    },
    noteId: "note-reflection-tower-3",
    estimatedMinutes: 6,
    tags: ["extra-help", "safety", "trusted-adults"],
    safetyTopic: true,
  },
];
