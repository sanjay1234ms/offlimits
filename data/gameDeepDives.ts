/** Long-form guides for the five pass-the-phone game pages (/games/<slug>).
 * Written for OffLimits; each adds roughly 800-900 words of examples,
 * variations and hosting advice on top of the standard game guide. */

export interface DeepDive {
  sections: {
    heading: string;
    intro?: string;
    blocks?: { title: string; body: string }[];
    examples?: { title: string; items: string[] }[];
  }[];
  links: { label: string; href: string }[];
}

export const GAME_DEEP_DIVES: Record<string, DeepDive> = {
  "truth-or-dare": {
    sections: [
      {
        heading: "Truth or dare questions for every group",
        intro:
          "The generator above deals cards from packs, but it helps to know what a good card looks like for your room. Here are a few from each pack so you can pick the right one before you start.",
        examples: [
          {
            title: "Friends",
            items: [
              "Truth: What is the most childish thing you still do when nobody is watching?",
              "Truth: Which person in this room would you call first if you got arrested?",
              "Dare: Let the group pick a new ringtone for your phone for the rest of the night.",
              "Dare: Do your best impression of someone here until they guess it is them.",
            ],
          },
          {
            title: "Family and kids",
            items: [
              "Truth: What is the worst present you ever pretended to like?",
              "Truth: If you could swap lives with anyone in the family for a day, who would it be?",
              "Dare: Speak in a pirate voice until your next turn.",
              "Dare: Balance a spoon on your nose for ten seconds.",
            ],
          },
          {
            title: "Couples",
            items: [
              "Truth: What did you think of me the very first time we met?",
              "Truth: Which of my habits secretly annoys you the most?",
              "Dare: Recreate our first photo together, poses and all.",
              "Dare: Write a two-line love poem about me and read it out loud.",
            ],
          },
          {
            title: "Work and new groups",
            items: [
              "Truth: What job did you want when you were ten?",
              "Truth: What is the most useless skill you are proud of?",
              "Dare: Give a 20-second motivational speech about the office coffee.",
              "Dare: Show everyone the last photo you took that is not a screenshot.",
            ],
          },
        ],
      },
      {
        heading: "Truth or dare variations to try",
        intro: "Once the classic version gets familiar, change one rule and the whole game feels new.",
        blocks: [
          { title: "Spin the bottle truth or dare", body: "Instead of choosing who to ask, spin a bottle or our truth or dare wheel. Whoever it lands on answers, which stops the same two people asking each other all night." },
          { title: "Double dare", body: "If someone refuses a dare, the person who set it has to do it instead. People set much fairer dares when they might end up doing them." },
          { title: "Truth or dare jenga", body: "Write truths and dares on the blocks of a stacking tower. Whatever block you pull is what you do. Knock the tower over and you take a forfeit." },
          { title: "Team truth or dare", body: "Split into two teams. Each team picks a player from the other side and a card. Teams earn a point for every completed dare and lose one for every skip." },
          { title: "Truth or dare over text", body: "Take turns sending \"truth or dare?\" in a chat. Truths get typed answers, dares get a photo, voice note or screenshot as proof. Our over-text list has cards that only need a phone." },
        ],
      },
      {
        heading: "House rules that keep truth or dare fun",
        blocks: [
          { title: "Agree the line before you start", body: "Say out loud what is off limits, like exes, family secrets or anything that leaves the house. Thirty seconds of setup saves the night." },
          { title: "Two passes each", body: "Give every player two skips. Nobody feels trapped, and skips become part of the strategy." },
          { title: "No dares that cost money or break things", body: "Dares should be silly, not expensive or dangerous. If a dare needs a warning, it is not a party dare." },
          { title: "Truths get a time limit", body: "Thirty seconds to answer keeps the energy up. Long confessions are better saved for later in the night." },
          { title: "What happens in the game stays in the game", body: "Answers do not get repeated at work, at school or in the group chat tomorrow. Say it before the first card." },
        ],
      },
      {
        heading: "Truth or dare for adults",
        intro:
          "The free packs above stay clean enough for mixed groups. Adults who all want something bolder can switch on the 18+ packs, which go from flirty to properly spicy. Agree the level first, keep it to people who opted in, and use the dirty truth or dare list if you want to read questions before you play. The first 10 cards in every 18+ deck are free.",
      },
      {
        heading: "Playing truth or dare on a video call",
        intro:
          "Truth or dare works well on Zoom, Google Meet or Teams. Share your screen with this page so everyone sees the same card, call out names in order, and pick dares that work on camera: show something in your room, do an accent, wear something silly. For bigger calls, split into breakout rooms of four to six so everyone gets a turn.",
      },
    ],
    links: [
      { label: "Truth or dare questions list", href: "/questions/truth-or-dare-questions" },
      { label: "Dirty truth or dare (18+)", href: "/questions/dirty-truth-or-dare-questions" },
      { label: "Truth or dare for couples", href: "/questions/truth-or-dare-questions-for-couples" },
      { label: "Truth or dare for teens", href: "/questions/truth-or-dare-questions-for-teens" },
      { label: "Truth or dare in Hindi", href: "/questions/truth-or-dare-questions-in-hindi" },
      { label: "Zoom games", href: "/zoom-games" },
    ],
  },

  "would-you-rather": {
    sections: [
      {
        heading: "Would you rather questions by group",
        intro: "The best would you rather questions make both options sound equally good or equally awful. Here are a few for each kind of group.",
        examples: [
          {
            title: "Funny",
            items: [
              "Would you rather sneeze every time you laugh or laugh every time you sneeze?",
              "Would you rather have to sing everything you say or dance every time you walk?",
              "Would you rather have a rewind button or a pause button for your life?",
            ],
          },
          {
            title: "Hard",
            items: [
              "Would you rather know how you die or when you die?",
              "Would you rather lose all your old memories or never make new ones?",
              "Would you rather be famous and lonely or unknown with great friends?",
            ],
          },
          {
            title: "For kids",
            items: [
              "Would you rather have a pet dragon or a pet unicorn?",
              "Would you rather live in a treehouse or an underwater dome?",
              "Would you rather eat only pizza or only ice cream for a week?",
            ],
          },
          {
            title: "For couples",
            items: [
              "Would you rather go on a surprise trip or plan every detail together?",
              "Would you rather relive our first date or skip ahead to our tenth anniversary?",
              "Would you rather cook together every night or eat out every night?",
            ],
          },
          {
            title: "For work",
            items: [
              "Would you rather have a four-day week or work from anywhere forever?",
              "Would you rather present to the CEO or sit through a three-hour meeting?",
              "Would you rather have the office with the best view or the best snacks?",
            ],
          },
        ],
      },
      {
        heading: "Ways to play would you rather",
        blocks: [
          { title: "Classic debate", body: "Read the question, everyone picks a side at the same time, then the smallest side has to defend their choice in one sentence. The best argument can switch votes." },
          { title: "Stand up, sit down", body: "Great for big groups and classrooms. Stand for option one, stay seated for option two. No talking needed, and you see the split instantly." },
          { title: "Points for the minority", body: "Anyone who ends up in the smaller group scores a point. It rewards odd picks and stops people just copying the loudest friend." },
          { title: "Guess my answer", body: "One player answers in secret. Everyone else guesses what they picked. Correct guesses score. It is a quick way to find out who knows who best." },
          { title: "Party room mode", body: "Open a party room and put the code on a TV. Everyone votes on their own phone and the results appear together, so nobody can change their answer after seeing the room." },
        ],
      },
      {
        heading: "How to write your own would you rather questions",
        intro: "Making up your own is half the fun. A few rules make them land.",
        blocks: [
          { title: "Balance the two sides", body: "If everyone picks the same option, the question is too easy. Make the good option cost something or the bad option come with a perk." },
          { title: "Be specific", body: "\"Would you rather be rich or famous?\" is flat. \"Would you rather have a million dollars or a million followers who love everything you post?\" starts an argument." },
          { title: "Know the room", body: "Inside jokes, local places and shared memories make the best questions. Generic ones are a good warm-up, personal ones win the night." },
        ],
      },
      {
        heading: "Would you rather at parties, in class and online",
        intro:
          "It is one of the easiest games to run anywhere. At a party it fills the gap before people know each other. In a classroom it works as a warm-up or a writing prompt: pick a side and give two reasons. On a video call, share this page, read the card, and ask everyone to hold up one or two fingers. For a holiday twist, try the Christmas edition, and for adults only there is a dirty list.",
      },
    ],
    links: [
      { label: "Funny would you rather", href: "/questions/funny-would-you-rather-questions" },
      { label: "Hard would you rather", href: "/questions/hard-would-you-rather-questions" },
      { label: "Would you rather for kids", href: "/questions/would-you-rather-questions-for-kids" },
      { label: "Would you rather for couples", href: "/questions/would-you-rather-questions-for-couples" },
      { label: "Would you rather wheel", href: "/wheel/would-you-rather" },
      { label: "Party room", href: "/party" },
    ],
  },

  "never-have-i-ever": {
    sections: [
      {
        heading: "Never have I ever questions for every group",
        intro: "A good statement is something at least one person in the room has probably done, and nobody expected. A few from each kind of group:",
        examples: [
          {
            title: "Funny",
            items: [
              "Never have I ever waved back at someone who was waving at somebody else.",
              "Never have I ever pretended to be on the phone to avoid talking to someone.",
              "Never have I ever laughed so hard something came out of my nose.",
            ],
          },
          {
            title: "Friends",
            items: [
              "Never have I ever read someone's messages over their shoulder.",
              "Never have I ever cancelled plans and then posted that I was out.",
              "Never have I ever had a crush on a friend's sibling.",
            ],
          },
          {
            title: "Teens and family",
            items: [
              "Never have I ever fallen asleep in class.",
              "Never have I ever blamed a sibling for something I did.",
              "Never have I ever eaten dessert before dinner without asking.",
            ],
          },
          {
            title: "Couples",
            items: [
              "Never have I ever stalked an ex's profile after we started dating.",
              "Never have I ever planned what I would say on our first date.",
              "Never have I ever pretended to like a show because you liked it.",
            ],
          },
          {
            title: "Work and new groups",
            items: [
              "Never have I ever joined a video call while still in bed.",
              "Never have I ever pretended to understand a meeting I was completely lost in.",
              "Never have I ever eaten someone else's lunch from the office fridge.",
            ],
          },
          {
            title: "Travel",
            items: [
              "Never have I ever missed a flight or train.",
              "Never have I ever got lost in a city where I did not speak the language.",
              "Never have I ever slept at an airport.",
            ],
          },
        ],
      },
      {
        heading: "How scoring works",
        intro:
          "Everyone starts with ten fingers up. When a statement is read, anyone who has done it puts a finger down. The last person with fingers still up wins. Some groups play to five fingers for a quicker round, and some give the reader a point every time at least three people go down, which rewards clever statements.",
      },
      {
        heading: "Never have I ever variations",
        blocks: [
          { title: "Tell the story", body: "Anyone who puts a finger down has to give the ten-second version of the story. This is where the best moments come from." },
          { title: "Points instead of fingers", body: "Use coins, sweets or a tally on a phone. You get one for every statement you have done. Highest score is the most adventurous person in the room." },
          { title: "Write-your-own round", body: "Everyone writes one statement they know catches at least one other person. Read them anonymously and guess who wrote each." },
          { title: "Drinking version (adults only)", body: "Take a sip instead of putting a finger down. Water and soft drinks count, nobody has to drink, and keep it to people over the legal age." },
          { title: "Over video call", body: "Use the hand-raise button or hold fingers up to the camera. Share this page so everyone sees the statement at the same time." },
        ],
      },
      {
        heading: "Never have I ever at parties, sleepovers and big groups",
        intro:
          "With a big group, sit in a circle and pass the phone after each statement so everyone reads at least once. At sleepovers, play in rounds: a funny round, a school round and a secrets round, and let the winner of each pick the next category. At work parties, stick to the work and travel statements and skip the dating ones. For holidays, the Christmas list swaps in seasonal statements like regifting a present or opening one early. If the energy drops, switch to most likely to, which uses the same kind of statements but makes everyone vote.",
      },
      {
        heading: "Tips for hosting never have I ever",
        blocks: [
          { title: "Start mild", body: "Open with funny statements so everyone loses a few fingers early. Once people relax, move to the juicier ones." },
          { title: "Do not target one person", body: "\"Never have I ever dated Sam's ex\" is aimed at someone. Keep statements general so nobody feels singled out." },
          { title: "No proof, no pressure", body: "Honesty is the point, but nobody has to explain if they do not want to. Let a finger go down without a story." },
          { title: "Pick the deck for the room", body: "Use the group and vibe filters above. Family night and a late-night friends hangout need very different statements." },
        ],
      },
    ],
    links: [
      { label: "Never have I ever questions list", href: "/questions/never-have-i-ever-questions" },
      { label: "Juicy never have I ever", href: "/questions/juicy-never-have-i-ever-questions" },
      { label: "Never have I ever for couples", href: "/questions/never-have-i-ever-questions-for-couples" },
      { label: "Never have I ever for teens", href: "/questions/never-have-i-ever-for-teens" },
      { label: "Christmas never have I ever", href: "/questions/christmas-never-have-i-ever" },
    ],
  },

  "most-likely-to": {
    sections: [
      {
        heading: "Who's most likely to questions by group",
        intro: "The best prompts are specific enough that everyone instantly pictures one person. Some to get you started:",
        examples: [
          {
            title: "Funny",
            items: [
              "Who's most likely to get lost in a shopping centre?",
              "Who's most likely to laugh at the wrong moment in a serious meeting?",
              "Who's most likely to adopt five cats in one weekend?",
            ],
          },
          {
            title: "Friends",
            items: [
              "Who's most likely to forget everyone's birthday but remember every meme?",
              "Who's most likely to start a group chat argument at 2 a.m.?",
              "Who's most likely to become famous by accident?",
            ],
          },
          {
            title: "Family",
            items: [
              "Who's most likely to fall asleep before the movie ends?",
              "Who's most likely to burn the toast on Christmas morning?",
              "Who's most likely to win every board game, then gloat about it?",
            ],
          },
          {
            title: "Work",
            items: [
              "Who's most likely to reply all by mistake?",
              "Who's most likely to bring homemade snacks for no reason?",
              "Who's most likely to become the boss one day?",
            ],
          },
        ],
      },
      {
        heading: "Ways to play most likely to",
        blocks: [
          { title: "Count and point", body: "Read the question, count to three, and everyone points at once. Whoever gets the most fingers takes the round. Simple, fast and loud." },
          { title: "Secret vote", body: "Worried about hurt feelings? Open a party room so everyone votes on their own phone and only the totals show. Nobody knows who pointed at who." },
          { title: "Defend yourself", body: "Whoever gets the most votes has ten seconds to argue why it is not them. If the room is convinced, the votes move to second place." },
          { title: "Superlatives night", body: "Turn the answers into awards. Write the winner of each round on a card, and hand out the \"most likely to\" certificates at the end of the night." },
          { title: "Drinking version (adults only)", body: "Every finger pointed at you is a sip. Water counts, nobody has to drink, and keep it to people over the legal age." },
        ],
      },
      {
        heading: "Keeping most likely to kind",
        intro:
          "The game is about laughs, not a roast. Skip any question that could single someone out for their looks, money, relationships or anything they are sensitive about. If one person keeps winning, switch to questions about the group's strengths, like who is most likely to save the day or most likely to make everyone laugh at a funeral. The juicy questions above are cheeky but clean, and the dirty list is only for adult groups who all opt in.",
      },
      {
        heading: "Most likely to for big groups and online",
        intro:
          "With more than ten people, pointing gets chaotic. Split into teams and have each team agree on one name, or use a party room so every phone votes and the tally appears on a shared screen. On a video call, type names in the chat on the count of three, then reveal them together.",
      },
    ],
    links: [
      { label: "Who's most likely to questions list", href: "/questions/most-likely-to-questions" },
      { label: "Funny most likely to", href: "/questions/funny-most-likely-to-questions" },
      { label: "Most likely to for friends", href: "/questions/most-likely-to-questions-for-friends" },
      { label: "Most likely to for work", href: "/questions/most-likely-to-questions-for-work" },
      { label: "Christmas most likely to", href: "/questions/christmas-most-likely-to-questions" },
      { label: "Party room", href: "/party" },
    ],
  },

  "this-or-that": {
    sections: [
      {
        heading: "This or that questions by group",
        intro: "This or that is all about speed. Read both options and answer on instinct. A few from each group:",
        examples: [
          {
            title: "Icebreakers",
            items: [
              "Coffee or tea?",
              "Early bird or night owl?",
              "Beach holiday or city break?",
              "Text or call?",
            ],
          },
          {
            title: "Kids and classrooms",
            items: [
              "Dogs or cats?",
              "Superpowers or a time machine?",
              "Drawing or building?",
              "Summer or winter?",
            ],
          },
          {
            title: "Couples",
            items: [
              "Big wedding or small wedding?",
              "Movie night in or dinner out?",
              "Plan the trip or be surprised?",
              "Morning cuddles or late-night talks?",
            ],
          },
          {
            title: "Food",
            items: [
              "Pizza or burgers?",
              "Sweet or savoury breakfast?",
              "Fries or onion rings?",
              "Cook at home or order in?",
            ],
          },
          {
            title: "Teens",
            items: [
              "TikTok or YouTube?",
              "Concert or festival?",
              "Sneakers or boots?",
              "Group chat or one-on-one?",
            ],
          },
          {
            title: "Travel",
            items: [
              "Mountains or ocean?",
              "Road trip or flight?",
              "Hotel or camping?",
              "Window seat or aisle?",
            ],
          },
        ],
      },
      {
        heading: "Ways to play this or that",
        blocks: [
          { title: "Rapid fire", body: "One person reads ten questions as fast as possible and the other answers without pausing. Any hesitation over two seconds is a point lost." },
          { title: "Left or right", body: "In a room or classroom, point to one side for this and the other for that. Everyone moves, so it doubles as an energy break." },
          { title: "Match your partner", body: "Two players answer at the same time. Count how many matches you get out of twenty. It is a quick compatibility test for friends or couples." },
          { title: "Social media challenge", body: "Answer a set of ten on camera and share it. Friends reply with their own picks. Our cards are short enough to read in one breath." },
        ],
      },
      {
        heading: "Why this or that works so well",
        intro:
          "There is no wrong answer and no thinking time, so shy players join in straight away. It is perfect for the first ten minutes of a party, the start of a lesson, a team meeting or a long drive. Because each question takes two seconds, you can get through fifty in a few minutes and learn surprising things about people you thought you knew.",
      },
      {
        heading: "This or that for work and team meetings",
        intro:
          "This or that is one of the safest icebreakers for work because every answer is harmless. Start a meeting with five quick questions, ask people to answer in the chat at the same time, and read out the split. It takes two minutes and gets everyone talking before the agenda. For new teams, use it to find shared interests: anyone who picks the same three answers in a row sits together at lunch. For bigger events, open a party room and let everyone vote on their phone so the results show on the main screen.",
      },
      {
        heading: "This or that vs would you rather",
        intro:
          "They look similar but play differently. This or that is fast and light: two simple options, no explanation needed, perfect for warming up a room. Would you rather is slower and deeper: both options come with a cost, so people argue about them. Many hosts start with ten rounds of this or that, then switch to would you rather once the room is talking. Both games are free on this site and work on one phone or in a party room.",
      },
      {
        heading: "Taking this or that further",
        intro:
          "Once everyone has answered, ask the one person who disagreed with the group to explain. That small rule turns a quick-fire list into real conversation. For holidays, try the Christmas edition. For bigger debates, switch to would you rather, where both options come with a catch.",
      },
    ],
    links: [
      { label: "This or that questions list", href: "/questions/this-or-that-questions" },
      { label: "This or that for couples", href: "/questions/this-or-that-questions-for-couples" },
      { label: "Christmas this or that", href: "/questions/christmas-this-or-that" },
      { label: "Would you rather", href: "/games/would-you-rather" },
      { label: "Party room", href: "/party" },
    ],
  },
};
