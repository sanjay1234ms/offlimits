import type { KeywordPage } from "./types";

/** Early-2027 event pages: Valentine's party/adults and Super Bowl party
 * games plus the squares board. Published in December so they are indexed
 * before the January and February search peaks. */
export const EVENT_2027_PAGES: KeywordPage[] = [
  {
    path: "/valentines-party-games",
    title: "{n} Valentine's Party Games for Groups, Galentine's & Singles",
    description:
      "{n} Valentine's Day party games for groups: Galentine's, anti-Valentine's and mixed crowds. Free phone games, no download, plus printable-free ideas for the party.",
    h1: "Valentine's Party Games for Groups",
    eyebrow: "💘 Valentine's party",
    emojis: ["💘", "🍫", "🥂"],
    intro:
      "{n} Valentine's party games that work for a room full of friends, not just couples: Galentine's nights, singles parties and mixed groups. Most run free on one phone you pass around.",
    quickAnswer:
      "The best Valentine's party games for groups are Most Likely To (love-life edition), Never Have I Ever, Would You Rather with dating questions, a Valentine's trivia round, and Charades with rom-com titles. For couples at the party, add a couples quiz. Everything here runs free in a browser on one phone.",
    updated: "2026-12-19",
    compare: {
      heading: "Valentine's party games compared",
      columns: ["Game", "Players", "Vibe", "Best for"],
      rows: [
        { name: "Most Likely To", href: "/games/most-likely-to", cells: ["3+", "Funny, a little exposing", "Galentine's"] },
        { name: "Never Have I Ever", href: "/games/never-have-i-ever", cells: ["4+", "Confessions", "Close friends"] },
        { name: "Would You Rather", href: "/games/would-you-rather", cells: ["3+", "Debates", "Mixed groups"] },
        { name: "Charades", href: "/games/charades", cells: ["4-20", "Loud", "Big parties"] },
        { name: "Couples Quiz", href: "/valentines-day-games#play-quiz", cells: ["2 per team", "Sweet, competitive", "Couples at the party"] },
        { name: "Odd One Out", href: "/games/odd-one-out", cells: ["3-30", "Bluffing", "Singles parties"] },
      ],
    },
    sections: [
      {
        heading: "Galentine's games",
        intro: "For a night with your best friends, no partners needed.",
        items: [
          "Most Likely To, love-life edition: who is most likely to text their ex tonight, marry someone they met on holiday, or plan the whole wedding before the second date.",
          "Never Have I Ever, dating round: ten fingers up, one down for every app match, blind date or 2 a.m. message you'd rather forget.",
          "Rate the rom-com: everyone ranks the same five rom-coms in secret, then reveal and defend your number one.",
          "Red flag, green flag: one person reads a dating habit, everyone shouts red or green, and the one who disagrees explains.",
          "Compliment roulette: spin the wheel with everyone's name on it and the person it lands on gets three honest compliments.",
          "Galentine's awards: vote on best advice-giver, worst taste in partners and most likely to cry at a wedding.",
        ],
      },
      {
        heading: "Anti-Valentine's and singles party games",
        items: [
          "Odd One Out: everyone gets the same secret word except the impostor. Use Valentine's words like chocolate, roses and proposal.",
          "Worst date story: everyone tells one true story and one made-up one, and the group votes on which is real.",
          "Would You Rather, single life: would you rather be set up by your mum or by your best friend?",
          "Break-up song charades: act out the song title, no humming allowed.",
          "Fake News Factory: write a convincing fake love story about someone in the room, then spot everyone else's lie.",
          "Pirate Barrel: take turns, and whoever launches the pirate picks the next song.",
        ],
      },
      {
        heading: "Mixed group and couples party games",
        items: [
          "Couples Quiz at the party: each couple answers in secret on one phone, and the most in-sync pair wins the chocolates.",
          "The Newlywed round: ask each partner the same three questions and compare answers out loud.",
          "Valentine's trivia: when was the first Valentine's card sent, what does a yellow rose mean, which rom-com has the airport chase.",
          "This or That, date night: dinner out or takeaway, flowers or chocolate, first move or wait.",
          "How Well Do You Know Me: pairs swap phones and answer as each other.",
          "Charades with rom-com titles: The Notebook, Titanic, Love Actually, Pretty Woman.",
        ],
      },
      {
        heading: "Quick Valentine's icebreakers",
        items: [
          "First crush: everyone says theirs in five words or less.",
          "Love language guess: the group guesses each person's love language before they reveal it.",
          "Hot seat, sweet version: one person, 60 seconds, only questions about romance.",
          "Two truths and a lie, dating edition.",
          "Emoji date: describe your ideal date in three emojis and let the group decode it.",
        ],
      },
    ],
    howTo: [
      "Pick one warm-up from the icebreakers while people arrive.",
      "Open Most Likely To or Never Have I Ever on one phone and pass it around the circle.",
      "Switch to a team game like Charades or Odd One Out once the room is loud.",
      "Finish with awards or a couples quiz so the night ends on a laugh.",
    ],
    tips: [
      { title: "Read the room", body: "A mixed group with new couples doesn't want the same questions as a Galentine's night. Start mild and let the group ask for spicier." },
      { title: "Prizes help", body: "Heart-shaped chocolates or a cheap rose for each round winner makes even quick games feel like an event." },
      { title: "Singles first", body: "At a party with both couples and singles, start with group games. Couples-only games work best later, once everyone is warmed up." },
    ],
    faq: [
      { q: "What games can you play at a Valentine's party?", a: "Most Likely To, Never Have I Ever, Would You Rather, Charades with rom-com titles, Odd One Out with Valentine's words, Valentine's trivia and a couples quiz. They all run free in a browser on one phone." },
      { q: "What are good Galentine's Day games?", a: "Most Likely To with love-life questions, Never Have I Ever dating rounds, red flag or green flag, rate the rom-com and Galentine's awards." },
      { q: "What games work for a singles or anti-Valentine's party?", a: "Odd One Out, worst date story, Fake News Factory and break-up song charades keep the focus on laughing, not on who's single." },
      { q: "Are there adult Valentine's party games?", a: "Yes. For a grown-up crowd, see our Valentine's games for adults page, and the 18+ decks sit behind an age check." },
      { q: "Do I need to download anything?", a: "No. Every game here plays in the browser on a phone, tablet or laptop, and there's no sign-up." },
    ],
    play: { href: "/games/most-likely-to", label: "Play Most Likely To" },
    related: ["/valentines-day-games", "/valentines-day-games-for-adults", "/couples-games", "/questions/most-likely-to-questions", "/house-party-games-for-adults", "/party-games-for-small-groups"],
    group: "seasonal",
  },
  {
    path: "/valentines-day-games-for-adults",
    title: "{n} Valentine's Day Games for Adults (Flirty, Funny & Spicy)",
    description:
      "{n} Valentine's Day games for adults: flirty couples games, grown-up party games and spicy truth or dare. Free in the browser, with an 18+ deck behind an age check.",
    h1: "Valentine's Day Games for Adults",
    eyebrow: "🌹 Grown-ups only",
    emojis: ["🌹", "🍷", "🔥"],
    intro:
      "{n} Valentine's games for grown-ups, from flirty questions for a date night in to a party where everyone is over 18. The cheeky ones are on this page; the explicit decks are behind an age check.",
    quickAnswer:
      "Good Valentine's Day games for adults are a couples quiz, flirty Would You Rather, Never Have I Ever with dating questions, couples truth or dare with a spice level you choose, and a Most Likely To round at a grown-up party. OffLimits runs them free in a browser, and the 18+ decks sit behind an age check.",
    updated: "2026-12-19",
    sections: [
      {
        heading: "Flirty games for a date night in",
        items: [
          "Couples Quiz: both answer in secret on one phone, then see how many you matched.",
          "Couples Truth or Dare: a five-level deck from sweet to very much not. Agree on the level before you start.",
          "Flirty Would You Rather: would you rather plan the date or be surprised by it?",
          "36 questions night: take turns asking deeper questions, one each, no phones in between.",
          "Memory lane: each of you names a moment from your first month together and the other guesses the date.",
          "Rate the kiss: a silly scoring round with a scorecard and a lot of overacting.",
        ],
      },
      {
        heading: "Grown-up Valentine's party games",
        items: [
          "Most Likely To, adults edition: who is most likely to propose in a restaurant, or forget Valentine's entirely?",
          "Never Have I Ever, dating round: apps, exes, blind dates and bad first kisses.",
          "Pick your poison: this or that with wine, cocktails and the people you'd share them with.",
          "Confession jar: everyone writes an anonymous dating confession and the group guesses who wrote it.",
          "Truth or dare with a spice meter: start on level one and let the group vote it up.",
          "Hot seat, after dark: 60 seconds of questions you'd only ask over a second glass.",
        ],
      },
      {
        heading: "Flirty questions to ask",
        items: [
          "What was the moment you knew you liked me?",
          "What's the most romantic thing someone has done for you?",
          "Which song would be on the soundtrack of our first date?",
          "What's one date you've always wanted to go on and never have?",
          "What do you notice first when you meet someone?",
          "What's the best compliment you've ever been given?",
          "If tonight were a film, what would it be called?",
          "What's something small I do that you love?",
        ],
      },
    ],
    howTo: [
      "Agree on how spicy the night should be before you open any deck.",
      "Start with a quiz or flirty questions, then move up the levels if you're both into it.",
      "At a party, keep group games on the mild side and save the explicit decks for people who opted in.",
    ],
    tips: [
      { title: "Consent beats a dare", body: "Anyone can skip any card, no questions asked. The night is more fun when nobody feels cornered." },
      { title: "Set the scene", body: "Phones face down except the one you're playing on, and a drink each. It changes the mood more than the questions do." },
      { title: "Keep a cheat sheet", body: "Write down the best answers. They make next year's quiz much easier to write." },
    ],
    faq: [
      { q: "What are fun Valentine's Day games for adults?", a: "A couples quiz, flirty Would You Rather, Never Have I Ever with dating questions, couples truth or dare with a spice level and Most Likely To at a grown-up party." },
      { q: "What can couples play on Valentine's night at home?", a: "The Couples Quiz and Couples Truth or Dare both run on one phone. Start on the sweet levels and move up only if you both want to." },
      { q: "Is there a spicy Valentine's truth or dare?", a: "Yes. The couples deck has five levels, and the top three are 18+ and sit behind an age check." },
      { q: "Are these games free?", a: "The games and the questions on this page are free. The full 18+ decks give you ten free cards, then an optional pass unlocks the rest." },
    ],
    play: { href: "/valentines-day-games#play-deck", label: "Play couples truth or dare" },
    related: ["/valentines-party-games", "/valentines-day-games", "/couples-games", "/questions/dirty-truth-or-dare-questions", "/18-plus-party-games", "/house-party-games-for-adults"],
    group: "seasonal",
  },
  {
    path: "/super-bowl-party-games",
    title: "{n} Super Bowl Party Games for Adults, Kids & Families (Free)",
    description:
      "{n} Super Bowl party games: a free squares board, prop bets, commercial bingo, halftime games and football trivia. No download, works on one phone.",
    h1: "Super Bowl Party Games",
    eyebrow: "🏈 Big game party",
    emojis: ["🏈", "🍕", "🏆"],
    intro:
      "{n} Super Bowl party games that keep everyone in it, including the people who only came for the food and the commercials. Start with a free squares board, then fill the breaks with the games below.",
    quickAnswer:
      "The best Super Bowl party games are a squares board (100 squares, numbers drawn at random, winners each quarter), prop bets on the coin toss and anthem, commercial bingo, halftime trivia and Most Likely To between plays. Use the free squares board on this site and keep the rest on one phone.",
    updated: "2026-12-19",
    compare: {
      heading: "Super Bowl party games compared",
      columns: ["Game", "Players", "When to play", "Football knowledge needed"],
      rows: [
        { name: "Squares", href: "/super-bowl-squares", cells: ["Up to 100", "Whole game", "None"] },
        { name: "Prop bets", cells: ["Any", "Before kickoff", "None"] },
        { name: "Commercial bingo", cells: ["Any", "Ad breaks", "None"] },
        { name: "Football trivia", href: "/games/trivia", cells: ["2+", "Halftime", "Some"] },
        { name: "Most Likely To", href: "/games/most-likely-to", cells: ["3+", "Timeouts", "None"] },
        { name: "Fast 5", href: "/games/fast-5", cells: ["2-12", "Halftime", "A little"] },
      ],
    },
    sections: [
      {
        heading: "Games that run the whole game",
        items: [
          "Squares: sell 100 squares, draw the numbers after the board is full, and pay out at the end of each quarter. Use our free squares board.",
          "Prop bet sheet: guests predict the coin toss, the length of the anthem, the first score and the MVP before kickoff. Most right wins.",
          "Score prediction: everyone writes the final score; closest without going over takes the prize.",
          "Drink or dodge: everyone picks a team; take a sip or dodge a forfeit every time the other side scores.",
          "Snack draft: before kickoff, draft the snack table. Whoever picked the dish that runs out first gets a point.",
        ],
      },
      {
        heading: "Commercial break and halftime games",
        items: [
          "Commercial bingo: squares for a celebrity cameo, an animal, a car, a beer ad and a sad ad. First full row shouts bingo.",
          "Rate the ad: everyone scores each commercial out of ten and the best ad of the night is crowned.",
          "Halftime trivia: ten football and halftime show questions read from the trivia game.",
          "Fast 5: name five NFL teams, five snack foods or five halftime performers before the buzzer.",
          "Halftime show bingo: costume change, surprise guest, fireworks, a song from the last decade.",
          "Charades, football edition: touchdown dance, the wave, a referee review, a fumble.",
        ],
      },
      {
        heading: "Super Bowl party games for kids and families",
        items: [
          "Team colours scavenger hunt: find five things in the house in each team's colours.",
          "Paper football: fold a paper triangle and flick it through finger goalposts.",
          "Guess the yards: before each big play, kids guess how many yards it'll go.",
          "Spin the wheel: put the snacks on the wheel and spin at every score to see what's next.",
          "Would You Rather, football edition: would you rather be the quarterback or the halftime performer?",
        ],
      },
      {
        heading: "Super Bowl party games for adults",
        items: [
          "Prop bets with forfeits: the loser of each prop takes a dare from the group.",
          "Most Likely To, game day edition: who is most likely to cry at a commercial, or leave before the fourth quarter?",
          "Never Have I Ever, sports fan edition: ever skipped work for a game, or worn the same lucky shirt for a season?",
          "Hot take court: someone makes a bold football opinion, the group votes guilty or not guilty.",
          "Overtime shot clock: if it goes to overtime, everyone has to finish their drink before the first snap.",
        ],
      },
    ],
    howTo: [
      "Set up the squares board a few days before and share it with your group.",
      "Hand out prop bet sheets as people arrive and collect them before kickoff.",
      "Run commercial bingo during the ad breaks and a trivia or Fast 5 round at halftime.",
      "Check the squares winner at the end of each quarter and crown the overall winner after the final whistle.",
    ],
    tips: [
      { title: "Keep it simple for non-fans", body: "Squares, commercial bingo and prop bets need zero football knowledge, so everyone has a reason to watch." },
      { title: "Prizes over money", body: "If betting money isn't your crowd, play squares for snacks, chores or who picks the next movie night." },
      { title: "Plan for the long halftime", body: "Halftime is long. Have one game ready to go the moment the teams leave the field." },
    ],
    faq: [
      { q: "What games do you play at a Super Bowl party?", a: "Squares, prop bets, commercial bingo, score predictions, halftime trivia and quick phone games like Fast 5 and Most Likely To." },
      { q: "How does a Super Bowl squares board work?", a: "It's a 10x10 grid. People claim squares, then the numbers 0 to 9 are drawn at random along each side. At the end of each quarter, the square matching the last digit of each team's score wins." },
      { q: "Is there a free Super Bowl squares generator?", a: "Yes. Our squares board fills names, draws numbers, highlights quarter winners and prints, free and with no sign-up." },
      { q: "What are Super Bowl games for kids?", a: "Paper football, team colours scavenger hunts, guess the yards and football Would You Rather keep kids busy through the whole game." },
      { q: "What can non-football fans play at a Super Bowl party?", a: "Commercial bingo, rate the ad, halftime show bingo and squares are all luck or opinion, not football knowledge." },
    ],
    play: { href: "/super-bowl-squares", label: "Make a squares board" },
    related: ["/super-bowl-squares", "/games/trivia", "/drinking-games", "/party-games-for-large-groups", "/house-party-games-for-adults", "/wheel"],
    group: "seasonal",
  },
  {
    path: "/super-bowl-squares",
    title: "Free Super Bowl Squares Generator (Printable 10x10 Board)",
    description:
      "Free Super Bowl squares generator: fill a 10x10 board with names, draw random numbers, see quarter winners from the score and print it. No sign-up.",
    h1: "Super Bowl Squares Generator",
    eyebrow: "🏈 Free squares board",
    emojis: ["🏈", "🔢", "🏆"],
    intro:
      "Make a Super Bowl squares board in a minute: type names or paste a list, draw random numbers once the board is full, then enter the score each quarter to see who won. Your board saves in this browser, and you can print it.",
    quickAnswer:
      "Super Bowl squares is a 10x10 grid with one team across the top and the other down the side. Guests claim squares, then the numbers 0 to 9 are drawn at random for each side. At the end of each quarter, the square where the last digit of each team's score meets wins.",
    updated: "2026-12-19",
    sections: [
      {
        heading: "How Super Bowl squares works",
        items: [
          "Pick which team goes across the top and which goes down the side.",
          "Guests claim squares until all 100 are taken. One person can take several.",
          "Once the board is full, draw the numbers 0 to 9 at random for each side, so nobody can pick the good squares.",
          "At the end of each quarter, take the last digit of each team's score. Find that column and row: the square where they meet wins.",
          "The usual split is the same prize each quarter, or a bigger prize for the final score.",
        ],
      },
      {
        heading: "Ways to play squares",
        items: [
          "Classic: four winners, one per quarter.",
          "Final only: one winner, the final score.",
          "Reverse: also pay the square that matches the score flipped around.",
          "Every score: a small prize every time the score changes.",
          "Two boards: draw new numbers for the second half to give everyone a second chance.",
          "No money: play for snacks, chores or bragging rights.",
        ],
      },
      {
        heading: "Best and worst numbers",
        intro: "Numbers are random, which is the point, but some digits come up more because of how football scores work.",
        items: [
          "0, 7, 3 and 4 tend to be the strongest digits, because touchdowns with extra points and field goals add up to scores like 7, 10, 14, 17 and 24.",
          "2, 5 and 9 tend to come up least often.",
          "That's why the numbers are drawn after the board is full: nobody knows which squares are good until it's too late to choose.",
        ],
      },
    ],
    tips: [
      { title: "Draw last", body: "Always draw the numbers after every square is claimed. Drawing early lets people pick the strong squares." },
      { title: "Print a backup", body: "Print the board before kickoff so the room can see it, and keep it on your phone for quick checks." },
      { title: "Check local rules", body: "If you play for money, check what's allowed where you live. Many groups play for snacks or prizes instead." },
    ],
    faq: [
      { q: "How do Super Bowl squares work?", a: "It's a 10x10 grid with a team on each side. After everyone claims squares, the numbers 0 to 9 are drawn for each side. The square matching the last digit of each team's score at the end of a quarter wins." },
      { q: "Is this squares generator free?", a: "Yes, free with no sign-up. The board saves in your browser, so you can come back to it during the game." },
      { q: "Can I print the board?", a: "Yes. Press Print and only the board prints, without the rest of the page." },
      { q: "What are the best numbers in squares?", a: "0, 7, 3 and 4 usually win most often because of how touchdowns and field goals add up. That's why numbers are drawn after the board is full." },
      { q: "What happens if not all squares are sold?", a: "Empty squares can be split among the players, given to the host, or the prize carries to the next quarter. Agree on it before kickoff." },
    ],
    play: { href: "/super-bowl-party-games", label: "More Super Bowl party games" },
    related: ["/super-bowl-party-games", "/wheel", "/drinking-games", "/party-games-for-large-groups"],
    group: "games",
  },
];
