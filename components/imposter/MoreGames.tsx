import Link from "next/link";
import { CATALOG } from "@/data/catalog";
import { CatalogCard } from "../CatalogCard";
import { GameRow, GameRowItem } from "../GameRow";
import { SurpriseButton } from "../SurpriseButton";

const GUIDES = [
  { href: "/imposter-game", label: "How to play the imposter game", emoji: "🎮" },
  { href: "/imposter-game#imposter-game-tips-if-you-re-the-imposter", label: "Imposter game tips: how to win", emoji: "🏆" },
  { href: "/games/odd-one-out", label: "Imposter on one phone (pass-the-phone)", emoji: "📱" },
  { href: "/games-like-among-us", label: "Games like Among Us", emoji: "🚀" },
  { href: "/games-like-codenames", label: "Games like Codenames", emoji: "🔤" },
  { href: "/games-like-jackbox", label: "Games like Jackbox", emoji: "📺" },
  { href: "/kahoot-alternatives", label: "Kahoot alternatives", emoji: "🏆" },
  { href: "/werewolf-game", label: "Werewolf online", emoji: "🐺" },
];

/** Under an imposter room: related guides, a random game and a row of
 * every other game, so players can jump straight to the next thing. */
export function MoreGames() {
  const games = CATALOG.filter((g) => !g.adult && g.slug !== "odd-one-out");
  return (
    <section className="mt-10">
      <h2 className="text-lg font-black text-foreground">Related guides</h2>
      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
        {GUIDES.map((g) => (
          <li key={g.href}>
            <Link href={g.href} className="flex items-center gap-2 rounded-2xl border border-border bg-surface/60 px-4 py-3 text-sm font-bold text-accent hover:border-accent">
              <span aria-hidden>{g.emoji}</span>
              {g.label}
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-black text-foreground">Play something else</h2>
        <SurpriseButton />
      </div>
      <GameRow title="All party games" count={`${games.length} games`}>
        {games.map((game) => (
          <GameRowItem key={game.slug}>
            <CatalogCard game={game} />
          </GameRowItem>
        ))}
      </GameRow>
    </section>
  );
}
