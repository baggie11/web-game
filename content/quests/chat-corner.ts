import type { Quest } from "../types";

export const chatCornerQuests: Quest[] = [
  {
    id: "chat-corner-1",
    district: "chat-corner",
    title: "A Full Stop in the Group Chat",
    summary:
      "Dev posted a comic panel and got a one-word reply. Help him answer what was actually written instead of the tone he imagined.",
    character: {
      name: "Dev",
      age: 14,
      pronouns: "he/him",
      background:
        "Lives with his mum and grandad, draws comic panels on the back of his worksheets, and reads messages twice before replying.",
      arc: "A short reply to his panel has turned into a long guess about what it means, and he wants to answer without starting an argument.",
      portrait: "dev",
    },
    beats: [
      {
        id: "start",
        speaker: "Dev",
        expression: "thoughtful",
        text: "I posted my comic panel in the art chat and Mina replied \"cool.\" Just that. I've re-read it six times and half-typed three replies.",
        options: [
          {
            id: "c1-s-a",
            text: "Ask Mina what she thought of the panel â€” a real question, not a guess.",
            feedback: {
              kind: "supportive",
              explanation:
                "A short question gives Mina a chance to say what she meant. It's smaller than writing a reply to a tone you can't actually read.",
            },
            nextBeatId: "support",
          },
          {
            id: "c1-s-b",
            text: "\"Cool\" means she didn't like it. Reply with \"okay then\" and drop it.",
            feedback: {
              kind: "tricky",
              explanation:
                "That turns a guess into a settled fact and shuts the door on the conversation. The word alone doesn't tell you which way she meant it.",
            },
            nextBeatId: "tricky",
          },
          {
            id: "c1-s-c",
            text: "Post the panel again with a different caption, so the reply makes sense.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "Reposting might get more comments, but it puts the focus back on you. Asking about the first reply would answer the question you actually have.",
            },
            nextBeatId: "neutral",
          },
        ],
      },
      {
        id: "support",
        speaker: "Dev",
        text: "I asked. She said \"the lantern in panel three is brilliant\" and then \"sorry, was in a hurry\". So the full stop wasn't about me?",
        options: [
          {
            id: "c1-sup-a",
            text: "Sounds like the hurry was the bit you couldn't see in the text.",
            feedback: {
              kind: "supportive",
              explanation:
                "Her follow-up gives you more to go on than the full stop did. You can answer the lantern bit and leave the rest.",
            },
            nextBeatId: "end",
          },
          {
            id: "c1-sup-b",
            text: "See? You were worrying over nothing.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "It's a relief, but 'nothing' makes the pause sound silly. Re-reading a short message is a normal thing to do.",
            },
            nextBeatId: "end",
          },
          {
            id: "c1-sup-c",
            text: "Reply about panel three and say no more than that.",
            feedback: {
              kind: "supportive",
              explanation:
                "Taking up the detail she gave keeps the chat moving. You don't have to solve the full stop now.",
            },
            nextBeatId: "end",
          },
          {
            id: "c1-sup-d",
            text: "Ask her why she only wrote one word in the first place.",
            feedback: {
              kind: "tricky",
              explanation:
                "That sends her back to explain her typing instead of her art. She already gave you the useful part.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "tricky",
        speaker: "Dev",
        text: "But if she did think it was rubbish, I'd rather know. Why not just say \"you don't have to pretend\"?",
        options: [
          {
            id: "c1-tr-a",
            text: "You can say that in person, where your voice and face come with the words.",
            feedback: {
              kind: "supportive",
              explanation:
                "Tone carries more when you're side by side. A quick comment at break gives her a chance to answer properly.",
            },
            nextBeatId: "end",
          },
          {
            id: "c1-tr-b",
            text: "Yeah, send it. Better to get it out.",
            feedback: {
              kind: "tricky",
              explanation:
                "That message asks her to defend a reaction you guessed at. It might land like an accusation even if you meant it kindly.",
            },
            nextBeatId: "end",
          },
          {
            id: "c1-tr-c",
            text: "Try \"do you want a second opinion on panel three?\" instead.",
            feedback: {
              kind: "supportive",
              explanation:
                "That asks for a real review without deciding she hated it. She can give specifics or say she's busy.",
            },
            nextBeatId: "end",
          },
          {
            id: "c1-tr-d",
            text: "Leave it. If she didn't like it, she'll say so next time.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "Waiting is an option, but it leaves your question unanswered. One clear question now would be less to carry around.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "neutral",
        speaker: "Dev",
        text: "Grandad says I overthink texts. This chat moves fast; if I wait, the topic's gone.",
        options: [
          {
            id: "c1-neu-a",
            text: "You can reply to the bit you understood and leave the rest for later.",
            feedback: {
              kind: "supportive",
              explanation:
                "Answering the lantern comment keeps you in the chat without guessing at the full stop. The topic doesn't have to be settled in one message.",
            },
            nextBeatId: "end",
          },
          {
            id: "c1-neu-b",
            text: "Grandad's probably right. Just send something quick.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "Quick is fine, but 'probably right' doesn't tell you what to write. A short reply about the panel would still be quick.",
            },
            nextBeatId: "end",
          },
          {
            id: "c1-neu-c",
            text: "Post a \"??\" so she knows you're confused.",
            feedback: {
              kind: "tricky",
              explanation:
                "Two question marks can read as a challenge rather than a question. A plain sentence is easier to answer.",
            },
            nextBeatId: "end",
          },
          {
            id: "c1-neu-d",
            text: "Save the panel and ask her tomorrow â€” the chat's still there.",
            feedback: {
              kind: "supportive",
              explanation:
                "Nothing expires overnight. Giving yourself until tomorrow is a real option, not dropping the conversation.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "end",
        speaker: "Dev",
        expression: "relieved",
        text: "Sent: \"Thanks! The lantern took ages. What did you think of the rest?\" Two replies already. One was about the shading.",
        options: [
          {
            id: "c1-e-a",
            text: "You asked about the words in front of you instead of the tone you imagined.",
            feedback: {
              kind: "supportive",
              explanation:
                "That's the move that opened the conversation. She had specifics to give once you gave her a question.",
            },
          },
          {
            id: "c1-e-b",
            text: "The full stop can stay a mystery.",
            feedback: {
              kind: "supportive",
              explanation:
                "Not every tiny detail needs an answer. The chat moved on without you having to solve it.",
            },
          },
          {
            id: "c1-e-c",
            text: "Next time, read it six times before asking. That's careful.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "Checking once or twice is useful; six reads can make a small word heavier. Asking sooner is the bit that helped.",
            },
          },
          {
            id: "c1-e-d",
            text: "Bet the whole chat thought the panel was brilliant.",
            feedback: {
              kind: "tricky",
              explanation:
                "That guesses at an audience that hasn't spoken. The two replies you got are enough to work with.",
            },
          },
        ],
      },
    ],
    learningGoal:
      "Tone in a short message is easy to misread, so ask a clear question instead of guessing what it means.",
    educatorNotes: {
      learningGoals: [
        "Tone in a short message is easy to misread, so ask a clear question instead of guessing what it means.",
        "Keep the conversation on what the person actually wrote rather than an imagined reaction.",
      ],
      discussionQuestions: [
        "What did Mina's follow-up add that the full stop didn't?",
        "Why can a short question be easier to answer than a long reply to a guess?",
      ],
      facilitationTips: [
        "Remind players that punctuation alone rarely tells us how someone means something.",
        "If players say they 'know' what a message meant, ask what words they'd use to check.",
      ],
    },
    noteId: "note-chat-corner-1",
    estimatedMinutes: 4,
    tags: ["messages", "tone", "asking"],
  },
  {
    id: "chat-corner-2",
    district: "chat-corner",
    title: "The Message That Changed the Room",
    summary:
      "A classmate posts something in the year chat that suggests they may not be safe. Lucia wants to check in without carrying it alone.",
    character: {
      name: "Lucia",
      age: 16,
      pronouns: "she/her",
      background:
        "Lives with her mum and two younger brothers, translates quick notes for her grandma, and is in the year 11 group chat.",
      arc: "A short post from someone in her year has stopped the chat, and she's working out how to check in and bring in help.",
      portrait: "lucia",
    },
    beats: [
      {
        id: "start",
        speaker: "Lucia",
        expression: "thoughtful",
        text: "Someone in the year chat wrote \"I can't do this anymore\" and \"nobody would notice if I was gone\". Everyone's gone quiet.",
        options: [
          {
            id: "c2-s-a",
            text: "Check in with them directly and tell a trusted adult or the school counsellor right away. If there's immediate danger, contact emergency services.",
            feedback: {
              kind: "supportive",
              explanation:
                "A message like that is a reason to check in and to bring in someone who can help, not something to handle alone. An adult can sit with you while you work out what to say next.",
            },
            nextBeatId: "support",
            routeToSupport: true,
          },
          {
            id: "c2-s-b",
            text: "Reply \"don't say that â€” everyone feels like this sometimes\" and change the subject.",
            feedback: {
              kind: "tricky",
              explanation:
                "That shrinks what they wrote before you've checked in. Taking it seriously and telling an adult gives them more than a subject change.",
            },
            nextBeatId: "tricky",
          },
          {
            id: "c2-s-c",
            text: "Wait a bit â€” maybe they'll delete it and we won't have to make a fuss.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "Waiting feels safer, but the message is still there and you don't know what's happening for them. Checking in now doesn't have to be a big production.",
            },
            nextBeatId: "neutral",
          },
        ],
      },
      {
        id: "support",
        speaker: "Lucia",
        text: "I've messaged them: \"I saw your post. Are you okay right now?\" I've told my form tutor too. No reply yet.",
        options: [
          {
            id: "c2-sup-a",
            text: "Stay nearby and keep the messages short. Let the tutor know if the reply worries you.",
            feedback: {
              kind: "supportive",
              explanation:
                "You've done the two useful things: checked in and brought in an adult. You don't have to find the perfect words while you wait.",
            },
            nextBeatId: "end",
          },
          {
            id: "c2-sup-b",
            text: "Send them a motivational quote. That might cheer them up.",
            feedback: {
              kind: "tricky",
              explanation:
                "A quote can't answer what they wrote, and it can feel like the topic is being wrapped up. Staying in touch and letting the adult lead is steadier.",
            },
            nextBeatId: "end",
          },
          {
            id: "c2-sup-c",
            text: "Ask if they want you to stay with them until someone arrives.",
            feedback: {
              kind: "supportive",
              explanation:
                "Offering company gives them a choice without you deciding what they need. Keep the trusted adult in the loop either way.",
            },
            nextBeatId: "end",
          },
          {
            id: "c2-sup-d",
            text: "Delete the post so the rest of the chat doesn't see it.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "Clearing the chat might feel protective, but it hides the message from the adult who should see it. Save it and hand it over instead.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "tricky",
        speaker: "Lucia",
        text: "Someone else replied \"lol dramatic\" and now two people have piled on. I don't want to start a row in the chat.",
        options: [
          {
            id: "c2-tr-a",
            text: "Don't debate it in the chat. Message the person who posted and keep the adult updated.",
            feedback: {
              kind: "supportive",
              explanation:
                "A pile-on makes the original message harder to see clearly. Taking it out of the chat gives the person a quieter reply and keeps help moving.",
            },
            nextBeatId: "end",
          },
          {
            id: "c2-tr-b",
            text: "Tell them off for joking about it. That'll stop the pile-on.",
            feedback: {
              kind: "tricky",
              explanation:
                "Calling people out in the moment can turn the focus to the joke instead of the person who posted. The check-in and the adult matter more than winning the chat.",
            },
            nextBeatId: "end",
          },
          {
            id: "c2-tr-c",
            text: "Reply \"be nice, they might need help\" and hope people listen.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "That's a kind instinct, but hope isn't a plan. A direct message to the person and a word to an adult do more.",
            },
            nextBeatId: "end",
          },
          {
            id: "c2-tr-d",
            text: "Screenshot the exchange for the tutor and step out of the chat for a bit.",
            feedback: {
              kind: "supportive",
              explanation:
                "Keeping a record for the adult is useful; stepping away gives you a minute too. You can come back once the tutor knows.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "neutral",
        speaker: "Lucia",
        text: "Mum's at work and my brothers are in the front room. I don't want to scare anyone at home.",
        options: [
          {
            id: "c2-neu-a",
            text: "Tell your mum or another trusted adult anyway â€” they can be quiet about it.",
            feedback: {
              kind: "supportive",
              explanation:
                "You don't have to manage this in a corner by yourself. An adult can hear you without making it a big announcement at home.",
            },
            nextBeatId: "end",
          },
          {
            id: "c2-neu-b",
            text: "Wait until mum gets in so you don't worry her at work.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "Waiting might feel considerate, but you've already told your tutor, who can act now. If you're worried about immediate safety, tell an adult straight away.",
            },
            nextBeatId: "end",
          },
          {
            id: "c2-neu-c",
            text: "Say nothing at home. The tutor's handling it now.",
            feedback: {
              kind: "tricky",
              explanation:
                "Handing it over doesn't mean you have to go quiet. You saw something that matters, and having your own adult nearby helps.",
            },
            nextBeatId: "end",
          },
          {
            id: "c2-neu-d",
            text: "Write down exactly what the post said so you can give the tutor the words.",
            feedback: {
              kind: "supportive",
              explanation:
                "Keeping the exact words helps the adult understand why you're concerned. You don't have to retell it from memory while you're busy.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "end",
        speaker: "Lucia",
        expression: "relieved",
        text: "They replied: \"Thanks. I'm with my sister now.\" The tutor's coming to find us at break. I'm glad I didn't just scroll past.",
        options: [
          {
            id: "c2-e-a",
            text: "You checked in and brought in help. That's what mattered.",
            feedback: {
              kind: "supportive",
              explanation:
                "You didn't have to know what to fix. Noticing and telling someone who can act was enough for tonight.",
            },
          },
          {
            id: "c2-e-b",
            text: "Keep checking in â€” they might want to talk again later.",
            feedback: {
              kind: "supportive",
              explanation:
                "One reply isn't the end of the conversation. A short message tomorrow can show you're still around.",
            },
          },
          {
            id: "c2-e-c",
            text: "Now you can tell the whole year chat what you did.",
            feedback: {
              kind: "tricky",
              explanation:
                "That puts the person's words back in the middle of the chat. Keeping it between you, them and the adults is kinder.",
            },
          },
          {
            id: "c2-e-d",
            text: "Next time, wait for everyone else to react first.",
            feedback: {
              kind: "tricky",
              explanation:
                "Everyone went quiet this time, and the message still needed someone to act. You don't need a crowd to take it seriously.",
            },
          },
        ],
      },
    ],
    learningGoal:
      "A message that suggests someone may not be safe is a reason to check in and bring in a trusted adult right away, not to handle it alone.",
    educatorNotes: {
      learningGoals: [
        "A message that suggests someone may not be safe is a reason to check in and bring in a trusted adult right away, not to handle it alone.",
        "A short, calm check-in works better than guessing, debating, or changing the subject.",
        "Keep the original message for an adult rather than passing it around the chat.",
      ],
      discussionQuestions: [
        "What did Lucia do before she had a reply from the person who posted?",
        "Why might a quiet direct message help more than a reply in the group chat?",
        "Who are the adults you could tell if a message worried you?",
      ],
      facilitationTips: [
        "Keep the focus on what the message said and what to do next, not on guessing what it means about the person.",
        "If a player says they are worried about their own safety, follow your setting's process.",
        "Remind players that emergency services are for immediate danger.",
      ],
    },
    noteId: "note-chat-corner-2",
    estimatedMinutes: 5,
    tags: ["checking-in", "safety", "group-chat"],
    safetyTopic: true,
  },
  {
    id: "chat-corner-3",
    district: "chat-corner",
    title: "The Screenshot Everyone Saw",
    summary:
      "A joke about Tariq's accent has turned into a pile-on. Find a way to step away, keep one record, and stop the screenshots travelling.",
    character: {
      name: "Tariq",
      age: 15,
      pronouns: "he/him",
      background:
        "Lives with his aunt and cousin, helps caption videos for her small clothing stall, and is in the year 9 chat with people he's known since primary.",
      arc: "A voice note of his has been turned into a joke, and he's deciding what to do with the screenshots people keep sending him.",
      portrait: "tariq",
    },
    beats: [
      {
        id: "start",
        speaker: "Tariq",
        expression: "thoughtful",
        text: "Someone turned my voice note into a joke about my accent. Now the same clip's been screenshotted into three chats. Do I just laugh along?",
        options: [
          {
            id: "c3-s-a",
            text: "You don't have to laugh. Save one screenshot for a trusted adult and mute the chat.",
            feedback: {
              kind: "supportive",
              explanation:
                "Saving one copy keeps a record without joining the sharing. Muting gives you a break while you decide what to say.",
            },
            nextBeatId: "support",
          },
          {
            id: "c3-s-b",
            text: "Laugh along â€” if you make it a joke first, they'll stop.",
            feedback: {
              kind: "tricky",
              explanation:
                "Playing along can make the joke look harmless from the outside. It doesn't have to be your job to calm the chat down.",
            },
            nextBeatId: "tricky",
          },
          {
            id: "c3-s-c",
            text: "Send the screenshot to your cousin so they can see what you're dealing with.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "Showing one person you trust is different from passing it round. Just be clear that it's for help, not for more comments.",
            },
            nextBeatId: "neutral",
          },
        ],
      },
      {
        id: "support",
        speaker: "Tariq",
        text: "I've muted it. Someone's still sending me the screenshot with captions. I've only kept the first one.",
        options: [
          {
            id: "c3-sup-a",
            text: "Reply once: \"Not funny to me. Stop sharing it.\" Then leave it there.",
            feedback: {
              kind: "supportive",
              explanation:
                "One clear boundary is easier to hold than a long argument. You've said what you need without feeding the pile-on.",
            },
            nextBeatId: "end",
          },
          {
            id: "c3-sup-b",
            text: "Reply to every caption with a better joke so you win the thread.",
            feedback: {
              kind: "tricky",
              explanation:
                "That keeps you in the thread on their terms. A single line and then silence is a stronger move.",
            },
            nextBeatId: "end",
          },
          {
            id: "c3-sup-c",
            text: "Ask your aunt to look at the screenshot with you before you decide what to do.",
            feedback: {
              kind: "supportive",
              explanation:
                "A trusted adult can help you read it and choose the next step. You don't have to work out the whole response alone.",
            },
            nextBeatId: "end",
          },
          {
            id: "c3-sup-d",
            text: "Forward the captioned ones to the group so everyone can see how mean they are.",
            feedback: {
              kind: "tricky",
              explanation:
                "That spreads the same clip further, even with a good reason. Keeping one copy for an adult is enough.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "tricky",
        speaker: "Tariq",
        text: "Someone just posted my evening class address in there. That's not a joke any more.",
        options: [
          {
            id: "c3-tr-a",
            text: "Don't reply in the chat. Save it and tell a trusted adult or the school counsellor right away â€” if there's immediate danger, contact emergency services.",
            feedback: {
              kind: "supportive",
              explanation:
                "Sharing where you are is a safety issue, not a chat disagreement. An adult can act quickly while you stay out of the thread.",
            },
            nextBeatId: "end",
            routeToSupport: true,
          },
          {
            id: "c3-tr-b",
            text: "Post their address back so they know how it feels.",
            feedback: {
              kind: "tricky",
              explanation:
                "That gives everyone a second private detail to pass around. Keeping your own information out of the chat protects you better.",
            },
            nextBeatId: "end",
          },
          {
            id: "c3-tr-c",
            text: "Say \"delete that now\" and wait to see if they do.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "Asking is fair, but waiting on them leaves the detail up. Telling an adult moves the problem to someone who can act.",
            },
            nextBeatId: "end",
          },
          {
            id: "c3-tr-d",
            text: "Leave the group and block the account that posted it.",
            feedback: {
              kind: "supportive",
              explanation:
                "Stepping away is allowed, and blocking stops more messages reaching you. The adult still needs to see the screenshot.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "neutral",
        speaker: "Tariq",
        text: "My cousin says I'm being soft. They'd have left the chat an hour ago.",
        options: [
          {
            id: "c3-neu-a",
            text: "Their pace is theirs. You can leave whenever you're ready â€” the screenshot's already saved.",
            feedback: {
              kind: "supportive",
              explanation:
                "There's no prize for reacting faster. You took a step that fits what you wanted to do.",
            },
            nextBeatId: "end",
          },
          {
            id: "c3-neu-b",
            text: "You should've left an hour ago, to be fair.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "Leaving earlier might have worked, but telling you that now doesn't help the situation you're in. The next move is still yours.",
            },
            nextBeatId: "end",
          },
          {
            id: "c3-neu-c",
            text: "Stay in so they can't say you ran away.",
            feedback: {
              kind: "tricky",
              explanation:
                "That keeps you in a chat that's hurting you just to answer a comment. Staying or leaving should be about what helps you, not the audience.",
            },
            nextBeatId: "end",
          },
          {
            id: "c3-neu-d",
            text: "Tell your cousin what you did and ask them to stop sending you the clip.",
            feedback: {
              kind: "supportive",
              explanation:
                "A clear ask to someone close to you can stop the forwarding. It also makes the boundary specific rather than a hint.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "end",
        speaker: "Tariq",
        expression: "relieved",
        text: "Auntie's coming to school with me tomorrow. I've kept one screenshot, left the chat, and my cousin's stopped sending me the clip.",
        options: [
          {
            id: "c3-e-a",
            text: "One copy for an adult, none for the chat. That's a clean line.",
            feedback: {
              kind: "supportive",
              explanation:
                "You kept what was useful and stopped the rest from travelling. That's a boundary you can use again.",
            },
          },
          {
            id: "c3-e-b",
            text: "You didn't laugh along, and the chat didn't fall apart.",
            feedback: {
              kind: "supportive",
              explanation:
                "You were allowed not to join in. The pile-on continued without your participation.",
            },
          },
          {
            id: "c3-e-c",
            text: "Next time, send the clip to more people so they can stick up for you.",
            feedback: {
              kind: "tricky",
              explanation:
                "More people means more copies, even when they're on your side. Asking one trusted adult is the safer route.",
            },
          },
          {
            id: "c3-e-d",
            text: "Well, at least it's not still in the chat.",
            feedback: {
              kind: "tricky",
              explanation:
                "Leaving stops your view of it; it doesn't remove the clip from other people's phones. That's why the adult needs the screenshot.",
            },
          },
        ],
      },
    ],
    learningGoal:
      "Step away from a hostile chat, keep one record for a trusted adult, and don't pass screenshots on.",
    educatorNotes: {
      learningGoals: [
        "Step away from a hostile chat, keep one record for a trusted adult, and don't pass screenshots on.",
        "Treat sharing private details as a safety issue and bring in an adult.",
        "Set a one-line boundary instead of trading jokes.",
      ],
      discussionQuestions: [
        "What changed when Tariq kept one screenshot instead of forwarding every version?",
        "Why can muting or leaving a chat be a boundary rather than giving up?",
        "When does a joke stop being a chat problem and become an adult problem?",
      ],
      facilitationTips: [
        "Emphasise that the person being targeted chooses when to leave; there's no right timing.",
        "If players suggest forwarding screenshots for sympathy, ask who else would then have the clip.",
      ],
    },
    noteId: "note-chat-corner-3",
    estimatedMinutes: 5,
    tags: ["group-chat", "boundaries", "screenshots"],
    safetyTopic: true,
  },
];
