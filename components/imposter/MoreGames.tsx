import Link from "next/link";
import { keywordPageByPath } from "@/data/keywordPages";

const GUIDES = [
  { href: "/imposter-game", label: "How to play the imposter game", emoji: "🎮" },
  { href: "/imposter-game#imposter-game-tips-if-you-re-the-imposter", label: "Imposter game tips: how to win", emoji: "🏆" },
  { href: "/imposter-game/one-phone", label: "Imposter on one phone (pass-the-phone)", emoji: "📱" },
  { href: "/games-like-among-us", label: "Games like Among Us", emoji: "🚀" },
  { href: "/games-like-codenames", label: "Games like Codenames", emoji: "🔤" },
  { href: "/games-like-jackbox", label: "Games like Jackbox", emoji: "📺" },
  { href: "/kahoot-alternatives", label: "Kahoot alternatives", emoji: "🏆" },
  { href: "/werewolf-game", label: "Werewolf online", emoji: "🐺" },
];

/** Under an imposter room: the full how-to and FAQ from the imposter page
 * (like the top imposter sites show under their game), then related guides. */
export function MoreGames() {
  const page = keywordPageByPath("/imposter-game");
  const guide = page?.guide;
  return (
    <div className="mt-10 space-y-10">
      {guide ? (
        <section>
          <h2 className="text-2xl font-black text-foreground">{guide.heading}</h2>
          {guide.intro ? <p className="mt-3 text-pretty text-muted">{guide.intro}</p> : null}
          <div className="mt-6 space-y-6">
            {guide.blocks.map((b) => (
              <div key={b.title}>
                <h3 className="text-lg font-black text-foreground">{b.title}</h3>
                <p className="mt-1.5 text-pretty text-muted">{b.body}</p>
              </div>
            ))}
          </div>
        </section>
      ) : null}
      {page?.faq.length ? (
        <section>
          <h2 className="text-2xl font-black text-foreground">Imposter game FAQ</h2>
          <div className="mt-4 space-y-2">
            {page.faq.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-border bg-surface/60 px-4 py-3">
                <summary className="cursor-pointer list-none font-bold text-foreground">{f.q}</summary>
                <p className="mt-2 text-sm text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      ) : null}
      <section>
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
      </section>
    </div>
  );
}
