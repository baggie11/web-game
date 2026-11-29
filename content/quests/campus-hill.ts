import type { Quest } from "../types";

export const campusHillQuests: Quest[] = [
  {
    id: "campus-hill-1",
    district: "campus-hill",
    title: "The Two-Chapter Sheet",
    summary:
      "Priya has been staring at a revision sheet for twenty minutes. Help her find one page she can actually start on.",
    character: {
      name: "Priya",
      age: 16,
      pronouns: "she/her",
      background:
        "Catches the 7:10 bus with her younger brother, shares a desk at home with his homework, and is the first in her family to sit these exams.",
      arc: "Two chapters on one sheet feel like a wall, and she wants a way in that isn't a full evening plan.",
      portrait: "priya",
    },
    beats: [
      {
        id: "start",
        speaker: "Priya",
        expression: "thoughtful",
        text: "My science sheet says \"revise chapters 4 and 5\" and I've been staring at it for twenty minutes. I don't even know where to put my eyes first.",
        options: [
          {
            id: "s1-a",
            text: "Pick one page from chapter 4 and read just that. Ignore chapter 5 for now.",
            feedback: {
              kind: "supportive",
              explanation:
                "One page is small enough to actually start. Chapter 5 doesn't disappear â€” it just isn't tonight's job.",
            },
            nextBeatId: "support",
          },
          {
            id: "s1-b",
            text: "Two chapters is nothing. Make a timetable for both and crack on.",
            feedback: {
              kind: "tricky",
              explanation:
                "A timetable can help, but calling it 'nothing' doesn't match how stuck she feels. Starting with one page is a gentler entry.",
            },
            nextBeatId: "tricky",
          },
          {
            id: "s1-c",
            text: "Maybe watch a video about the topic first?",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "A video might be useful, but it's another thing to choose between. Narrowing the first move would help more.",
            },
            nextBeatId: "neutral",
          },
        ],
      },
      {
        id: "support",
        speaker: "Priya",
        text: "One page. Okay. It's the page with the diagrams and I've already lost track twice.",
        options: [
          {
            id: "sup-a",
            text: "Try covering the other diagrams with a bit of paper. Just the one at a time.",
            feedback: {
              kind: "supportive",
              explanation:
                "Blocking out the extra diagrams gives her eyes one place to land. It's a tiny change that makes the page less crowded.",
            },
            nextBeatId: "end",
          },
          {
            id: "sup-b",
            text: "Diagrams are the easy bit, honestly. You'll fly through.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "That's meant to encourage her, but 'easy' can make a slow start feel worse. She said she lost track, so start there.",
            },
            nextBeatId: "end",
          },
          {
            id: "sup-c",
            text: "Read the caption out loud, then draw the shape yourself.",
            feedback: {
              kind: "supportive",
              explanation:
                "Doing one thing with her hands turns reading into an active step. It's a concrete next move, not a vague 'revise'.",
            },
            nextBeatId: "end",
          },
          {
            id: "sup-d",
            text: "If you lose track again, maybe just skip to chapter 5.",
            feedback: {
              kind: "tricky",
              explanation:
                "Switching chapters at the first snag can leave both half-started. Staying with one diagram gives her a finished thing to point at.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "tricky",
        speaker: "Priya",
        text: "My brother keeps saying he learned all of chapter 4 in one evening. Now the one page feels even smaller.",
        options: [
          {
            id: "tr-a",
            text: "That's his evening. Yours can be one diagram and a caption.",
            feedback: {
              kind: "supportive",
              explanation:
                "His pace doesn't set the size of her step. One finished diagram is still progress she can see.",
            },
            nextBeatId: "end",
          },
          {
            id: "tr-b",
            text: "He's probably not telling the whole story anyway.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "Maybe, but that turns the focus onto him. Her plan works whether his evening was true or not.",
            },
            nextBeatId: "end",
          },
          {
            id: "tr-c",
            text: "Race him. You'll go faster under pressure.",
            feedback: {
              kind: "tricky",
              explanation:
                "A race might fire some people up, but it also makes her start feel like a performance. She asked where to begin, not how to win.",
            },
            nextBeatId: "end",
          },
          {
            id: "tr-d",
            text: "Ask him which diagram he started with, if you want a tip.",
            feedback: {
              kind: "supportive",
              explanation:
                "Turning his claim into one specific question keeps it useful without comparing the whole evening. She can take the tip or ignore it.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "neutral",
        speaker: "Priya",
        text: "If I stop after one diagram, is that even revising? Mum will ask what I did.",
        options: [
          {
            id: "neu-a",
            text: "'One diagram done' is a true answer to that question.",
            feedback: {
              kind: "supportive",
              explanation:
                "A small completed thing is easy to name later. It also gives her a clear stopping point instead of an endless evening.",
            },
            nextBeatId: "end",
          },
          {
            id: "neu-b",
            text: "Tell her you did a whole page. It sounds better.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "The extra wording is harmless, but 'sounds better' suggests the real answer isn't enough. One diagram was the plan she chose.",
            },
            nextBeatId: "end",
          },
          {
            id: "neu-c",
            text: "Your mum probably expects more than that.",
            feedback: {
              kind: "tricky",
              explanation:
                "That guesses at what her mum expects and makes the small step feel flimsy. She can say what she did and let the answer be simple.",
            },
            nextBeatId: "end",
          },
          {
            id: "neu-d",
            text: "Write the diagram name on a sticky note for later.",
            feedback: {
              kind: "supportive",
              explanation:
                "A note makes the stop visible instead of feeling like giving up. It also gives the next session a starting line.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "end",
        speaker: "Priya",
        expression: "relieved",
        text: "One diagram, one caption, and I drew the arrows wrong. But I know what chapter 5 is now. Sort of.",
        options: [
          {
            id: "e-a",
            text: "Wrong arrows still count as a start. You know what to fix next time.",
            feedback: {
              kind: "supportive",
              explanation:
                "Getting something down makes it easier to adjust than staring at a blank page. The next fix is a small job of its own.",
            },
          },
          {
            id: "e-b",
            text: "'Sort of' is fair. You don't need the whole map tonight.",
            feedback: {
              kind: "supportive",
              explanation:
                "Knowing roughly what's ahead is enough for a first session. The rest can come in more small sittings.",
            },
          },
          {
            id: "e-c",
            text: "Tomorrow you can do chapter 5 and catch up properly.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "Looking forward is fine, but it can turn tonight into a warm-up. One diagram already did the job it needed to.",
            },
          },
          {
            id: "e-d",
            text: "At least your brother can't say you did nothing.",
            feedback: {
              kind: "tricky",
              explanation:
                "That keeps his brother's pace as the judge. Her own one page was the point.",
            },
          },
        ],
      },
    ],
    learningGoal:
      "Turn a big revision sheet into one concrete first action, then let that count as progress.",
    educatorNotes: {
      learningGoals: [
        "Break a vague revision task into one concrete, startable action.",
        "Keep attention on your own pace rather than a sibling's.",
      ],
      discussionQuestions: [
        "What made 'one diagram' easier to start than 'revise chapters 4 and 5'?",
        "How did the sticky note change what stopping felt like?",
      ],
      facilitationTips: [
        "Encourage players to name a visible first action â€” page, caption, diagram â€” rather than a time target.",
        "If players bring up siblings or classmates, steer back to what the character herself can control.",
      ],
    },
    noteId: "note-campus-hill-1",
    estimatedMinutes: 4,
    tags: ["revision", "small-steps", "focus"],
  },
  {
    id: "campus-hill-2",
    district: "campus-hill",
    title: "One More Day",
    summary:
      "Jonah's essay deadline lands on a family birthday dinner. A short, early ask might make room for both.",
    character: {
      name: "Jonah",
      age: 17,
      pronouns: "they/them",
      background:
        "Lives with their dad and three younger cousins, does homework at the kitchen table between family commitments, and is writing a history essay.",
      arc: "They need one more day and are working out how to ask their teacher before the deadline instead of after it.",
      portrait: "jonah",
    },
    beats: [
      {
        id: "start",
        speaker: "Jonah",
        expression: "thoughtful",
        text: "The history essay is due Friday and Thursday's my grandad's birthday dinner. I need one more day, but I don't know how to ask Mr Adeyemi without sounding like I'm dodging it.",
        options: [
          {
            id: "s2-a",
            text: "Tell him now, and name the day you'd hand it in.",
            feedback: {
              kind: "supportive",
              explanation:
                "Asking early and naming a specific day gives the teacher something concrete to work with. It also shows a plan, not a vanishing act.",
            },
            nextBeatId: "support",
          },
          {
            id: "s2-b",
            text: "Just hand it in late on Monday. Teachers hate the word 'extension' anyway.",
            feedback: {
              kind: "tricky",
              explanation:
                "Skipping the conversation takes away their chance to say yes. A short heads-up is easier than a surprise late hand-in.",
            },
            nextBeatId: "tricky",
          },
          {
            id: "s2-c",
            text: "Wait until Thursday night and see how much you've done.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "Waiting keeps the choice open, but it leaves no room for a plan if time runs short. Asking now costs less than asking in a rush.",
            },
            nextBeatId: "neutral",
          },
        ],
      },
      {
        id: "support",
        speaker: "Jonah",
        text: "Okay. I've written: \"Could I have more time because of my grandad's birthday?\" Is that enough?",
        options: [
          {
            id: "sup-a",
            text: "Add the date you'd hand it in â€” Monday, say. And that you've started.",
            feedback: {
              kind: "supportive",
              explanation:
                "A named date and a note that work has started turn the request into a plan. Both give the teacher something concrete to work with.",
            },
            nextBeatId: "end",
          },
          {
            id: "sup-b",
            text: "Don't mention the birthday. Teachers only care about work.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "The reason is part of being honest about the clash. Keeping it short is fine; cutting it out makes the ask harder to understand.",
            },
            nextBeatId: "end",
          },
          {
            id: "sup-c",
            text: "You could say it in the corridor after class, so it's not a big production.",
            feedback: {
              kind: "supportive",
              explanation:
                "A quiet moment after class can make the ask feel smaller. The words can stay exactly as clear as they'd be in an email.",
            },
            nextBeatId: "end",
          },
          {
            id: "sup-d",
            text: "Maybe promise you'll do extra pages if he says yes.",
            feedback: {
              kind: "tricky",
              explanation:
                "Offering a reward can make the request sound like a trade. A clear new date is a stronger offer than extra pages.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "tricky",
        speaker: "Jonah",
        text: "What if he says no? Then I've basically told him I'm behind.",
        options: [
          {
            id: "tr-a",
            text: "You told him you have a plan and a date. That's not the same as being behind.",
            feedback: {
              kind: "supportive",
              explanation:
                "A request can be heard as planning ahead. Even if the answer is no, he asked before the deadline rather than after.",
            },
            nextBeatId: "end",
          },
          {
            id: "tr-b",
            text: "He won't say no. Teachers love birthdays.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "That's a nice thought, but promising his answer takes the decision out of the teacher's hands. Not knowing is okay.",
            },
            nextBeatId: "end",
          },
          {
            id: "tr-c",
            text: "Then you'll just have to do it Thursday night instead.",
            feedback: {
              kind: "tricky",
              explanation:
                "That puts the dinner and the essay in the same evening. The point of asking early is to find a different option.",
            },
            nextBeatId: "end",
          },
          {
            id: "tr-d",
            text: "You can ask what he'd suggest if Monday doesn't work.",
            feedback: {
              kind: "supportive",
              explanation:
                "Asking for alternatives keeps the conversation going even if the first request doesn't land. It shows flexibility, not failure.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "neutral",
        speaker: "Jonah",
        text: "My cousin says just email. Dad says catch him at the gate. Which is it?",
        options: [
          {
            id: "neu-a",
            text: "Either works. Pick the one where you can say the full sentence.",
            feedback: {
              kind: "supportive",
              explanation:
                "The channel matters less than getting the date and reason out clearly. He can choose the one that feels least rushed.",
            },
            nextBeatId: "end",
          },
          {
            id: "neu-b",
            text: "Gate is better â€” teachers are in a hurry at the gate.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "That's a fair guess, but a hurried moment might be the worst place for a clear ask. An email lets him check his words first.",
            },
            nextBeatId: "end",
          },
          {
            id: "neu-c",
            text: "Email's formal. You'll sound like you're in trouble.",
            feedback: {
              kind: "tricky",
              explanation:
                "A short, polite email doesn't signal trouble. It's a normal way to ask a teacher for time.",
            },
            nextBeatId: "end",
          },
          {
            id: "neu-d",
            text: "Send the email, then mention it after class so he knows it's there.",
            feedback: {
              kind: "supportive",
              explanation:
                "Two quiet reminders can be useful without nagging. It also gives him a fallback if the email gets buried.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "end",
        speaker: "Jonah",
        expression: "relieved",
        text: "Sent it. Monday, birthday dinner, first paragraph done. Mr Adeyemi wrote \"fine, enjoy the cake\".",
        options: [
          {
            id: "e-a",
            text: "You asked early and said exactly what you needed. That's the skill.",
            feedback: {
              kind: "supportive",
              explanation:
                "The request was specific and kind, which is what made it easy to answer. He can use the same pattern next time.",
            },
          },
          {
            id: "e-b",
            text: "Cake and a plan. Nice work.",
            feedback: {
              kind: "supportive",
              explanation:
                "Both things got room in the evening. Keeping the family event didn't mean dropping the essay.",
            },
          },
          {
            id: "e-c",
            text: "Next time, ask for two weeks just in case.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "A bigger ask isn't automatically a better one. A real date that fits is easier for everyone.",
            },
          },
          {
            id: "e-d",
            text: "Bet the whole class heard that email.",
            feedback: {
              kind: "tricky",
              explanation:
                "That adds an audience that wasn't there. A quiet exchange between him and his teacher was enough.",
            },
          },
        ],
      },
    ],
    learningGoal:
      "Asking early with a reason and a specific new date makes an extension a plan rather than a last-minute scramble.",
    educatorNotes: {
      learningGoals: [
        "Ask for an extension early, with a clear reason and a specific new date.",
        "Treat asking as planning, not as an admission of failure.",
      ],
      discussionQuestions: [
        "What changed when Jonah added a hand-in date to his email?",
        "Why can asking before the deadline be easier for both people?",
      ],
      facilitationTips: [
        "Encourage a two-sentence script: reason, new date, and where the work has got to.",
        "Remind players that a 'no' still leaves room to ask what else would work.",
      ],
    },
    noteId: "note-campus-hill-2",
    estimatedMinutes: 4,
    tags: ["asking", "deadlines", "communication"],
  },
  {
    id: "campus-hill-3",
    district: "campus-hill",
    title: "Two Pages and a Summary Box",
    summary:
      "Yara's revision looks tiny next to everyone's posted counts. Find the method that's actually hers.",
    character: {
      name: "Yara",
      age: 15,
      pronouns: "she/her",
      background:
        "Her family runs a small bakery, she shares a room with her cousin and she revises at the bakery table between deliveries.",
      arc: "She's measuring her two pages against other people's highlights and beginning to notice what works for her.",
      portrait: "yara",
    },
    beats: [
      {
        id: "start",
        speaker: "Yara",
        expression: "thoughtful",
        text: "Everyone's posting their revision counts in the group chat. I've done two pages and my cousin's on practice paper six â€” two pages feels like nothing next to that.",
        options: [
          {
            id: "s3-a",
            text: "Two pages is what you actually did. What made those two pages work?",
            feedback: {
              kind: "supportive",
              explanation:
                "Starting from what she did, rather than what others posted, gives her something real to look at. It also opens a question instead of a comparison.",
            },
            nextBeatId: "support",
          },
          {
            id: "s3-b",
            text: "Those posts are all bragging. Ignore the whole chat.",
            feedback: {
              kind: "tricky",
              explanation:
                "Calling it bragging may be true for some posts, but it turns the chat into the story. Her two pages can stand without putting anyone else down.",
            },
            nextBeatId: "tricky",
          },
          {
            id: "s3-c",
            text: "Try a timed sprint like theirs. That might speed you up.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "A timed sprint works for some people, but it's their method, not necessarily hers. Knowing what she already did is a better starting point.",
            },
            nextBeatId: "neutral",
          },
        ],
      },
      {
        id: "support",
        speaker: "Yara",
        text: "I remember the two pages â€” I made the little summary box at the bottom. It's the only bit I can actually recall.",
        options: [
          {
            id: "sup-a",
            text: "So the summary box helped. Could you make one for the next two pages?",
            feedback: {
              kind: "supportive",
              explanation:
                "That builds on a method she already found useful. It's her lane, based on her own experience.",
            },
            nextBeatId: "end",
          },
          {
            id: "sup-b",
            text: "Recall is the whole point, so skipping the rest is fine.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "The summary helped, but 'skip the rest' is a bigger call than that supports. Let her decide what to do with the other pages.",
            },
            nextBeatId: "end",
          },
          {
            id: "sup-c",
            text: "Write the summary box on a card and stick it by the till.",
            feedback: {
              kind: "supportive",
              explanation:
                "Putting the method where she'll see it tomorrow makes it easy to repeat. It's a small system, not a new rule.",
            },
            nextBeatId: "end",
          },
          {
            id: "sup-d",
            text: "Only two pages and you can only recall the box? Hmm.",
            feedback: {
              kind: "tricky",
              explanation:
                "That echoes her doubt back at her when she'd just named something that worked. Counting the box as a win is more useful.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "tricky",
        speaker: "Yara",
        text: "My cousin says their method is \"just read it three times\". I've read chapter 2 four times and I still can't answer question 4.",
        options: [
          {
            id: "tr-a",
            text: "Different methods suit different pages. What did question 4 ask?",
            feedback: {
              kind: "supportive",
              explanation:
                "Going to the actual question moves the focus from a method contest to one problem. Her four reads weren't wasted if they narrow down what to try.",
            },
            nextBeatId: "end",
          },
          {
            id: "tr-b",
            text: "Four times? Then you're doing it wrong.",
            feedback: {
              kind: "tricky",
              explanation:
                "That turns an honest account into a mistake. She's already telling you where the snag is.",
            },
            nextBeatId: "end",
          },
          {
            id: "tr-c",
            text: "Their way is quicker, so maybe switch completely.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "Switching is an option, but 'completely' throws away the summary box she just found useful. Borrow a bit and keep what works.",
            },
            nextBeatId: "end",
          },
          {
            id: "tr-d",
            text: "Ask your cousin how they'd answer question 4, then compare notes.",
            feedback: {
              kind: "supportive",
              explanation:
                "Turning comparison into a shared question makes the cousin useful without making them the standard. She still decides what to keep.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "neutral",
        speaker: "Yara",
        text: "If I post that I did two pages, everyone will think I barely tried.",
        options: [
          {
            id: "neu-a",
            text: "You don't owe the chat an update. You can keep it to yourself.",
            feedback: {
              kind: "supportive",
              explanation:
                "Sharing isn't required for the work to count. Choosing not to post is a reasonable boundary.",
            },
            nextBeatId: "end",
          },
          {
            id: "neu-b",
            text: "Post it anyway â€” honesty is the best policy.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "Honesty is fine, but she just said she's unsure about posting. Letting her skip it is also honest.",
            },
            nextBeatId: "end",
          },
          {
            id: "neu-c",
            text: "Post the summary box instead. It's a better look.",
            feedback: {
              kind: "tricky",
              explanation:
                "That swaps one highlight for another, which keeps the chat as the judge. The box was for her, not an audience.",
            },
            nextBeatId: "end",
          },
          {
            id: "neu-d",
            text: "Say 'two pages and a summary box' if you do post.",
            feedback: {
              kind: "supportive",
              explanation:
                "That's the full, true version of what she did. It doesn't dress it up and it doesn't shrink it either.",
            },
            nextBeatId: "end",
          },
        ],
      },
      {
        id: "end",
        speaker: "Yara",
        expression: "relieved",
        text: "Two pages, one summary box, question 4 still blank. But I made the box on my own this time. That's... something?",
        options: [
          {
            id: "e-a",
            text: "It's your method, found by you. That's worth more than a post count.",
            feedback: {
              kind: "supportive",
              explanation:
                "She can repeat what worked, which is more useful than copying someone else's pace. The box is hers.",
            },
          },
          {
            id: "e-b",
            text: "Question 4 can be tomorrow's problem.",
            feedback: {
              kind: "supportive",
              explanation:
                "Leaving one question open gives the next session a clear target. Today's work doesn't have to end with every answer filled.",
            },
          },
          {
            id: "e-c",
            text: "By next week you'll be on practice paper six too.",
            feedback: {
              kind: "tricky",
              explanation:
                "That sets her cousin's timetable as the finish line. Her own two pages and a working method are the thing to notice.",
            },
          },
          {
            id: "e-d",
            text: "Keep the box. The rest of the chapter can catch up.",
            feedback: {
              kind: "could-be-more-supportive",
              explanation:
                "Keeping what worked is solid. 'Catch up' still hints that she's behind, when she's actually on her own page.",
            },
          },
        ],
      },
    ],
    learningGoal:
      "Compare your own work to your own past work, and keep the methods that actually help you learn.",
    educatorNotes: {
      learningGoals: [
        "Notice what works in your own study method instead of copying a highlight reel.",
        "Set a boundary around sharing progress when comparison feels unhelpful.",
      ],
      discussionQuestions: [
        "How did naming the summary box change Yara's view of her two pages?",
        "What's the difference between borrowing a tip and switching entirely to someone else's method?",
      ],
      facilitationTips: [
        "Highlight that posted counts show one moment, not a whole routine.",
        "If players suggest posting anyway, ask whose audience the update is for.",
      ],
    },
    noteId: "note-campus-hill-3",
    estimatedMinutes: 4,
    tags: ["comparison", "revision", "own-pace"],
  },
];
