import type { KeywordPage } from "./types";

/** "imposter game" pillar (100K-1M US searches/mo, Dec 2026 Keyword
 * Planner). The playable version is Odd One Out at /games/odd-one-out. */
export const IMPOSTER_PAGES: KeywordPage[] = [
  {
    path: "/imposter-game",
    title: "Imposter Game Online: Play Free With Friends (+{n} Words)",
    description:
      "Play the imposter game online free: everyone joins on their own phone, gets the secret word, and hunts the imposter. Or pass one phone. Rules, words and tips.",
    h1: "Imposter Game",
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
        { name: "One phone", href: "/games/odd-one-out", cells: ["Free", "Odd One Out deals the roles as you pass it", "Best when you're all in one room"] },
      ],
    },
    sizeGuide: {
      heading: "How many imposters?",
      rows: [
        { size: "3-5 players", pick: "1 imposter", href: "/games/odd-one-out", why: "One clue round is enough. Vote fast." },
        { size: "6-9 players", pick: "1 imposter", href: "/games/odd-one-out", why: "Two clue rounds give the group enough to go on." },
        { size: "10-15 players", pick: "2 imposters", href: "/games/odd-one-out", why: "Two imposters who don't know each other keep it tense." },
        { size: "16-30 players", pick: "2-3 imposters", href: "/games/odd-one-out", why: "Split into two circles or keep clues to one word." },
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
      "Online: create a room above and share the code. Everyone joins on their own phone. In one room with one phone: open Odd One Out instead.",
      "Each player checks their card in private: the secret word, or that they're the imposter (with a category hint if the host turned it on).",
      "Go around the circle. Each player gives one clue that proves they know the word without giving it away.",
      "After one or two clue rounds, everyone votes on who they think the imposter is.",
      "Reveal. Catch the imposter and the group wins. If the imposter escapes, or guesses the word, the imposter wins.",
    ],
    guide: {
      heading: "How to win the imposter game",
      blocks: [
        { title: "If you're the imposter", body: "Go late if you can and listen. Give a clue that fits most of what you've heard but commits to nothing, like a feeling or a place. Never stay silent: a missing clue is basically a confession. If you get voted out, you still win by guessing the word." },
        { title: "If you know the word", body: "Your clue has to be specific enough that the others trust you, but vague enough that the imposter can't work out the word from it. One-word clues about a side detail work best." },
        { title: "Spotting the imposter", body: "Watch for clues that are suspiciously generic, or that copy someone else's clue a little too closely. The imposter often agrees loudly with whoever accuses first." },
        { title: "Running a fair vote", body: "Give the table 60 seconds to argue, then everyone points on three. Majority wins and a tie means the imposter escapes. Pointing at once stops the loudest player from steering the vote." },
      ],
    },
    tips: [
      { title: "Variations", body: "Two imposters, one-word clues only, or a decoy round where the imposter gets a similar word instead of nothing. Each changes the game without new rules to learn." },
      { title: "Online and on calls", body: "Create an online room and share the code in your group chat or on the call. Clues are typed on each phone, so it works even with cameras off." },
      { title: "Make it a drinking game", body: "Imposter caught: the imposter drinks. Imposter escapes: everyone else drinks. It works just as well sober." },
    ],
    faq: [
      { q: "How do you play the imposter game?", a: "Everyone gets the same secret word except the imposter. Players take turns giving one clue each, then vote on who the imposter is. The group wins by catching the imposter, and the imposter wins by surviving the vote or guessing the word." },
      { q: "Can you play the imposter game online for free?", a: "Yes. Create a room on this page, share the 6-character code, and everyone plays on their own phone with timed clues and a vote. It's free with no app or sign-up. For one shared phone, use Odd One Out." },
      { q: "Can the imposter get a hint?", a: "Yes, if the host turns it on: the imposter sees the word's category, like Food or Places, but not the word." },
      { q: "How many players do you need?", a: "At least 3. It works up to about 30, with two or three imposters in big groups." },
      { q: "What are good imposter game words?", a: "Easy, concrete words for first rounds (pizza, beach, airport), then categories like food, places, jobs and movies, and abstract words like nostalgia or karma for experienced groups." },
      { q: "What happens if the imposter guesses the word?", a: "In most house rules, the imposter wins even if they've been voted out. You can turn that off if your group prefers." },
      { q: "Is the imposter game the same as Odd One Out?", a: "Yes. Odd One Out is our version of the imposter game. Games like Werewolf, Mafia and Among Us use the same hidden-role idea with different settings." },
    ],
    play: { href: "#play-online", label: "Play online with friends" },
    related: ["/games/odd-one-out", "/games-like-among-us", "/werewolf-game", "/mafia-game", "/games-like-jackbox", "/party-games-for-large-groups"],
    group: "games",
  },
];
