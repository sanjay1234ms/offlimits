"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { track } from "@/lib/analytics";

/** The three games visitors actually stay on, one tap from the top of the
 * homepage. Each opens the deck straight away, no setup screen. */
const STARTS = [
  { emoji: "🤔", title: "Would You Rather", line: "Two choices, no escape", href: "/play?game=would_you_rather", bg: "bg-lime-300" },
  { emoji: "😈", title: "Truth or Dare", line: "Pick your lane", href: "/play?game=truth_or_dare", bg: "bg-pink-300" },
  { emoji: "⚡", title: "This or That", line: "First instinct, go", href: "/play?game=this_or_that", bg: "bg-sky-300" },
] as const;

export function HomeQuickStart() {
  return (
    <div className="w-full max-w-xl">
      <p className="mb-2 text-xs font-black uppercase tracking-[0.2em] text-muted">
        Pick a game, start in 1 tap
      </p>
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {STARTS.map((s) => (
          <Link
            key={s.href}
            href={s.href}
            onClick={() => track("home_quick_start", { game: s.title })}
            className={`group flex flex-col items-center gap-1 rounded-2xl border-[3px] border-slate-900 ${s.bg} px-2 py-3 text-center text-slate-900 shadow-[4px_4px_0_#0f172a] transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#0f172a] active:translate-y-0.5 active:shadow-[1px_1px_0_#0f172a] sm:py-4`}
          >
            <span className="text-3xl sm:text-4xl" aria-hidden>{s.emoji}</span>
            <span className="text-sm font-black leading-tight sm:text-base">{s.title}</span>
            <span className="hidden text-xs font-semibold text-slate-700 sm:block">{s.line}</span>
            <span className="mt-0.5 inline-flex items-center gap-1 text-xs font-black">
              Play <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
