import Link from "next/link";
import { ArrowRight, Flame } from "lucide-react";

interface Deck {
  emoji: string;
  title: string;
  short: string;
  blurb: string;
  href: string;
  bubble: string;
}

const DECKS: Deck[] = [
  {
    emoji: "🔥",
    title: "Dirty truth or dare",
    short: "Dirty truth or dare",
    blurb: "Flirty truths and bold dares. Pass one phone around.",
    href: "/play?game=truth_or_dare&adult=1",
    bubble: "bg-rose-500",
  },
  {
    emoji: "🥂",
    title: "New Year's Eve truth or dare",
    short: "NYE truth or dare",
    blurb: "Countdown questions and midnight dares.",
    href: "/questions/new-years-eve-truth-or-dare",
    bubble: "bg-amber-400",
  },
  {
    emoji: "🎅",
    title: "Dirty Christmas truth or dare",
    short: "Naughty Christmas",
    blurb: "Naughty-list truths for the grown-up party.",
    href: "/questions/dirty-christmas-truth-or-dare",
    bubble: "bg-red-500",
  },
  {
    emoji: "🙊",
    title: "Never Have I Ever after dark",
    short: "Never Have I Ever",
    blurb: "Fingers down, stories out.",
    href: "/play?game=never_have_i_ever&adult=1",
    bubble: "bg-fuchsia-500",
  },
  {
    emoji: "👉",
    title: "Most Likely To, no filter",
    short: "Most Likely To",
    blurb: "Point on three. No take-backs.",
    href: "/play?game=most_likely_to&adult=1",
    bubble: "bg-violet-500",
  },
  {
    emoji: "🎄",
    title: "Christmas party games for adults",
    short: "Adult Christmas games",
    blurb: "Every grown-up holiday game in one list.",
    href: "/christmas-party-games-for-adults",
    bubble: "bg-emerald-500",
  },
];

/** Homepage 18+ holiday strip: one slim line with a few deck chips that
 * scroll sideways on phones. No prices here, the paywall explains those. */
export function HolidayAdultDecks() {
  return (
    <aside
      aria-label="18+ holiday decks"
      className="flex items-center gap-3 overflow-hidden rounded-2xl border-2 border-rose-500/50 bg-rose-500/10 px-3 py-2 sm:px-4"
    >
      <Link
        href="/18-plus-party-games"
        className="inline-flex shrink-0 items-center gap-1.5 text-sm font-extrabold text-foreground hover:text-rose-400"
      >
        <Flame className="h-4 w-4 text-rose-500" aria-hidden />
        <span className="hidden sm:inline">18+ holiday decks</span>
        <span className="sm:hidden">18+ holidays</span>
        <ArrowRight className="h-3.5 w-3.5 text-rose-500" aria-hidden />
      </Link>
      <div className="flex min-w-0 gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {DECKS.map((deck) => (
          <Link
            key={deck.href}
            href={deck.href}
            className="shrink-0 whitespace-nowrap rounded-full border border-rose-500/40 bg-background/60 px-3 py-1 text-xs font-bold text-foreground transition-colors hover:border-rose-400 hover:bg-rose-500/20"
          >
            <span aria-hidden>{deck.emoji}</span> {deck.short}
          </Link>
        ))}
      </div>
    </aside>
  );
}
