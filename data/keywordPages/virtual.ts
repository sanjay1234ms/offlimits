import type { KeywordPage } from "./types";

/** Video-call and work pages: Zoom, Google Meet, Microsoft Teams, virtual
 * team building and office holiday parties. Answer-style, so search engines
 * and AI assistants can quote the direct answer and comparison table. */
export const VIRTUAL_PAGES: KeywordPage[] = [
  {
    path: "/zoom-games",
    title: "{n} Fun Games to Play on Zoom (Free, No Download)",
    description:
      "{n} fun games to play on Zoom with friends, family or coworkers. Free browser games, no download: share your screen or let everyone join from their own phone.",
    h1: "Fun Games to Play on Zoom",
    eyebrow: "🎥 Video call games",
    emojis: ["🎥", "🎲", "😂"],
    intro:
      "{n} games that actually work on a Zoom call, from 2-minute icebreakers to full Werewolf nights. Every one runs free in a browser, so nobody has to download anything.",
    quickAnswer:
      "The best games to play on Zoom are Werewolf or Mafia for groups of 6 or more, Would You Rather and Most Likely To as icebreakers, Charades and Never Have I Ever for laughs, and trivia for teams. Share your screen for card games, or open a Party Room so everyone plays on their own phone while staying on the call.",
    updated: "2026-12-18",
    compare: {
      heading: "Zoom games compared",
      columns: ["Game", "Players", "How it runs on Zoom", "Best for"],
      rows: [
        { name: "Werewolf", href: "/werewolf-game", cells: ["6-20", "Werewolf room: secret roles on each phone", "Friends and big groups"] },
        { name: "Would You Rather", href: "/games/would-you-rather", cells: ["2+", "Share screen, everyone answers out loud", "Icebreakers"] },
        { name: "Most Likely To", href: "/games/most-likely-to", cells: ["3+", "Share screen, point at your camera", "Friends and family"] },
        { name: "This or That", href: "/games/this-or-that", cells: ["2+", "Party Room: same card on every phone", "Fast warm-ups"] },
        { name: "Charades", href: "/games/charades", cells: ["4-20", "Actor sees the word, team guesses on camera", "Active groups"] },
        { name: "Trivia", href: "/games/trivia", cells: ["2+", "Host shares screen, teams use chat", "Coworkers and teams"] },
        { name: "Never Have I Ever", href: "/games/never-have-i-ever", cells: ["3+", "Share screen, fingers up on camera", "Close friends"] },
      ],
    },
    sections: [
      {
        heading: "Zoom games for friends",
        items: [
          "Werewolf: open a Werewolf room, share the room code in chat, and everyone gets a secret role on their own phone. The narrator voice runs the night.",
          "Never Have I Ever: hold ten fingers up to the camera and put one down for everything you've done.",
          "Most Likely To: read the prompt, count to three, and everyone points at a face on their screen.",
          "Would You Rather in a Party Room: everyone sees the same question on their own phone and votes.",
          "Truth or Dare: one person shares the deck, the rest take turns. Pick dares people can do on camera.",
          "Hot seat: one person, 60 seconds, any question from the group.",
        ],
      },
      {
        heading: "Zoom games for family",
        items: [
          "Would You Rather: the easiest game for grandparents and kids on the same call.",
          "Charades: the actor sees the word on their phone, everyone else shouts guesses.",
          "Scavenger hunt: call out an item and the first person to hold it up to the camera wins the point.",
          "Spin the wheel: put everyone's name on the wheel and let it pick who answers next.",
          "Family trivia: one person hosts from the trivia game and keeps score.",
        ],
      },
      {
        heading: "Zoom icebreakers (5 minutes or less)",
        items: [
          "This or That: rapid choices, everyone answers in chat at the same time.",
          "Two Truths and a Lie: three facts, one fake, the call votes with reactions.",
          "Show and tell: 30 seconds each to show the strangest thing within arm's reach.",
          "One-word check-in: describe your week in one word, then explain it.",
          "Background guess: everyone guesses where in their home each person is sitting.",
        ],
      },
    ],
    howTo: [
      "Pick one person to host and share their screen, or open a Party Room and paste the code in the Zoom chat.",
      "Turn on gallery view so everyone can see each other react.",
      "Start with a 5-minute icebreaker, then move to a longer game like Werewolf or trivia.",
      "Switch games every 15 to 20 minutes before the energy drops.",
    ],
    tips: [
      { title: "Use a room for secret roles", body: "Werewolf and Mafia need secret roles. A Werewolf room sends each person their role on their own phone, so nothing leaks through screen share." },
      { title: "Mute the room during reveals", body: "Ask everyone to unmute only to vote or guess. It cuts echo and makes big reveals land." },
    ],
    faq: [
      { q: "What games can you play on Zoom for free?", a: "Werewolf, Mafia, Would You Rather, Most Likely To, This or That, Charades, Never Have I Ever and trivia all run free in a browser on PlayOffLimits. No download or account is needed." },
      { q: "How do you play games on Zoom with friends?", a: "Either share your screen and play a card game together, or open a Party Room and paste the room code in the chat so everyone joins from their own phone while staying on the call." },
      { q: "What are good Zoom games for large groups?", a: "Werewolf and Mafia work with up to 20 players. A Party Room lets everyone answer Would You Rather or Most Likely To on their own phone, and trivia in teams works with any size." },
      { q: "Do these Zoom games work on Google Meet and Teams too?", a: "Yes. Every game runs in a browser, so it works the same on Zoom, Google Meet, Microsoft Teams, FaceTime or Discord." },
    ],
    play: { href: "/party", label: "Open a Party Room for your call" },
    related: ["/google-meet-games", "/microsoft-teams-games", "/virtual-team-building-games", "/virtual-party-games", "/werewolf-game", "/questions/most-likely-to-questions", "/questions/truth-or-dare-questions"],
    group: "games",
  },
  {
    path: "/google-meet-games",
    title: "{n} Games to Play on Google Meet (Free, Browser-Based)",
    description:
      "{n} games to play on Google Meet with friends, students or coworkers. Free browser games that need no add-on: share a tab or let everyone join from their phone.",
    h1: "Games to Play on Google Meet",
    eyebrow: "📹 Google Meet games",
    emojis: ["📹", "🎯", "🎉"],
    intro:
      "{n} games that work on a Google Meet call without installing any add-on. Share a Chrome tab, or open a Party Room so everyone plays on their own phone.",
    quickAnswer:
      "The easiest games to play on Google Meet are Would You Rather, Most Likely To, Charades, trivia and Werewolf. Present a Chrome tab to play together on one screen, or open a Party Room and drop the code in the Meet chat so each person plays on their own phone. No Meet add-on or download is needed.",
    updated: "2026-12-18",
    sections: [
      {
        heading: "Google Meet games for friends",
        items: [
          "Werewolf: secret roles on every phone, a narrator voice and a group vote every day.",
          "This or That in a Party Room: the same choice on every phone, and everyone taps an answer.",
          "Most Likely To: read the prompt and everyone types a name in the chat on three.",
          "Never Have I Ever: fingers up to the camera, one goes down for each confession.",
          "Truth or Dare: present the deck tab and pass turns around the grid.",
        ],
      },
      {
        heading: "Google Meet games for students and classes",
        items: [
          "Would You Rather: students answer with the hand-raise or a thumbs-up reaction.",
          "Classroom trivia: present the trivia game and let teams answer in the chat.",
          "Charades: the actor reads the prompt privately, the class guesses out loud.",
          "Spin the wheel: put every student's name on the wheel to pick who answers next.",
          "Pictionary: one student draws on the Meet whiteboard while the rest guess.",
          "This or That: fast choices that work even with cameras off.",
        ],
      },
      {
        heading: "Google Meet games for coworkers",
        items: [
          "Two Truths and a Lie: a classic first-meeting game.",
          "Team trivia: split into breakout rooms, then come back for the answers.",
          "Most Likely To, work edition: who's most likely to reply-all by mistake?",
          "Desk scavenger hunt: first to hold up a stapler, a mug or a plant wins.",
        ],
      },
    ],
    howTo: [
      "Start the Meet and click Present now, then choose A tab and pick the game tab so sound comes through.",
      "For secret-role games, open a Party Room instead and paste the code in the Meet chat.",
      "Use reactions or the hand-raise for votes so nobody talks over each other.",
      "Keep each game to about 15 minutes, then switch.",
    ],
    tips: [
      { title: "Present a tab, not your whole screen", body: "Presenting a single Chrome tab shares the game's sound and hides your other windows." },
      { title: "Cameras off? Use the chat", body: "Most Likely To, This or That and trivia all work with typed answers, which is great for shy groups and classes." },
    ],
    faq: [
      { q: "Can you play games on Google Meet?", a: "Yes. Google Meet has no built-in party games, but you can present a browser tab with a free game, or have everyone join a Party Room from their phone while staying on the call." },
      { q: "What are fun Google Meet games for students?", a: "Would You Rather, classroom trivia, charades, This or That and a spin-the-wheel name picker all work well with a class, and none need student accounts." },
      { q: "Do I need a Google Meet add-on to play?", a: "No. Every game on this page runs in a normal browser tab, so there's nothing to install." },
    ],
    play: { href: "/party", label: "Open a Party Room for your Meet" },
    related: ["/zoom-games", "/microsoft-teams-games", "/virtual-team-building-games", "/classroom-games", "/virtual-party-games", "/wheel"],
    group: "games",
  },
  {
    path: "/microsoft-teams-games",
    title: "{n} Games to Play on Microsoft Teams Meetings (Free)",
    description:
      "{n} free games to play on Microsoft Teams calls with coworkers: icebreakers, team trivia, Werewolf and quick meeting games. Runs in a browser, no app to install.",
    h1: "Games to Play on Microsoft Teams",
    eyebrow: "💼 Teams meeting games",
    emojis: ["💼", "🧩", "🏆"],
    intro:
      "{n} work-friendly games for a Microsoft Teams meeting, from a 3-minute warm-up to a full team social. All of them run free in a browser, so IT doesn't need to approve anything.",
    quickAnswer:
      "Good games to play on Microsoft Teams are Two Truths and a Lie and This or That for quick warm-ups, team trivia for socials, Werewolf or Mafia for longer team events, and Would You Rather with work-safe questions. Share a browser window in the meeting, or post a Party Room code in the meeting chat so everyone plays on their own phone.",
    updated: "2026-12-18",
    sections: [
      {
        heading: "Quick Teams meeting warm-ups (under 5 minutes)",
        items: [
          "This or That: coffee or tea, mountains or beach. Everyone answers in the chat at once.",
          "One-word check-in: describe your week in one word, then explain it in one sentence.",
          "Two Truths and a Lie: one person per meeting, and the team votes with reactions.",
          "Would You Rather, work edition: work four 10-hour days or five 8-hour days?",
          "Emoji status: everyone posts the emoji that sums up their week.",
        ],
      },
      {
        heading: "Team social games (15 to 45 minutes)",
        items: [
          "Team trivia: split into breakout rooms, then the host reveals answers and scores.",
          "Werewolf or Mafia: secret roles on each phone and a group vote. Great for teams that like a debate.",
          "Would You Rather in a Party Room: the same question on every phone, and everyone votes.",
          "Charades: the actor sees the prompt on their phone, the team guesses on camera.",
          "Most Likely To, office edition: who's most likely to have 47 browser tabs open?",
          "Pictionary on the Teams whiteboard: draw, guess, rotate.",
        ],
      },
      {
        heading: "Games for hybrid teams",
        items: [
          "Party Room games: people in the office and at home all join from their own phones.",
          "Spin the wheel: pick who presents next or who answers the icebreaker.",
          "Photo challenge: post a photo of your desk view, and the team guesses whose it is.",
        ],
      },
    ],
    howTo: [
      "In the Teams meeting, click Share and choose the browser window with the game.",
      "Turn on Include computer sound so everyone hears timers and the narrator.",
      "For secret-role games, post a Party Room code in the meeting chat instead.",
      "Keep warm-ups to 5 minutes at the start of a meeting, and save longer games for a team social.",
    ],
    tips: [
      { title: "Keep it work-safe", body: "Stick to the clean decks. Would You Rather and Most Likely To both have office-friendly questions that still get people talking." },
      { title: "Rotate the host", body: "Let a different person run the game each week. It spreads the effort and gets quieter people involved." },
    ],
    faq: [
      { q: "Can you play games on Microsoft Teams?", a: "Yes. Share a browser window with a free game in the meeting, or post a Party Room code in the chat so everyone plays on their own phone. Nothing needs to be installed in Teams." },
      { q: "What are quick games to play in a Teams meeting?", a: "This or That, a one-word check-in, Two Truths and a Lie and a work-friendly Would You Rather each take under 5 minutes." },
      { q: "What games work for a virtual team social on Teams?", a: "Team trivia in breakout rooms, Werewolf or Mafia, Party Room question games and charades all work well for a 30 to 60 minute team social." },
    ],
    play: { href: "/games/trivia", label: "Start team trivia" },
    related: ["/virtual-team-building-games", "/zoom-games", "/google-meet-games", "/office-party-games", "/office-holiday-party-games", "/questions/icebreaker-games-for-work"],
    group: "games",
  },
  {
    path: "/virtual-team-building-games",
    title: "{n} Virtual Team Building Games & Activities (Free)",
    description:
      "{n} free virtual team building games and activities for remote teams: icebreakers, trivia, Werewolf and quick meeting games for Zoom, Teams or Google Meet.",
    h1: "Virtual Team Building Games",
    eyebrow: "🤝 Remote team activities",
    emojis: ["🤝", "💻", "🎯"],
    intro:
      "{n} virtual team building games and activities that remote teams actually enjoy. All free, all in a browser, and all built to work on Zoom, Microsoft Teams or Google Meet.",
    quickAnswer:
      "The best free virtual team building games are team trivia, Werewolf or Mafia, Two Truths and a Lie, Would You Rather with work-safe questions, Most Likely To and charades. Use a 5-minute icebreaker at the start of regular meetings, and a 30 to 60 minute game like trivia or Werewolf for a monthly team social.",
    updated: "2026-12-18",
    compare: {
      heading: "Virtual team building games compared",
      columns: ["Activity", "Team size", "Time", "Good for"],
      rows: [
        { name: "Team trivia", href: "/games/trivia", cells: ["4-100", "20-45 min", "Friendly competition"] },
        { name: "Werewolf / Mafia", href: "/werewolf-game", cells: ["6-20", "20-40 min", "Debate and trust"] },
        { name: "Two Truths and a Lie", href: "/questions/two-truths-and-a-lie-ideas", cells: ["3-15", "10 min", "Getting to know new hires"] },
        { name: "Would You Rather", href: "/games/would-you-rather", cells: ["2+", "5-15 min", "Meeting warm-ups"] },
        { name: "Most Likely To", href: "/games/most-likely-to", cells: ["3+", "5-15 min", "Laughs and team in-jokes"] },
        { name: "Charades", href: "/games/charades", cells: ["4-20", "15-20 min", "Energy boost"] },
        { name: "This or That", href: "/games/this-or-that", cells: ["2+", "3-5 min", "Cameras-off groups"] },
      ],
    },
    sections: [
      {
        heading: "Quick team building games for meetings",
        items: [
          "This or That: rapid choices answered in the chat. Works with cameras off.",
          "Two Truths and a Lie: one teammate per meeting. Great for new hires.",
          "Would You Rather, work edition: no meetings on Fridays, or a 4pm finish every day?",
          "Rose, bud, thorn: one win, one thing you're looking forward to, one challenge.",
          "Desk scavenger hunt: first person to hold up the item wins a point.",
          "Most Likely To, office edition: who's most likely to answer an email at midnight?",
        ],
      },
      {
        heading: "Longer team building activities (30 to 60 minutes)",
        items: [
          "Team trivia tournament: breakout rooms, five rounds, one champion team.",
          "Werewolf: the team has to find the hidden wolves through discussion and votes.",
          "Mafia night: same idea with a mafia theme and a narrator.",
          "Charades relay: teams race to guess five prompts the fastest.",
          "Most Likely To in a Party Room: everyone votes on their own phone, then the results come up together.",
          "Virtual escape-style riddles: teams solve riddles in breakout rooms and report back.",
        ],
      },
      {
        heading: "Team building ideas for the holidays",
        items: [
          "Virtual Secret Santa with a free name draw and gift ideas.",
          "Christmas trivia with questions about movies, songs and traditions.",
          "Holiday Most Likely To: who's most likely to still have decorations up in March?",
          "Ugly sweater vote: everyone shows their sweater and the team votes with reactions.",
        ],
      },
    ],
    howTo: [
      "Pick an activity that fits your time: under 5 minutes for a meeting opener, 30 to 60 minutes for a social.",
      "Share the game in your video call, or post a Party Room code so everyone plays on their own phone.",
      "Use breakout rooms for team games so smaller groups can talk.",
      "Keep it optional and low-pressure, and rotate who hosts.",
    ],
    tips: [
      { title: "Short and regular beats long and rare", body: "A 5-minute game at the start of the weekly meeting builds more connection than one big event a year." },
      { title: "Let quieter people play in the chat", body: "Games like This or That and trivia let people answer in text, so nobody has to perform on camera." },
    ],
    faq: [
      { q: "What are good virtual team building games?", a: "Team trivia, Werewolf or Mafia, Two Truths and a Lie, Would You Rather, Most Likely To and charades are all free, quick to explain and work on any video call." },
      { q: "How do you do team building virtually?", a: "Open regular meetings with a 5-minute icebreaker, run a 30 to 60 minute team game once a month, and use breakout rooms so smaller groups can talk." },
      { q: "Are there free virtual team building activities?", a: "Yes. Every game on this page is free in a browser with no download or account, and works on Zoom, Microsoft Teams and Google Meet." },
      { q: "What's a good virtual team building game for large teams?", a: "Team trivia scales to 100 people with breakout rooms, and a Party Room lets the whole team answer question games on their own phones." },
    ],
    play: { href: "/games/trivia", label: "Start team trivia" },
    related: ["/microsoft-teams-games", "/zoom-games", "/google-meet-games", "/office-holiday-party-games", "/questions/icebreaker-games-for-work", "/secret-santa/virtual"],
    group: "games",
  },
  {
    path: "/office-holiday-party-games",
    title: "{n} Office Holiday Party Games Coworkers Actually Enjoy",
    description:
      "{n} office holiday party games for coworkers, in person or virtual: work-safe icebreakers, Christmas trivia, team games and gift exchanges. Free, no supplies.",
    h1: "Office Holiday Party Games",
    eyebrow: "🎄 Work holiday party",
    emojis: ["🎄", "💼", "🎁"],
    intro:
      "{n} office holiday party games that work with coworkers, whether the party is in the break room, at a restaurant or on a video call. Every one is work-safe and needs no supplies.",
    quickAnswer:
      "The best office holiday party games are Christmas trivia in teams, a White Elephant or Secret Santa gift exchange, holiday Most Likely To, Two Truths and a Lie, Odd One Out and charades. They are work-safe, quick to explain and work with 8 to 100 people, in person or on Zoom or Teams.",
    updated: "2026-12-18",
    sections: [
      {
        heading: "Icebreakers for the office party",
        items: [
          "Holiday This or That: real tree or fake tree, cookies or candy canes? Everyone picks a side.",
          "Two Truths and a Lie, holiday edition: three facts about your holidays, one made up.",
          "Holiday Most Likely To: who's most likely to start playing Christmas music in November?",
          "Find someone who: a sheet of holiday facts and everyone hunts for a coworker who matches each one.",
          "Guess the baby photo: collect holiday baby photos and match them to coworkers.",
        ],
      },
      {
        heading: "Team games for the holiday party",
        items: [
          "Christmas trivia: split by department, five rounds, one winning team.",
          "Christmas charades: holiday movies and songs acted out with a 60-second timer.",
          "Odd One Out: everyone gets the same holiday word except one coworker, who has to bluff.",
          "Buzzkill: describe the holiday word without saying the three forbidden ones.",
          "Name that Christmas song: hum the tune, your team guesses.",
          "Ugly sweater contest: everyone votes with a show of hands or reactions.",
        ],
      },
      {
        heading: "Gift exchange games",
        items: [
          "White Elephant: everyone brings a gift and can steal from the person before them.",
          "Secret Santa: draw names in seconds, set a budget, and reveal at the party.",
          "Left-right gift game: pass gifts left or right as a holiday story is read out.",
          "Gift auction: hand out play money and let coworkers bid on wrapped gifts.",
        ],
      },
      {
        heading: "Virtual office holiday party games",
        items: [
          "Virtual Christmas trivia with teams in breakout rooms.",
          "Virtual Secret Santa: draw names online and mail gifts before the call.",
          "Holiday Would You Rather: answer in the chat at the same time.",
          "Werewolf in a Werewolf room: secret roles on every phone, great for remote teams.",
        ],
      },
    ],
    howTo: [
      "Open with a 5-minute icebreaker while people grab food.",
      "Run one team game, like trivia or charades, as the main event.",
      "Finish with the gift exchange, since it's the part people wait for.",
      "Keep everything optional and work-safe, and have prizes for the winning team.",
    ],
    tips: [
      { title: "Mix departments on each team", body: "Mixing departments into teams gets people talking to coworkers they never see. Number people off as they arrive." },
      { title: "Plan for the size of the room", body: "Under 15 people can play as one group. Over 15, split into teams of 5 to 8 so everyone gets a turn." },
    ],
    faq: [
      { q: "What are good office holiday party games?", a: "Christmas trivia, White Elephant or Secret Santa, holiday Most Likely To, Two Truths and a Lie, Odd One Out and Christmas charades are work-safe, quick to explain and work with big groups." },
      { q: "What games can you play at a virtual office holiday party?", a: "Christmas trivia in breakout rooms, virtual Secret Santa, holiday Would You Rather in the chat and Werewolf in a Party Room all work on Zoom, Teams or Google Meet." },
      { q: "How do you make an office holiday party fun?", a: "Start with an easy icebreaker, run one team game as the main event, end with a gift exchange, and keep every game optional." },
    ],
    play: { href: "/games/trivia", label: "Start Christmas trivia" },
    related: ["/office-party-games", "/christmas-party-games", "/white-elephant/rules", "/secret-santa/office", "/questions/christmas-trivia-questions", "/virtual-team-building-games"],
    group: "seasonal",
  },
];
