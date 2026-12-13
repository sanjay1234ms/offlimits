import Link from "next/link";
import { ArrowRight, Flame } from "lucide-react";

interface Deck {
  emoji: string;
  title: string;
  blurb: string;
  href: string;
  bubble: string;
}

const DECKS: Deck[] = [
  {
    emoji: "🔥",
    title: "Dirty truth or dare",
    blurb: "Flirty truths and bold dares. Pass one phone around.",
    href: "/play?game=truth_or_dare&adult=1",
    bubble: "bg-rose-500",
  },
  {
    emoji: "🥂",
    title: "New Year's Eve truth or dare",
    blurb: "Countdown questions and midnight dares.",
    href: "/questions/new-years-eve-truth-or-dare",
    bubble: "bg-amber-400",
  },
  {
    emoji: "🎅",
    title: "Dirty Christmas truth or dare",
    blurb: "Naughty-list truths for the grown-up party.",
    href: "/questions/dirty-christmas-truth-or-dare",
    bubble: "bg-red-500",
  },
  {
    emoji: "🙊",
    title: "Never Have I Ever after dark",
    blurb: "Fingers down, stories out.",
    href: "/play?game=never_have_i_ever&adult=1",
    bubble: "bg-fuchsia-500",
  },
  {
    emoji: "👉",
    title: "Most Likely To, no filter",
    blurb: "Point on three. No take-backs.",
    href: "/play?game=most_likely_to&adult=1",
    bubble: "bg-violet-500",
  },
  {
    emoji: "🎄",
    title: "Christmas party games for adults",
    blurb: "Every grown-up holiday game in one list.",
    href: "/christmas-party-games-for-adults",
    bubble: "bg-emerald-500",
  },
];

/** Homepage 18+ holiday decks: chunky outlined cards with a round icon,
 * title and one line each. No prices here, the paywall explains those. */
export function HolidayAdultDecks() {
  return (
    <section aria-labelledby="holiday-adult-heading">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-foreground px-3 py-0.5 text-[0.7rem] font-extrabold uppercase tracking-[0.15em] text-foreground">
            <Flame className="h-3.5 w-3.5 text-rose-500" aria-hidden />
            18+ only
          </span>
          <h2
            id="holiday-adult-heading"
            className="mt-2 text-balance text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl"
          >
            18+ holiday decks for NYE and Christmas parties
          </h2>
          <p className="mt-1 text-sm text-muted sm:text-base">
            For after the kids go to bed. 10 cards free on every deck.
          </p>
        </div>
        <Link
          href="/18-plus-party-games"
          className="inline-flex items-center gap-1 text-sm font-bold text-rose-500 underline underline-offset-4 hover:text-rose-400"
        >
          All 18+ games
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {DECKS.map((deck) => (
          <Link
            key={deck.href}
            href={deck.href}
            className="group flex items-center gap-4 rounded-2xl border-[3px] border-[#1a1325] bg-white p-4 text-[#1a1325] shadow-[5px_5px_0_#f43f5e] transition-all duration-150 ease-out hover:-translate-y-0.5 hover:shadow-[7px_7px_0_#f43f5e] active:translate-x-[3px] active:translate-y-[3px] active:shadow-[2px_2px_0_#f43f5e]"
          >
            <span
              aria-hidden
              className={`grid h-12 w-12 shrink-0 place-items-center rounded-full border-[3px] border-[#1a1325] text-2xl transition-transform duration-200 group-hover:rotate-[-8deg] group-hover:scale-110 ${deck.bubble}`}
            >
              {deck.emoji}
            </span>
            <span className="min-w-0">
              <span className="block text-base font-extrabold leading-tight tracking-tight">
                {deck.title}
              </span>
              <span className="mt-0.5 block text-sm leading-snug text-[#4b4458]">
                {deck.blurb}
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
