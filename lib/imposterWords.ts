/** Word bank for the online imposter room. The imposter's optional hint is
 * the word's category, so no per-word hints are needed. */

export interface ImposterCategory {
  id: string;
  label: string;
  emoji: string;
  words: string[];
}

export const IMPOSTER_CATEGORIES: ImposterCategory[] = [
  {
    id: "easy",
    label: "Easy",
    emoji: "🙂",
    words: ["Pizza", "Beach", "Birthday", "Dog", "Ice cream", "School", "Airport", "Rain", "Coffee", "Cinema", "Hospital", "Camping", "Supermarket", "Snow", "Bicycle", "Phone", "Garden", "Bed", "Train", "Balloon", "Sunglasses", "Umbrella", "Clock", "Mirror", "Car"],
  },
  {
    id: "food",
    label: "Food & drink",
    emoji: "🍕",
    words: ["Sushi", "Tacos", "Pancakes", "Popcorn", "Avocado", "Spaghetti", "Hot dog", "Lemonade", "Burrito", "Cheesecake", "Bubble tea", "Ramen", "Croissant", "Nachos", "Smoothie", "Donut", "Curry", "Milkshake", "Waffles", "Fried chicken", "Salad", "Dumplings", "Chocolate", "Bagel", "Hot sauce"],
  },
  {
    id: "places",
    label: "Places",
    emoji: "📍",
    words: ["Gym", "Library", "Zoo", "Casino", "Museum", "Wedding", "Prison", "Spaceship", "Haunted house", "Theme park", "Nightclub", "Desert island", "Hotel", "Farm", "Volcano", "Submarine", "Castle", "Laundromat", "Ski resort", "Bowling alley", "Dentist's office", "Cruise ship", "Jungle", "Car wash", "Stadium"],
  },
  {
    id: "jobs",
    label: "Jobs",
    emoji: "🧑‍🔧",
    words: ["Dentist", "Pilot", "Chef", "Teacher", "Firefighter", "Magician", "Lifeguard", "Detective", "DJ", "Plumber", "Astronaut", "Influencer", "Nurse", "Barber", "Judge", "Farmer", "Photographer", "Mechanic", "Librarian", "Personal trainer", "Waiter", "Clown", "Lawyer", "Zookeeper", "Spy"],
  },
  {
    id: "animals",
    label: "Animals",
    emoji: "🐼",
    words: ["Penguin", "Giraffe", "Shark", "Octopus", "Kangaroo", "Owl", "Snake", "Elephant", "Hamster", "Flamingo", "Panda", "Crocodile", "Bat", "Peacock", "Sloth", "Jellyfish", "Parrot", "Camel", "Bee", "Dolphin", "Frog", "Lion", "Raccoon", "Turtle", "Goat"],
  },
  {
    id: "movies",
    label: "Movies & TV",
    emoji: "🎬",
    words: ["Titanic", "Harry Potter", "Shrek", "Star Wars", "Home Alone", "The Lion King", "Friends", "Jurassic Park", "Frozen", "Spider-Man", "Toy Story", "The Simpsons", "Finding Nemo", "Batman", "Stranger Things", "The Office", "Minions", "Barbie", "Squid Game", "Pirates of the Caribbean", "Mean Girls", "Jaws", "Ghostbusters", "Avatar", "Grease"],
  },
  {
    id: "sports",
    label: "Sports & games",
    emoji: "⚽",
    words: ["Soccer", "Basketball", "Hockey", "Tennis", "Golf", "Boxing", "Surfing", "Chess", "Bowling", "Skiing", "Swimming", "Baseball", "Wrestling", "Darts", "Volleyball", "Skateboarding", "Poker", "Marathon", "Karate", "Table tennis", "Cycling", "Fishing", "Yoga", "Monopoly", "Hide and seek"],
  },
  {
    id: "world",
    label: "Around the world",
    emoji: "🌍",
    words: ["Paris", "Japan", "Egypt", "New York", "Brazil", "Australia", "London", "Italy", "Mexico", "Canada", "India", "Hawaii", "Iceland", "Las Vegas", "Greece", "China", "Toronto", "Dubai", "Ireland", "Antarctica", "Thailand", "Rome", "Switzerland", "Hollywood", "Amazon rainforest"],
  },
  {
    id: "internet",
    label: "Internet culture",
    emoji: "📱",
    words: ["Meme", "Selfie", "Hashtag", "Livestream", "Emoji", "Podcast", "Unboxing", "Group chat", "Wi-Fi", "Password", "Viral video", "Dark mode", "Screenshot", "Playlist", "Spam", "Captcha", "Notification", "Story", "Filter", "Influencer", "Binge-watching", "Autocorrect", "Voice note", "Dating app", "Online shopping"],
  },
  {
    id: "christmas",
    label: "Christmas",
    emoji: "🎄",
    words: ["Reindeer", "Snowman", "Mistletoe", "Stocking", "Gingerbread", "Sleigh", "Elf", "Candy cane", "Advent calendar", "Christmas jumper", "Chimney", "Wrapping paper", "Eggnog", "Carols", "North Pole", "Tinsel", "Secret Santa", "Christmas tree", "Hot chocolate", "Ornament", "Fireplace", "Turkey", "Snowball", "Nutcracker", "Christmas lights"],
  },
  {
    id: "retro",
    label: "Retro",
    emoji: "📼",
    words: ["Cassette", "VHS", "Walkman", "Disco", "Pager", "Polaroid", "Arcade", "Jukebox", "Typewriter", "Floppy disk", "Roller skates", "Rubik's cube", "Tamagotchi", "Lava lamp", "Game Boy", "Fax machine", "Mixtape", "Payphone", "Drive-in cinema", "Boombox", "Flip phone", "Yo-yo", "Mullet", "Neon", "Vinyl record"],
  },
  {
    id: "hard",
    label: "Hard (abstract)",
    emoji: "🧠",
    words: ["Nostalgia", "Gravity", "Jealousy", "Time travel", "Echo", "Karma", "Deja vu", "Silence", "Luck", "Midnight", "Shadow", "Secret", "Freedom", "Dream", "Gossip", "Patience", "Rumour", "Habit", "Revenge", "Ambition", "Boredom", "Instinct", "Destiny", "Chaos", "Memory"],
  },
];

export const IMPOSTER_CATEGORY_IDS = IMPOSTER_CATEGORIES.map((c) => c.id);

export function categoryById(id: string): ImposterCategory | undefined {
  return IMPOSTER_CATEGORIES.find((c) => c.id === id);
}

export const IMPOSTER_WORD_COUNT = IMPOSTER_CATEGORIES.reduce((n, c) => n + c.words.length, 0);

/** Loose match for the imposter's final guess: case, spacing, punctuation
 * and a leading "the" don't matter. */
export function sameWord(a: string, b: string): boolean {
  const norm = (s: string) =>
    s
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[^a-z0-9]+/g, " ")
      .replace(/^the /, "")
      .trim()
      .replace(/s$/, "");
  return norm(a) !== "" && norm(a) === norm(b);
}
