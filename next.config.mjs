/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      { source: "/name-picker", destination: "/pickers/name" },
      { source: "/team-generator", destination: "/pickers/teams" },
      { source: "/scavenger-hunt-generator", destination: "/pickers/scavenger" },
      { source: "/raffle-generator", destination: "/pickers/raffle" },
      { source: "/random-word-generator", destination: "/pickers/word" },
      { source: "/random-country-generator", destination: "/pickers/country" },
    ];
  },
  async redirects() {
    return [
      // Pickers moved to keyword URLs (served by rewrites below).
      { source: "/pickers/name", destination: "/name-picker", permanent: true },
      { source: "/pickers/teams", destination: "/team-generator", permanent: true },
      { source: "/pickers/scavenger", destination: "/scavenger-hunt-generator", permanent: true },
      { source: "/pickers/raffle", destination: "/raffle-generator", permanent: true },
      { source: "/pickers/word", destination: "/random-word-generator", permanent: true },
      { source: "/pickers/country", destination: "/random-country-generator", permanent: true },
      // Occasion decks that duplicated stronger landing pages.
      {
        source: "/occasions/office-party",
        destination: "/office-party-games",
        permanent: true,
      },
      {
        source: "/occasions/date-night",
        destination: "/couples-games",
        permanent: true,
      },
      {
        source: "/occasions/holidays",
        destination: "/christmas-party-games",
        permanent: true,
      },
      { source: "/occasions/game-night", destination: "/games", permanent: true },
      { source: "/occasions/birthday", destination: "/birthday-party-games", permanent: true },
      // Old query-string wheel links now have their own pages (/wheel/<slug>).
      {
        source: "/wheel",
        has: [{ type: "query", key: "preset", value: "(?<preset>yes-or-no|what-should-i-eat|truth-or-dare|random-number-1-100|heads-or-tails|what-should-i-watch|who-goes-first|random-letter|would-you-rather|date-night-ideas|chore-wheel|workout-wheel|what-to-do-when-bored)" }],
        destination: "/wheel/:preset",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
