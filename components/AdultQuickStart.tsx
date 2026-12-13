"use client";

import Link from "next/link";
import { AdultPriceNote } from "./AdultPriceNote";
import { ArrowRight, Flame } from "lucide-react";
import { track } from "@/lib/analytics";

const STARTS = [
  { emoji: "🔥", title: "Dirty truth or dare", line: "Flirty truths, bold dares", href: "/play?game=truth_or_dare&adult=1" },
  { emoji: "🙊", title: "Never Have I Ever after dark", line: "Fingers down, stories out", href: "/play?game=never_have_i_ever&adult=1" },
  { emoji: "👉", title: "Most Likely To, no filter", line: "Point on three", href: "/play?game=most_likely_to&adult=1" },
] as const;

const LISTS = [
  { label: "Dirty truth or dare questions", href: "/questions/dirty-truth-or-dare-questions" },
  { label: "Dirty most likely to", href: "/questions/dirty-most-likely-to-questions" },
  { label: "Juicy never have I ever", href: "/questions/juicy-never-have-i-ever-questions" },
] as const;

/** One-tap starts right under the 18+ hero, so visitors can be playing in a
 * second instead of reading first. Each opens the 18+ pack of that game. */
export function AdultQuickStart() {
  return (
    <div className="rounded-3xl border-2 border-rose-500/40 bg-rose-500/[0.06] p-4 sm:p-5">
      <Link
        href="/play?game=truth_or_dare&adult=1"
        onClick={() => track("adult_quick_start", { game: "hero_truth_or_dare" })}
        className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-rose-500 bg-rose-500 px-5 py-4 text-lg font-extrabold text-white shadow-[0_0_32px_rgba(244,63,94,0.45)] transition-transform hover:-translate-y-0.5"
      >
        <Flame className="h-5 w-5" aria-hidden />
        Start spicy truth or dare
      </Link>
      <div className="mt-2 flex justify-center text-center">
        <AdultPriceNote />
      </div>
      <p className="mt-4 text-sm font-extrabold uppercase tracking-[0.18em] text-rose-400">Or pick another game</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        {STARTS.map((s) => (
          <Link
            key={s.href}
            href={s.href}
            onClick={() => track("adult_quick_start", { game: s.title })}
            className="group flex items-center gap-3 rounded-2xl border-2 border-border bg-surface/70 px-4 py-3 transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-rose-500"
          >
            <span className="text-3xl" aria-hidden>{s.emoji}</span>
            <span className="flex-1">
              <span className="block font-extrabold text-foreground">{s.title}</span>
              <span className="block text-xs text-muted">{s.line}</span>
            </span>
            <ArrowRight className="h-4 w-4 text-rose-400 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </Link>
        ))}
      </div>
      <p className="mt-3 text-sm text-muted">
        Prefer to read them out?{" "}
        {LISTS.map((l, i) => (
          <span key={l.href}>
            {i ? " · " : null}
            <Link href={l.href} className="font-semibold text-rose-400 underline-offset-2 hover:underline">
              {l.label}
            </Link>
          </span>
        ))}
      </p>
    </div>
  );
}
