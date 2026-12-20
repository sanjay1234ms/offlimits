import type { KeywordPage } from "./types";

/** "Games like X" / "X alternatives" pages. Factual and fair about the
 * original (what it is, what it costs, how it's played) and honest about
 * what OffLimits does and doesn't do the same way. Not affiliated with any
 * of the games named. */
export const ALTERNATIVE_PAGES: KeywordPage[] = [
  {
    path: "/games-like-jackbox",
    title: "{n} Free Games Like Jackbox (Jackbox Alternatives, No Download)",
    description:
      "{n} free games like Jackbox for game night: bluffing, drawing-free party games and phone-controller games you can play in a browser. No purchase, no download.",
    h1: "Free Games Like Jackbox",
    eyebrow: "📱 Jackbox alternatives",
    emojis: ["📱", "🎉", "😂"],
    intro:
      "Jackbox Party Packs are paid games you run on a TV, console or computer while everyone plays on their phones. If you want that same loud, phones-out game night for free, these {n} games get close, and they run in any browser.",
    quickAnswer:
      "The best free games like Jackbox are bluffing games (write a fake answer and fool your friends), Party Room question games where everyone votes on their own phone, Werewolf with secret roles on each phone, and word games like Buzzkill and Odd One Out. OffLimits runs all of them free in a browser, with no purchase or app.",
    updated: "2026-12-19",
    compare: {
      heading: "Jackbox vs free alternatives",
      columns: ["Game", "Price", "How you play", "Like Jackbox because"],
      rows: [
        { name: "Jackbox Party Packs", cells: ["Paid packs", "TV screen + phones join at jackbox.tv", "The original"] },
        { name: "Fake News Factory", href: "/games/fake-news-factory", cells: ["Free", "Pass one phone", "Write a lie, spot the others"] },
        { name: "Party Room", href: "/party", cells: ["Free", "Every phone joins with a code", "Everyone votes on their own phone"] },
        { name: "Werewolf / Mafia", href: "/werewolf-game", cells: ["Free", "Every phone gets a secret role", "Bluffing and accusations"] },
        { name: "Odd One Out", href: "/games/odd-one-out", cells: ["Free", "Pass one phone", "Find the impostor"] },
        { name: "Buzzkill", href: "/games/buzzkill", cells: ["Free", "One phone, teams", "Fast word guessing"] },
      ],
    },
    sections: [
      {
        heading: "Bluffing games like Jackbox",
        items: [
          "Fake News Factory: everyone writes a convincing fake answer, then the group tries to spot the real one. The closest free match to a bluffing round.",
          "Odd One Out: everyone sees the same secret word except one impostor, who has to blend in while the group hunts for them.",
          "Werewolf / Mafia: secret roles on each phone and a spoken narrator. Night falls, someone is out, and the group argues about who did it.",
          "Two truths and a lie: no app needed, just a good poker face.",
        ],
      },
      {
        heading: "Phone-controller games (everyone on their own phone)",
        items: [
          "Party Room: the host opens a room, everyone joins with a code, and the same card appears on every phone for Would You Rather, Never Have I Ever, Most Likely To and This or That.",
          "Most Likely To: Secret Vote: everyone votes in secret, then the bars race up and a winner gets crowned.",
          "He Said, She Said and the bride quiz: guests play on their own phones with a live leaderboard.",
          "Werewolf room: each player sees only their own role, so nobody can peek.",
        ],
      },
      {
        heading: "Fast, loud word games",
        items: [
          "Buzzkill: describe the word without saying any of the three forbidden ones, 30 seconds on the clock.",
          "Fast 5: name five things in a category before the buzzer.",
          "Charades: acting prompts with a 60-second timer on the phone.",
          "Say It Backwards: read a phrase backwards and let your team decode it.",
          "Miss a Beat: rhythmic word association. Hesitate and you're out.",
        ],
      },
      {
        heading: "Question games for between rounds",
        items: [
          "Would You Rather: two impossible options and an argument every time.",
          "Never Have I Ever: ten fingers up, one down for every confession.",
          "Trivia: questions read out, answers revealed with a tap.",
          "This or That: rapid-fire choices, first instinct only.",
        ],
      },
    ],
    howTo: [
      "If you want everyone on their own phone, open a Party Room or a Werewolf room and share the code.",
      "For bluffing and word games, pass one phone around or put it in the middle of the table.",
      "On a TV, cast or mirror your phone or laptop browser so the whole room can see the card.",
    ],
    tips: [
      { title: "Where Jackbox is better", body: "Jackbox has polished drawing games and big-screen animation that a free browser game doesn't try to copy. If those are your group's favourites, a pack is worth buying." },
      { title: "Where free wins", body: "No purchase, nothing to install, and it works on a phone with no TV. Good for a quick game at a bar, on a trip or at a party where nobody brought a console." },
      { title: "Mix both", body: "Plenty of groups play a few free rounds while people arrive and bring out the big-screen games later." },
    ],
    faq: [
      { q: "Is there a free version of Jackbox?", a: "Jackbox Party Packs are paid, though Jackbox has offered some free games over the years. For a free alternative that runs in a browser, OffLimits has bluffing, word and phone-voting games with no purchase or download." },
      { q: "What games are like Jackbox?", a: "Bluffing games like Fake News Factory, impostor games like Odd One Out and Werewolf, word games like Buzzkill, and phone-voting games in a Party Room." },
      { q: "Can everyone play on their own phone like Jackbox?", a: "Yes, in a Party Room or a Werewolf room: the host shares a code and each player joins on their own phone. Other games are pass-the-phone." },
      { q: "Do these games need a TV?", a: "No. They work on one phone. If you want a big screen, cast or mirror the browser to your TV." },
      { q: "Is OffLimits connected to Jackbox?", a: "No. OffLimits is an independent free party-game site and isn't affiliated with Jackbox Games." },
    ],
    play: { href: "/party", label: "Open a Party Room" },
    related: ["/kahoot-alternatives", "/games-like-among-us", "/games-like-codenames", "/zoom-games", "/party-games-for-large-groups", "/best-party-games"],
    group: "games",
  },
  {
    path: "/kahoot-alternatives",
    title: "{n} Free Kahoot Alternatives & Games Like Kahoot for Parties",
    description:
      "{n} free Kahoot alternatives and games like Kahoot for parties, offices and family nights: live phone voting, quiz games with leaderboards and trivia. No sign-up.",
    h1: "Free Kahoot Alternatives for Parties",
    eyebrow: "🏆 Games like Kahoot",
    emojis: ["🏆", "❓", "📱"],
    intro:
      "Kahoot! is a quiz platform: a host shows questions on a big screen and everyone answers on their own device. For a classroom it's hard to beat. For a party, an office social or a family night, these {n} free games give you the same buzz with less setup.",
    quickAnswer:
      "Good free alternatives to Kahoot for parties are live phone-voting games (a Party Room where everyone answers the same card), quiz games with a live leaderboard like He Said, She Said and the bride quiz, Most Likely To: Secret Vote, and host-led trivia. On OffLimits they are free in a browser with no sign-up for players.",
    updated: "2026-12-19",
    compare: {
      heading: "Kahoot vs free party alternatives",
      columns: ["Game", "Price", "How players join", "Best for"],
      rows: [
        { name: "Kahoot!", cells: ["Free plan with limits, paid plans", "Game PIN on each device", "Classrooms and training"] },
        { name: "Party Room", href: "/party", cells: ["Free", "Room code on each phone", "Parties and office socials"] },
        { name: "He Said, She Said", href: "/bridal-shower-games#play-hesaid", cells: ["Free", "Link on each phone, live leaderboard", "Showers and weddings"] },
        { name: "Bride quiz", href: "/bachelorette-party-games#play-quiz", cells: ["Free", "Link on each phone, live leaderboard", "Make your own quiz about someone"] },
        { name: "Most Likely To: Secret Vote", href: "/most-likely-to-game", cells: ["Free", "Pass one phone", "Friends and teams"] },
        { name: "Trivia", href: "/games/trivia", cells: ["Free", "Host reads, teams answer", "Pub-quiz nights"] },
      ],
    },
    sections: [
      {
        heading: "Live phone games like Kahoot",
        items: [
          "Party Room: the host opens a room, everyone joins with a code on their phone and answers the same Would You Rather, This or That or Most Likely To card.",
          "He Said, She Said: guests guess who said it on their own phones while a live leaderboard updates.",
          "Bride quiz: write a quiz about one person, send the link, and everyone plays on their own phone with a live leaderboard.",
          "Werewolf room: every player joins from their phone and gets a secret role.",
        ],
      },
      {
        heading: "Quiz and trivia games",
        items: [
          "Trivia: the host reads from the phone and taps to reveal each answer. Teams write answers down or shout them out.",
          "Christmas movie trivia, general knowledge and themed lists on our question pages, ready to read out.",
          "Fast 5: name five things in the category before the buzzer, with a scorebar to keep points.",
          "Odd One Out: a quick-thinking word game that keeps the whole room involved.",
        ],
      },
      {
        heading: "Games like Kahoot for the office",
        items: [
          "This or That in a Party Room as a 5-minute meeting opener.",
          "Would You Rather, office deck: work-safe questions for team socials.",
          "Team trivia with breakout rooms on a video call.",
          "Most Likely To: Secret Vote for team awards at the holiday party.",
        ],
      },
    ],
    howTo: [
      "Pick a live game (Party Room or a leaderboard quiz) if you want everyone on their own phone.",
      "Share the room code or link in the group chat or on the screen.",
      "For trivia, one person hosts from their phone and keeps score with the scorebar.",
    ],
    tips: [
      { title: "Where Kahoot is better", body: "If you need to write your own multiple-choice questions on any topic, run reports or teach a class, Kahoot is built for that. OffLimits only lets you write your own quiz in the bride quiz." },
      { title: "Where these win", body: "Party question games are about opinions and stories, not right answers, so nobody feels left out for not knowing a fact." },
      { title: "Keep rounds short", body: "Five to ten questions per round keeps the energy up. Switch games before people start checking their phones for other reasons." },
    ],
    faq: [
      { q: "Is there a free alternative to Kahoot?", a: "For parties and socials, yes: OffLimits has free live phone games like the Party Room and leaderboard quizzes, plus host-led trivia, with no sign-up for players." },
      { q: "What games are like Kahoot?", a: "Live voting games where everyone answers on their own phone, quiz games with a leaderboard, and trivia nights with a host." },
      { q: "Can I make my own quiz?", a: "Yes, in the bride quiz: write questions about one person and share the link. For other topics, Kahoot or a similar quiz maker is a better fit." },
      { q: "Do players need an account?", a: "No. Players join with a code or link in their browser." },
      { q: "Is OffLimits connected to Kahoot?", a: "No. OffLimits is independent and isn't affiliated with Kahoot!." },
    ],
    play: { href: "/party", label: "Open a Party Room" },
    related: ["/games-like-jackbox", "/virtual-team-building-games", "/office-holiday-party-games", "/microsoft-teams-games", "/games/trivia", "/questions/trivia-questions-and-answers"],
    group: "games",
  },
  {
    path: "/games-like-among-us",
    title: "{n} Free Games Like Among Us You Can Play in Person or Online",
    description:
      "{n} free games like Among Us: impostor and social deduction games such as Werewolf, Mafia and Odd One Out. Play in person on phones or on a video call, no download.",
    h1: "Free Games Like Among Us",
    eyebrow: "🕵️ Impostor games",
    emojis: ["🕵️", "🐺", "🔪"],
    intro:
      "Among Us, from Innersloth, is an online social deduction game: crewmates do tasks while impostors pick them off, and everyone argues in the meeting. If your group loves the accusing and lying, these {n} free impostor games work in person or on a call.",
    quickAnswer:
      "The best free games like Among Us are Werewolf and Mafia (secret roles, a night phase and a vote), Odd One Out (everyone knows the word except the impostor), Fake News Factory (spot the liar), and Two truths and a lie. On OffLimits, Werewolf gives every player a secret role on their own phone with a spoken narrator.",
    updated: "2026-12-19",
    compare: {
      heading: "Among Us vs free impostor games",
      columns: ["Game", "Players", "Where you play", "Like Among Us because"],
      rows: [
        { name: "Among Us", cells: ["4-15", "Online, on each device", "The original"] },
        { name: "Werewolf", href: "/werewolf-game", cells: ["4-20", "Each phone in the room or on a call", "Secret killers, meetings and votes"] },
        { name: "Mafia", href: "/mafia-game", cells: ["6-20", "Each phone or one narrator", "Same idea, city setting"] },
        { name: "Odd One Out", href: "/games/odd-one-out", cells: ["3-30", "Pass one phone", "One impostor blends in"] },
        { name: "Fake News Factory", href: "/games/fake-news-factory", cells: ["3-10", "Pass one phone", "Spot the liar"] },
      ],
    },
    sections: [
      {
        heading: "Social deduction games like Among Us",
        items: [
          "Werewolf: werewolves pick someone off each night, the village votes each day. Roles like the Seer and Doctor add twists.",
          "Mafia: the same idea in a city, with the mafia, detectives and a doctor.",
          "Odd One Out: everyone gets the same word except the impostor, who has to fake it through the clues.",
          "Fake News Factory: everyone writes a convincing lie and the group votes on the real answer.",
          "Two truths and a lie: the simplest version, nothing needed.",
        ],
      },
      {
        heading: "How to play Among Us-style games in person",
        items: [
          "Sit in a circle so everyone can watch faces during the vote.",
          "Use phones for secret roles so nobody sees anyone else's card.",
          "Give each discussion a time limit, like the emergency meeting timer.",
          "Let eliminated players stay as silent ghosts. They get to watch the drama.",
        ],
      },
      {
        heading: "Playing online with friends",
        items: [
          "Open a Werewolf room, share the 6-character code on your video call, and each player gets their role privately.",
          "Turn cameras on for the day phase. Faces give away more than words.",
          "Use the call chat for votes so everyone answers at the same time.",
        ],
      },
    ],
    howTo: [
      "Open a Werewolf room and share the code, or pass one phone for Odd One Out.",
      "Everyone checks their secret role without showing anyone.",
      "Discuss, accuse, vote. The impostors win if they outlast the village.",
    ],
    tips: [
      { title: "Where Among Us is better", body: "Among Us has the map, tasks and sabotage. Werewolf-style games are all about talking, so they work best when your group likes arguing more than running around a map." },
      { title: "Start with fewer roles", body: "For a first game, use werewolves, a Seer and villagers only. Add special roles once everyone knows the flow." },
      { title: "Bigger is better", body: "Seven to twelve players is the sweet spot for Werewolf. Odd One Out works with as few as three." },
    ],
    faq: [
      { q: "What games are like Among Us?", a: "Werewolf, Mafia, Odd One Out, Fake News Factory and Two truths and a lie are all social deduction games built on hidden roles and lying." },
      { q: "Is there a free game like Among Us to play in person?", a: "Yes. Werewolf and Mafia on OffLimits are free: each player gets a secret role on their phone and a narrator voice runs the night." },
      { q: "Can we play online on a video call?", a: "Yes. Open a Werewolf room, share the code on the call and everyone joins from their own phone." },
      { q: "How many players do you need?", a: "Odd One Out works from 3 players. Werewolf and Mafia are best with 6 to 20." },
      { q: "Is OffLimits connected to Among Us?", a: "No. OffLimits is independent and isn't affiliated with Innersloth or Among Us." },
    ],
    play: { href: "/werewolf-game", label: "Play Werewolf" },
    related: ["/imposter-game", "/werewolf-game", "/mafia-game", "/games-like-jackbox", "/games-like-codenames", "/zoom-games", "/party-games-for-large-groups"],
    group: "games",
  },
  {
    path: "/games-like-codenames",
    title: "{n} Free Games Like Codenames (Word Games for Teams)",
    description:
      "{n} free games like Codenames: team word games such as Buzzkill, Odd One Out, Charades and Fast 5. Play on one phone at a party or on a video call.",
    h1: "Free Games Like Codenames",
    eyebrow: "🔤 Team word games",
    emojis: ["🔤", "🕵️", "🧠"],
    intro:
      "Codenames, designed by Vlaada Chvátil and published by Czech Games Edition, is a team word game: one clue-giver links words on a grid and their team guesses. If your group loves clever clues and team guessing, these {n} free word games scratch the same itch.",
    quickAnswer:
      "Free games like Codenames are team word games where one person gives clues and the team guesses: Buzzkill (describe a word without three forbidden words), Odd One Out (spot who doesn't know the word), Charades, Say It Backwards and Fast 5. They aren't a copy of the Codenames grid, but they bring the same clue-and-guess team play to one phone.",
    updated: "2026-12-19",
    sections: [
      {
        heading: "Clue-giving word games",
        items: [
          "Buzzkill: describe the word to your team without saying any of the three forbidden words. 30 seconds a turn.",
          "Charades: act the word or phrase, no talking.",
          "Say It Backwards: read a phrase backwards and let your team decode it.",
          "One-word clue: give one word only and see if your team can guess the answer from it.",
        ],
      },
      {
        heading: "Word games with a twist",
        items: [
          "Odd One Out: everyone but the impostor knows the word. Give a clue that proves you know it without giving it away.",
          "Fast 5: name five things in the category before the buzzer.",
          "Miss a Beat: rhythmic word association. Hesitate and you're out.",
          "Fake News Factory: write a convincing fake answer that fools the other team.",
        ],
      },
      {
        heading: "How to play team word games well",
        items: [
          "Split into two teams of similar size and alternate turns.",
          "Keep score with the scorebar so nobody argues about points.",
          "Rotate the clue-giver every turn so everyone gets a go.",
          "Set a timer. Pressure is where the funniest clues come from.",
        ],
      },
    ],
    tips: [
      { title: "Where Codenames is better", body: "If your group wants the strategy of linking several words with one clue, nothing replaces the original. These games are faster and louder." },
      { title: "Good for big groups", body: "Buzzkill, Charades and Odd One Out work with 10 or more people, which is where a grid game starts to drag." },
      { title: "Works on a call", body: "Buzzkill and Charades both work on a video call: the clue-giver reads from their phone and the team guesses on camera." },
    ],
    faq: [
      { q: "What games are like Codenames?", a: "Team word games where one person gives clues and the team guesses: Buzzkill, Charades, Odd One Out, Say It Backwards and Fast 5." },
      { q: "Is there a free game like Codenames?", a: "Yes. The word games on OffLimits are free in the browser on one phone, with no download." },
      { q: "Can you play these online?", a: "Yes. The clue-giver reads from their phone on a video call and their team guesses on camera." },
      { q: "How many players do you need?", a: "Four or more, split into two teams. Odd One Out works from three." },
      { q: "Is OffLimits connected to Codenames?", a: "No. OffLimits is independent and isn't affiliated with Czech Games Edition or Codenames." },
    ],
    play: { href: "/games/buzzkill", label: "Play Buzzkill" },
    related: ["/games-like-jackbox", "/games-like-among-us", "/kahoot-alternatives", "/games-to-play-with-friends", "/party-games-for-small-groups"],
    group: "games",
  },
];
