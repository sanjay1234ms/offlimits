import { CATALOG, type CatalogGame } from "@/data/catalog";
import { CatalogCard } from "./CatalogCard";
import { GameRow, GameRowItem } from "./GameRow";

/** Homepage game rows. Each game sits in exactly one row so the page stays
 * short; 18+ content is hidden here (it lives behind the age gate). */
const ROWS: { title: string; slugs: string[] }[] = [
  {
    title: "Talk and confess",
    slugs: [
      "would_you_rather",
      "never_have_i_ever",
      "most_likely_to",
      "this_or_that",
      "truth_or_dare",
      "how-well-do-you-know-me",
      "most-likely-to-vote",
    ],
  },
  {
    title: "Loud and competitive",
    slugs: [
      "imposter",
      "odd-one-out",
      "trivia",
      "charades",
      "fake-news-factory",
      "buzzkill",
      "fast-5",
      "miss-a-beat",
      "say-it-backwards",
      "werewolf",
      "pirate-barrel",
      "rock-paper-scissors",
    ],
  },
  {
    title: "Couples, showers, holidays",
    slugs: [
      "pass-the-present",
      "pass-the-turkey",
      "couples-quiz",
      "couples-truth-or-dare",
      "bride-truth-or-dare",
      "how-well-do-you-know-the-bride",
      "he-said-she-said",
      "bridal-shower-bingo",
      "baby-prediction-pool",
      "price-is-right-baby",
      "white-elephant",
      "super-bowl-squares",
    ],
  },
  {
    title: "Daily puzzles",
    slugs: ["word-heist", "off-the-map", "close-call"],
  },
];

const BY_SLUG = new Map(CATALOG.filter((g) => !g.adult).map((g) => [g.slug, g]));
const PLACED = new Set(ROWS.flatMap((r) => r.slugs));
// Any game added to the catalog later still shows up, in the first row.
const LEFTOVER = CATALOG.filter((g) => !g.adult && !PLACED.has(g.slug));

export function GameCatalog() {
  return (
    <div>
      {ROWS.map((row, i) => {
        const games = [
          ...row.slugs.map((s) => BY_SLUG.get(s)).filter(Boolean),
          ...(i === 0 ? LEFTOVER : []),
        ] as CatalogGame[];
        return (
          <GameRow key={row.title} title={row.title} count={`${games.length} games`}>
            {games.map((game) => (
              <GameRowItem key={game.slug}>
                <CatalogCard game={game} />
              </GameRowItem>
            ))}
          </GameRow>
        );
      })}
    </div>
  );
}
