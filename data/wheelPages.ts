import { WHEEL_PRESETS } from "./wheelPresets";

/** One indexable page per ready-made wheel, at /wheel/<slug>. */
export interface WheelPage {
  slug: string;
  /** <title> without the " | OffLimits" suffix. */
  title: string;
  /** Meta description, 150-160 characters. */
  description: string;
  h1: string;
  emojis: [string, string, string];
  blurb: string;
  options: string[];
  howTo: string[];
  faq: { q: string; a: string }[];
  /** Optional extra content sections under the how-to (lists or a paragraph). */
  sections?: { heading: string; intro?: string; items?: string[] }[];
}

const opts = (key: string) => WHEEL_PRESETS[key]?.options ?? [];

export const WHEEL_PAGES: WheelPage[] = [
  {
    slug: "yes-or-no",
    title: "Yes or No Wheel: Spin the Wheel for a Random Yes or No Answer",
    description:
      "Free yes or no wheel: ask any question, spin, get a random yes or no. Fair 50/50 odds, add Maybe for a yes no maybe wheel. Works on any phone, no download.",
    h1: "Yes or No Wheel",
    emojis: ["✅", "❌", "🎡"],
    blurb: "Ask your question out loud, spin, and the wheel answers yes or no. A free yes or no picker for quick decisions, party games and settling arguments. Stuck between two choices? Let it decide.",
    options: opts("yes-or-no"),
    howTo: [
      "Think of a yes-or-no question.",
      "Tap Spin and wait for the wheel to stop.",
      "Want it less final? Add a Maybe or Ask again slice.",
    ],
    faq: [
      { q: "Is the yes or no wheel random?", a: "Yes. Every spin picks a slice at random, so Yes and No each have a 50% chance." },
      { q: "Can I add more answers?", a: "Yes. Add slices like Maybe or Ask again, or remove one, and the odds update automatically." },
      { q: "What can I use it for?", a: "Quick decisions, party dares, classroom games or settling an argument when nobody wants to choose." },
      { q: "How do I make a yes no maybe wheel?", a: "Type Maybe into the options box and press Add. The wheel splits into three equal slices, so each answer has a one in three chance." },
      { q: "Is a yes or no wheel the same as flipping a coin?", a: "It's the same 50/50 odds, but you can see it spin, share the result with the room, and add extra answers like Maybe or Ask again." },
      { q: "Can I make yes more likely than no?", a: "Yes. Add a second Yes slice. With two Yes slices and one No, Yes comes up two times out of three." },
      { q: "Do I need to download anything?", a: "No. The yes or no wheel runs in your browser on any phone, tablet or laptop, with no app and no sign-up." },
    ],
    sections: [
      {
        heading: "Fun yes or no questions to ask the wheel",
        intro: "Playing with friends? Take turns asking the wheel one of these and do whatever it says.",
        items: [
          "Should I text them first?",
          "Should we order pizza tonight?",
          "Should I wear the red outfit?",
          "Should we watch a scary movie?",
          "Do I get the last slice?",
          "Should I dye my hair?",
          "Should we go out or stay in?",
          "Do I have to do the dishes tonight?",
          "Should I buy it?",
          "Should we play one more round?",
          "Should I post that photo?",
          "Is it a good day to start a new habit?",
        ],
      },
      {
        heading: "Yes or no wheel games for groups",
        items: [
          "Dare or no dare: the wheel decides whether each player has to do their dare.",
          "Mystery yes or no: one person thinks of a secret question, spins, and the group guesses what was asked.",
          "Decision duel: two friends argue, the wheel settles it. Best of three.",
          "Classroom vote: ask the wheel a fun question and let students predict the answer before you spin.",
        ],
      },
    ],
  },
  {
    slug: "what-should-i-eat",
    title: "What Should I Eat Wheel: Random Food Picker Spinner",
    description:
      "What should I eat? Spin the food wheel: a random food picker for dinner, lunch or takeout. Pizza, sushi, tacos and more. Add your own restaurants, then spin.",
    h1: "What Should I Eat? Wheel",
    emojis: ["🍕", "🌮", "🍣"],
    blurb: "Ten popular dinners on one wheel. Spin it, and that's what you're eating. No arguing allowed.",
    options: opts("what-should-i-eat"),
    howTo: [
      "Edit the slices to match the places near you, or keep the defaults.",
      "Spin once. Whatever it lands on is dinner.",
      "Allow one re-spin per person, then the wheel's word is final.",
    ],
    faq: [
      { q: "How do I decide what to eat with a group?", a: "Let everyone add one option to the wheel, then spin once. It's fair and ends the debate fast." },
      { q: "Can I add my favourite restaurants?", a: "Yes. Type in any restaurants or dishes and remove the ones you don't want." },
      { q: "Does it work on my phone?", a: "Yes. The wheel runs in any phone or laptop browser with no app or sign-up." },
      { q: "What is a food picker wheel?", a: "A wheel of meal options you spin to decide what to eat. It's a random food generator that ends the \"I don't know, what do you want?\" loop in one spin." },
      { q: "Can I use it for lunch or takeout?", a: "Yes. Swap the slices for your usual lunch spots or delivery apps' favourites and spin whenever nobody can decide." },
    ],
  },
  {
    slug: "truth-or-dare",
    title: "Truth or Dare Wheel: Spin the Wheel for Truth or Dare",
    description:
      "Truth or dare wheel spinner: spin to get truth, dare, double dare or skip. Free for parties and sleepovers, then pull a question from our truth or dare deck.",
    h1: "Truth or Dare Wheel",
    emojis: ["🎯", "😈", "🎡"],
    blurb: "Can't choose? Spin and the wheel decides: truth, dare, double dare or a lucky skip.",
    options: opts("truth-or-dare"),
    howTo: [
      "Sit in a circle and pass the phone.",
      "Spin to see if you get a truth, a dare, a double dare or a skip.",
      "Draw your question from the truth or dare deck and answer it.",
    ],
    faq: [
      { q: "What is a double dare?", a: "You do the dare twice as big, or the person who set it has to do it with you." },
      { q: "Where do I get the questions?", a: "Open the OffLimits truth or dare game for hundreds of clean and party truths and dares." },
      { q: "Can I change the odds?", a: "Yes. Add more Truth or Dare slices to make one come up more often." },
      { q: "Is there a truth or dare spinner for adults?", a: "Yes. Spin here, then switch on the 18+ deck in our truth or dare game for spicy truths and dares. Everyone playing must be 18 or older." },
      { q: "How do you play truth or dare with a wheel?", a: "Pass the phone. Each player spins, does whatever the wheel lands on, then passes it on. Add your own slices like \"Group dare\" or \"Pick someone\"." },
    ],
  },
  {
    slug: "random-number-1-100",
    title: "Random Number Wheel 1-100: Number Spinner & Generator",
    description:
      "Random number wheel 1-100: spin to pick a random number from 1 to 100. A free number spinner and generator for raffles, giveaways, bingo and classroom games.",
    h1: "Random Number Wheel (1 to 100)",
    emojis: ["🔢", "🎲", "🎡"],
    blurb: "A wheel with every number from 1 to 100. Spin it to pick a random number.",
    options: opts("random-number-1-100"),
    howTo: [
      "Tap Spin.",
      "The wheel stops on a random number between 1 and 100.",
      "Remove a number after it's picked if you don't want repeats.",
    ],
    faq: [
      { q: "Is every number equally likely?", a: "Yes. Each of the 100 numbers has the same 1% chance on every spin." },
      { q: "Can I change the range?", a: "Yes. Delete the numbers you don't need, or try the 1 to 10 wheel." },
      { q: "Can I use it for a giveaway?", a: "Yes. Give each entry a number, spin, and the wheel picks the winner. For names, use the raffle picker." },
      { q: "Is this a random number generator?", a: "Yes. It works like a random number generator from 1 to 100, but you can watch the wheel spin, which makes it more fun for groups and giveaways." },
      { q: "Can I spin for numbers without repeats?", a: "Yes. Remove each number after it's drawn and it can't come up again, like a bingo caller." },
    ],
  },
  {
    slug: "random-number-1-10",
    title: "Spinner 1-10: Random Number Wheel 1 to 10",
    description:
      "Spinner 1-10: spin the wheel for a random number from 1 to 10. A free number spinner for games, turn order, classroom picks and guess-my-number. No download.",
    h1: "Random Number Wheel (1 to 10)",
    emojis: ["🔟", "🎲", "🎡"],
    blurb: "Ten big slices, one spin. The fastest way to pick a number between 1 and 10.",
    options: Array.from({ length: 10 }, (_, i) => String(i + 1)),
    howTo: [
      "Tap Spin.",
      "Read out the number the wheel lands on.",
      "Play guess-my-number: everyone guesses before the spin, closest wins.",
    ],
    faq: [
      { q: "Is it truly random?", a: "Each spin picks one of the ten numbers at random with equal odds." },
      { q: "What games use a 1 to 10 wheel?", a: "Guess-my-number, turn order, rating challenges and picking how many cards to draw." },
      { q: "Is this a spinner 1-10?", a: "Yes. It's a 10-slice number spinner. Every number from 1 to 10 has the same 10% chance on each spin." },
      { q: "Can I make a spinner 1-6 or 1-20?", a: "Yes. Delete numbers for a 1 to 6 dice-style spinner, or open the custom wheel and type any numbers you like. For bigger ranges, use the 1 to 100 wheel." },
    ],
  },
  {
    slug: "heads-or-tails",
    title: "Flip a Coin: Heads or Tails Spinner (Free Coin Flip)",
    description:
      "Flip a coin online: a free heads or tails spinner with fair 50/50 odds. One tap, no coin needed. Settle bets, pick who goes first or make a quick decision.",
    h1: "Heads or Tails: Flip a Coin",
    emojis: ["🪙", "👑", "🎡"],
    blurb: "No coin in your pocket? Spin for heads or tails instead. Same odds, more drama.",
    options: opts("heads-or-tails"),
    howTo: [
      "Call heads or tails out loud before you spin.",
      "Tap Spin.",
      "Best of three if anyone complains.",
    ],
    faq: [
      { q: "Is this a fair coin flip?", a: "Yes. Heads and tails each have exactly a 50% chance on every spin." },
      { q: "Can I use it to decide who goes first?", a: "Yes. Each player calls a side and the winner goes first. For more players, try the Who Goes First wheel." },
      { q: "Is an online coin flip fair?", a: "Yes. Each spin is random with exactly 50% heads and 50% tails, so it's as fair as a real coin, without the dropped coin under the sofa." },
      { q: "Can I do best of three?", a: "Yes. Spin three times and keep score. Whoever wins two goes first." },
    ],
  },
  {
    slug: "what-should-i-watch",
    title: "What Should I Watch Wheel: Random Movie Genre Picker",
    description:
      "What should I watch? Spin the movie wheel for a random genre: comedy, horror, thriller, rom-com and more. A free movie picker that ends the endless scrolling.",
    h1: "What Should I Watch? Wheel",
    emojis: ["🍿", "🎬", "📺"],
    blurb: "Stop scrolling. Spin for a genre, then pick the first good movie you see in it.",
    options: opts("what-should-i-watch"),
    howTo: [
      "Spin to pick a genre.",
      "Open your streaming app and pick the first movie in that genre that someone says yes to.",
      "Add your own options, like specific shows, to narrow it down.",
    ],
    faq: [
      { q: "Can I put actual movie titles on the wheel?", a: "Yes. Replace the genres with your shortlist of movies and spin to pick one." },
      { q: "How do we decide as a couple or group?", a: "Each person adds two options, then spin once. Nobody gets a veto." },
      { q: "Is there a random movie picker wheel?", a: "Yes. Spin for a genre, or replace the slices with actual movie titles from your watchlist and spin for tonight's pick." },
      { q: "Can we use it for a group movie night?", a: "Yes. Let everyone add one movie, then spin once. Whatever lands is what you watch. No vetoes." },
    ],
  },
  {
    slug: "who-goes-first",
    title: "Who Goes First Wheel: Random Player Picker Spinner",
    description:
      "Who goes first? Spin the wheel to pick a random starting player for any board game or card game. Add names and spin. A free, fair random player picker.",
    h1: "Who Goes First? Wheel",
    emojis: ["🥇", "👉", "🎡"],
    blurb: "Add everyone's name, spin, and the wheel picks who starts. No more arguing over youngest-goes-first.",
    options: opts("who-goes-first"),
    howTo: [
      "Replace the slices with every player's name.",
      "Spin once. That player goes first.",
      "Play continues to their left, or spin again for each turn.",
    ],
    faq: [
      { q: "Can I add player names?", a: "Yes. Type each name as a slice. Remove anyone who isn't playing." },
      { q: "Can I pick a full turn order?", a: "Yes. Spin, remove the winner, and spin again until everyone has a place." },
      { q: "Is this a random name picker?", a: "Yes. Type in everyone's name and spin. It picks one name at random, so it works as a name picker wheel for games, classrooms and teams." },
      { q: "How do board games decide who goes first?", a: "Many rulebooks say youngest player or last person to do something. A wheel is fairer and settles it in one spin." },
    ],
  },
  {
    slug: "random-letter",
    title: "Random Letter Generator Wheel A-Z (Letter Spinner)",
    description:
      "Random letter generator wheel: spin for a letter from A to Z. A free letter spinner for Scattergories, Stop game, word games, spelling and name-a-thing rounds.",
    h1: "Random Letter Wheel",
    emojis: ["🔤", "✏️", "🎡"],
    blurb: "All 26 letters on one wheel. Spin it to pick a random letter for word games and challenges.",
    options: opts("random-letter"),
    howTo: [
      "Tap Spin to get a random letter.",
      "Everyone names something in a category that starts with it.",
      "Remove hard letters like Q, X and Z for younger players.",
    ],
    faq: [
      { q: "What games use a random letter?", a: "Scattergories-style category games, Fast 5, alphabet games and classroom spelling races." },
      { q: "Can I remove letters?", a: "Yes. Delete any slices you don't want, like Q, X or Z." },
      { q: "What games use a random letter?", a: "Scattergories, Stop (Basta), Categories, name-five-things and alphabet games all start with a random letter." },
      { q: "Can I remove hard letters like Q, X and Z?", a: "Yes. Delete any letters before you spin and the wheel only picks from what's left." },
    ],
  },
  {
    slug: "would-you-rather",
    title: "Would You Rather Wheel: Random Would You Rather Spinner",
    description:
      "Would you rather wheel: spin for a random would you rather question to argue about. A free would you rather spinner for parties, classrooms and road trips.",
    h1: "Would You Rather Wheel",
    emojis: ["🤔", "⚖️", "🎡"],
    blurb: "Spin for a random Would You Rather question, then everyone picks a side and defends it.",
    options: opts("would-you-rather"),
    howTo: [
      "Spin to land on a question.",
      "Everyone points left or right for their choice.",
      "The smaller side has ten seconds to defend their pick.",
    ],
    faq: [
      { q: "Where can I find more questions?", a: "The OffLimits Would You Rather game has hundreds more, with filters for friends, work, couples and kids." },
      { q: "Can I write my own questions?", a: "Yes. Replace any slice with your own Would You Rather question." },
      { q: "Is this a would you rather generator?", a: "Yes. Each spin gives you a random would you rather question. For hundreds more, open the full Would You Rather game." },
      { q: "Can I add my own questions?", a: "Yes. Type your own dilemmas into the wheel, then spin to pick one." },
    ],
  },
  {
    slug: "date-night-ideas",
    title: "Date Night Ideas Wheel: Random Date Idea Generator",
    description:
      "Date night ideas wheel: spin for a random date idea: cook together, movie night, picnic, stargazing and more. A free date idea generator for couples at home.",
    h1: "Date Night Ideas Wheel",
    emojis: ["💕", "🍝", "🎡"],
    blurb: "Out of date ideas? Spin and the wheel plans your night. Re-spins cost a kiss.",
    options: opts("date-night-ideas"),
    howTo: [
      "Each of you adds one or two ideas to the wheel.",
      "Spin once and commit to whatever it lands on.",
      "Save the wheel's picks for next week too.",
    ],
    faq: [
      { q: "Are these date ideas cheap?", a: "Most of them are free or low cost, like a picnic, cooking together or a movie night at home." },
      { q: "What should we play on date night?", a: "Try the couples quiz or How Well Do You Know Me on OffLimits after dinner." },
      { q: "What are good at-home date night ideas?", a: "Cook a new recipe together, a movie marathon, a board game night, a living-room picnic or a couples quiz. Several are already on the wheel." },
      { q: "Can we add our own date ideas?", a: "Yes. Add places near you or ideas you've been meaning to try, then spin to decide." },
    ],
  },
  {
    slug: "chore-wheel",
    title: "Chore Wheel: Free Chore Spinner to Assign Chores Randomly",
    description:
      "Free chore wheel spinner: add your household chores and spin to assign them at random. Fair for kids, roommates and families. Free, no sign-up needed.",
    h1: "Chore Wheel",
    emojis: ["🧹", "🧺", "🎡"],
    blurb: "Nobody wants the dishes. Spin the chore wheel and let fate decide who does what.",
    options: opts("chore-wheel"),
    howTo: [
      "Edit the slices to match your household chores.",
      "Each person spins once for their chore.",
      "Remove a chore once it's assigned so nobody gets two.",
    ],
    faq: [
      { q: "Is a chore wheel fair?", a: "Yes. Everyone has the same chance of every chore, so nobody can claim favouritism." },
      { q: "Does it work for roommates?", a: "Yes. Spin once a week and screenshot the results for the fridge." },
      { q: "How do you make a chore wheel?", a: "Type each chore into the wheel, then spin once per person. Whatever it lands on is theirs this week. Spin again next week to rotate." },
      { q: "Is a chore wheel good for kids?", a: "Yes. Kids argue less when a wheel decides, and the spin makes chores feel like a game." },
    ],
  },
  {
    slug: "workout-wheel",
    title: "Workout Wheel: Random Exercise Generator Spinner",
    description:
      "Workout wheel: spin for a random exercise like push-ups, squats, burpees or planks. A free random workout generator and exercise spinner for home or PE class.",
    h1: "Workout Wheel",
    emojis: ["💪", "🏋️", "🎡"],
    blurb: "Spin for a random exercise and do it now. Spin ten times for a full workout.",
    options: opts("workout-wheel"),
    howTo: [
      "Spin to get an exercise.",
      "Do exactly what it says, then shake it out.",
      "Rest 15 seconds and spin again. Ten spins is a full session.",
    ],
    faq: [
      { q: "Can I add my own exercises?", a: "Yes. Replace any slice with exercises that suit your level." },
      { q: "Can I use it as a party forfeit?", a: "Yes. Losers of a round spin the workout wheel and do whatever it lands on." },
      { q: "How do I use a workout wheel?", a: "Spin, do the exercise for 30 to 45 seconds, rest, and spin again. Ten spins makes a quick full-body workout." },
      { q: "Can I use it for PE class or forfeits?", a: "Yes. It's a fun warm-up for PE and a good forfeit wheel for party games." },
    ],
  },
  {
    slug: "what-to-do-when-bored",
    title: "What to Do When Bored Wheel: Random Things to Do Generator",
    description:
      "Bored? Spin the what to do when bored wheel for a random thing to do: call a friend, learn a card trick, take a walk, try a puzzle. A free boredom buster.",
    h1: "What to Do When You're Bored",
    emojis: ["🥱", "💡", "🎡"],
    blurb: "Spin and do whatever it says. No overthinking, no excuses.",
    options: opts("what-to-do-when-bored"),
    howTo: [
      "Spin the wheel.",
      "Do the activity for at least 15 minutes.",
      "Still bored? Try today's daily puzzles.",
    ],
    faq: [
      { q: "What can I do when I'm bored at home?", a: "Spin the wheel for an idea, or play today's Word Heist, Off the Map and Close Call puzzles on OffLimits." },
      { q: "Can I add my own ideas?", a: "Yes. Replace any slice with things you like to do." },
      { q: "Is this a random things to do generator?", a: "Yes. Each spin gives you one random activity. Add your own ideas so it fits your day." },
      { q: "What can I do when I'm bored at home?", a: "Learn a card trick, cook something new, do a puzzle, call an old friend, or play a daily puzzle game. Spin and let the wheel choose." },
    ],
  },
  {
    slug: "christmas-movie-wheel",
    title: "Christmas Movie Wheel: Spin to Pick a Christmas Movie",
    description:
      "Christmas movie wheel: spin to pick tonight's Christmas movie: Elf, Home Alone, The Grinch, Love Actually and more. A free holiday movie picker for the family.",
    h1: "Christmas Movie Wheel",
    emojis: ["🎄", "🍿", "🎬"],
    blurb: "Twelve Christmas classics on one wheel. Spin it and press play.",
    options: [
      "Elf",
      "Home Alone",
      "The Grinch",
      "Love Actually",
      "The Polar Express",
      "It's a Wonderful Life",
      "The Santa Clause",
      "Christmas Vacation",
      "The Holiday",
      "Klaus",
      "The Muppet Christmas Carol",
      "Die Hard",
    ],
    howTo: [
      "Swap in any Christmas movies you'd rather watch.",
      "Spin once and press play.",
      "After the movie, play Christmas movie trivia to see who was paying attention.",
    ],
    faq: [
      { q: "What is the best Christmas movie for families?", a: "Elf, Home Alone and The Polar Express are safe picks for most ages." },
      { q: "Can I add my own movies?", a: "Yes. Replace or add any titles before you spin." },
      { q: "What Christmas movie should I watch tonight?", a: "Spin the wheel. Every slice is a classic, from Elf and Home Alone to The Muppet Christmas Carol. Swap in your own favourites first." },
      { q: "Is there a Christmas movie randomizer for the whole family?", a: "Yes. Remove anything too scary or grown-up for your group, then spin. Elf, The Polar Express and Klaus are safe family picks." },
    ],
  },
  {
    slug: "what-to-draw",
    title: "What to Draw Wheel: Random Drawing Idea Generator",
    description:
      "What to draw wheel: spin for a random drawing idea like a dragon, a dream house or a robot chef. A free drawing prompt generator for kids and Pictionary.",
    h1: "What to Draw Wheel",
    emojis: ["✏️", "🎨", "🎡"],
    blurb: "Blank page? Spin for a random drawing prompt and start sketching.",
    options: [
      "A dragon",
      "Your dream house",
      "A cat in a hat",
      "A robot chef",
      "An underwater city",
      "Your favourite food with a face",
      "A monster under the bed",
      "A spaceship",
      "A tiny castle",
      "A snowman on holiday",
      "An animal mash-up",
      "Your self-portrait as a superhero",
    ],
    howTo: [
      "Spin for a prompt.",
      "Set a timer: 1 minute for a quick sketch, 10 for a proper drawing.",
      "Play it as Pictionary: one person draws, everyone else guesses the prompt.",
    ],
    faq: [
      { q: "Is this good for kids?", a: "Yes. Every prompt is kid-friendly and works for classrooms and rainy days." },
      { q: "Can I use it for Pictionary?", a: "Yes. For more words, see our Pictionary words list." },
      { q: "Is this a random drawing generator?", a: "Yes. Each spin gives a random drawing prompt. Add your own ideas to make a custom drawing prompt wheel." },
      { q: "What should I draw when I'm bored?", a: "Spin the wheel and draw whatever it lands on in five minutes. Then spin again and combine two prompts for something weirder." },
    ],
  },
];

export function wheelPageBySlug(slug: string): WheelPage | undefined {
  return WHEEL_PAGES.find((p) => p.slug === slug);
}
