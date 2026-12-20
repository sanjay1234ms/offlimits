import type { KeywordPage } from "./types";

/** "imposter game" pillar (100K-1M US searches/mo, Dec 2026 Keyword
 * Planner). Online rooms at /imposter/<code>; pass-and-play at /imposter-game/one-phone. */
export const IMPOSTER_PAGES: KeywordPage[] = [
  {
    path: "/imposter-game",
    title: "Imposter Game Online: Free Multiplayer Imposter With Friends",
    description:
      "Play imposter online free: a multiplayer imposter word game where friends join a room on their own phones, get the secret word and hunt the imposter. No app.",
    h1: "Imposter Game Online",
    eyebrow: "🕵️ Find the imposter",
    emojis: ["🕵️", "🤫", "🗳️"],
    intro:
      "The imposter game is the party game where everyone gets the same secret word except one player, the imposter, who has to fake it. Play it free online below with everyone on their own phone, or pass one phone around the room. The {n} word ideas further down work for your own rounds too.",
    quickAnswer:
      "In the imposter game, every player sees the same secret word except the imposter, who sees nothing. Everyone gives one clue in turn, then the group votes on who the imposter is. Catch the imposter and the group wins; if the imposter survives or guesses the word, the imposter wins. Play it online with everyone on their own phone (3 to 20 players), or on one phone you pass around (up to 30).",
    updated: "2026-12-19",
    compare: {
      heading: "Imposter game at a glance",
      columns: ["Question", "Answer", "Notes", "More"],
      rows: [
        { name: "Players", cells: ["3 to 30", "One imposter up to about 8 players, two for 10+", "Bigger groups need two clue rounds"] },
        { name: "Time", cells: ["5 to 10 minutes a round", "Most groups play 5 to 10 rounds", "Rounds are short, so people can join late"] },
        { name: "What you need", cells: ["One phone", "Pass it around to see your role", "No app, no sign-up"] },
        { name: "Play online", href: "#play-online", cells: ["Free", "Everyone joins a room on their own phone", "Timers, votes and scores built in"] },
        { name: "One phone", href: "/imposter-game/one-phone", cells: ["Free", "Pass one phone, each player peeks at their card", "Best when you're all in one room"] },
      ],
    },
    sizeGuide: {
      heading: "How many imposters?",
      rows: [
        { size: "3-5 players", pick: "1 imposter", href: "#play-online", why: "One clue round is enough. Vote fast." },
        { size: "6-9 players", pick: "1 imposter", href: "#play-online", why: "Two clue rounds give the group enough to go on." },
        { size: "10-15 players", pick: "2 imposters", href: "#play-online", why: "Two imposters who don't know each other keep it tense." },
        { size: "16-30 players", pick: "2-3 imposters", href: "#play-online", why: "Split into two circles or keep clues to one word." },
      ],
    },
    sections: [
      {
        heading: "Easy imposter game words",
        intro: "Good for first rounds, families and mixed groups.",
        items: ["Pizza", "Beach", "Birthday", "Dog", "Ice cream", "School", "Airport", "Football", "Rain", "Coffee", "Cinema", "Hospital", "Camping", "Supermarket", "Snow"],
      },
      {
        heading: "Food and drink",
        items: ["Sushi", "Tacos", "Pancakes", "Popcorn", "Avocado", "Spaghetti", "Hot dog", "Lemonade", "Burrito", "Cheesecake", "Bubble tea", "Ramen"],
      },
      {
        heading: "Places",
        items: ["Gym", "Library", "Zoo", "Casino", "Museum", "Wedding", "Prison", "Spaceship", "Haunted house", "Theme park", "Nightclub", "Desert island"],
      },
      {
        heading: "Jobs",
        items: ["Dentist", "Pilot", "Chef", "Teacher", "Firefighter", "Magician", "Lifeguard", "Detective", "DJ", "Plumber", "Astronaut", "Influencer"],
      },
      {
        heading: "Movies and TV",
        items: ["Titanic", "Harry Potter", "Shrek", "Star Wars", "Home Alone", "The Lion King", "Friends", "Jurassic Park", "Frozen", "Spider-Man"],
      },
      {
        heading: "Hard imposter game words",
        intro: "For groups who've played before. Abstract words make clues harder to fake and harder to give.",
        items: ["Nostalgia", "Gravity", "Jealousy", "Time travel", "Echo", "Karma", "Deja vu", "Silence", "Luck", "Midnight", "Shadow", "Secret"],
      },
      {
        heading: "Christmas imposter words",
        items: ["Reindeer", "Snowman", "Mistletoe", "Stocking", "Gingerbread", "Sleigh", "Elf", "Candy cane", "Advent calendar", "Christmas jumper"],
      },
    ],
    howTo: [
      "Online: create a room above and share the code. Everyone joins on their own phone. All in one room with one phone: use pass-one-phone mode instead.",
      "Each player checks their card in private: the secret word, or that they're the imposter (with a category hint if the host turned it on).",
      "Go around the circle. Each player gives one clue that proves they know the word without giving it away.",
      "After one or two clue rounds, everyone votes on who they think the imposter is.",
      "Reveal. Catch the imposter and the group wins. If the imposter escapes, or guesses the word, the imposter wins.",
    ],
    guide: {
      heading: "Imposter Online Multiplayer: Play With Friends in Your Browser",
      intro:
        "Imposter online multiplayer is the real-time version of the classic imposter word game. Create a room, share the 6-character code, and everyone plays live from their own phone, tablet or laptop. There's nothing to download, no account and no ads inside the game: open the page, create a room and start bluffing. The whole multiplayer imposter game runs in your browser.",
      blocks: [
        { title: "What is imposter online multiplayer?", body: "It's the browser version of the social deduction word game made popular by games like Spyfall and Chameleon. Everyone in the room gets the same secret word except the imposter, who has to bluff. Players take turns giving one clue each against a timer, then everyone votes on who they think the imposter is. A caught imposter still gets one guess at the word, and a right guess steals the win." },
        { title: "Real-time multiplayer imposter rooms", body: "Play imposter online in a private room that only people with your code can join. Turns, clues, votes and the reveal update live on every phone in the room. The secret word stays on the server and is only sent to the players who are meant to see it, so nobody can find it by poking around in their browser. If a player goes quiet, their turn is skipped automatically when the timer runs out, so one person stepping away doesn't stall the whole game." },
        { title: "What's included in the free online imposter game", body: "Up to 20 players a room and 3 to start. 1 to 3 imposters, or Auto, which picks the number for your group size. An optional hint that shows the imposter the word's category. 12 word categories with 300 words, from Easy and Food to Retro, Christmas and Hard abstract words, and no repeats in the same room. Timed clues (20 to 60 seconds, or no timer), 1 to 3 clue rounds, a 60-second vote, scores that carry over between rounds, and invite links that drop friends straight into the room." },
        { title: "How to play imposter online, step by step", body: "1. Create a room above and share the code or invite link. 2. Wait for at least 3 players, pick the settings, and deal. 3. Tap to see your card in private: the word, or that you're the imposter. 4. Take turns typing one clue that proves you know the word without giving it away. 5. Vote for the imposter. 6. If they're caught, they get one guess at the word. Then the host deals the next round with a new word." },
        { title: "Perfect for remote game nights", body: "Online multiplayer imposter is built for when your friends aren't in the same room: friends in different cities, family across time zones, a quick warm-up on a work call, or a long-distance double date. Clues are typed on each phone, so it works on a video call, in a group chat, or with cameras off." },
        { title: "Imposter online multiplayer vs Among Us", body: "If you're looking for games like Among Us that work in your browser, imposter online multiplayer is the closest match. It has the same find-the-impostor loop, without the tasks, maps or sabotage: just clues, votes and accusations between real people. And there's nothing to install, which makes it easy to start a game in seconds." },
        { title: "Multiplayer online mode vs pass-the-phone mode", body: "Both play the same game. Pass-the-phone mode is best when everyone is on one couch: one device, cards checked in turn, and the clues and vote said out loud. Online rooms give everyone their own screen and handle turn order, timers, votes and scores for you. Use online rooms when even one player is somewhere else." },
        { title: "Imposter game tips: if you're the imposter", body: "Go late if you can and listen. Give a clue that fits most of what you've heard but commits to nothing, like a feeling or a place. Never stay silent: a missing clue is basically a confession. If you get voted out, you still win by guessing the word, and the category hint helps." },
        { title: "Imposter game tips: if you know the word", body: "Your clue has to be specific enough that the others trust you, but vague enough that the imposter can't work out the word from it. One-word clues about a side detail work best. Watch for clues that are suspiciously generic, or that copy someone else's clue a little too closely." },
      ],
    },
    tips: [
      { title: "Variations", body: "Two imposters, one-word clues only, or a decoy round where the imposter gets a similar word instead of nothing. Each changes the game without new rules to learn." },
      { title: "Online and on calls", body: "Create an online room and share the code in your group chat or on the call. Clues are typed on each phone, so it works even with cameras off." },
      { title: "Make it a drinking game", body: "Imposter caught: the imposter drinks. Imposter escapes: everyone else drinks. It works just as well sober." },
    ],
    faq: [
      { q: "How do you play the imposter game?", a: "Everyone gets the same secret word except the imposter. Players take turns giving one clue each, then vote on who the imposter is. The group wins by catching the imposter, and the imposter wins by surviving the vote or guessing the word." },
      { q: "Is the online imposter game free?", a: "Yes. It's free, with no sign-up and nothing to download. Create a room on this page and share the code." },
      { q: "How many players can play the multiplayer imposter game?", a: "3 to 20 players per room. For bigger groups, run two rooms side by side, or use pass-the-phone mode, which goes up to 30." },
      { q: "Do I need to download an app to play imposter online?", a: "No. It runs in the browser on phones, tablets and laptops, including iPhone Safari and Android Chrome." },
      { q: "Can I play imposter online with friends in different countries?", a: "Yes. That's what online rooms are for: share the room code or link and everyone joins live, wherever they are." },
      { q: "How does the imposter win?", a: "By not being the one voted out (a wrong vote or a tie lets the imposter escape), or by guessing the secret word after being caught." },
      { q: "What if a player leaves mid-game?", a: "When the clue timer runs out, their turn is skipped automatically, and the host can skip a turn or close the vote at any time. Reopening the invite link on the same phone puts them back in their seat." },
      { q: "How long does a game take?", a: "A round takes about 3 to 5 minutes with 30-second turns and one clue round. Most groups play 5 to 10 rounds, with scores carrying over." },
      { q: "Can the imposter get a hint?", a: "Yes, if the host turns it on: the imposter sees the word's category, like Food or Places, but not the word." },
      { q: "Can I play imposter online with strangers?", a: "Not yet: rooms are private, so only people with your code or link can join. That keeps the game to people you invite." },
      { q: "Is this just Among Us?", a: "No, but the social deduction core is the same. Among Us has tasks, maps and sabotage; the imposter word game is pure clues and votes: everyone gets the same secret word except the imposter, who has to bluff a clue. See our games like Among Us guide for more." },
      { q: "Does it work on my phone?", a: "Yes. The game is mobile-first and works in iPhone Safari, Android Chrome and any modern browser, so it's easy to play one-handed during a call or a group chat." },
      { q: "What are good imposter game words?", a: "Easy, concrete words for first rounds (pizza, beach, airport), then categories like food, places, jobs and movies, and abstract words like nostalgia or karma for experienced groups. The online rooms pick from 300 words in 12 categories." },
      { q: "Can you play the imposter game on one phone?", a: "Yes. Pass-one-phone mode deals the cards as you hand the phone round: each player peeks at the word, or sees they're the imposter, then hides it. Clues and the vote happen out loud, and the phone keeps score." },
    ],
    play: { href: "#play-online", label: "Play online with friends" },
    related: ["/games-like-among-us", "/games-like-codenames", "/werewolf-game", "/mafia-game", "/games-like-jackbox", "/party-games-for-large-groups", "/zoom-games"],
    group: "games",
  },
];
