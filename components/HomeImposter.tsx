"use client";

import Link from "next/link";
import { ArrowRight, Smartphone, Users } from "lucide-react";
import { track } from "@/lib/analytics";

/** Homepage feature for the imposter game: online rooms (everyone on their
 * own phone) or the pass-one-phone version. */
export function HomeImposter() {
  return (
    <div className="w-full max-w-xl rounded-3xl border-[3px] border-slate-900 bg-gradient-to-br from-violet-600 to-indigo-800 p-4 text-white shadow-[4px_4px_0_#0f172a] sm:p-5">
      <div className="flex items-center gap-3">
        <span className="text-4xl" aria-hidden>🕵️</span>
        <div className="min-w-0">
          <p className="text-[11px] font-black uppercase tracking-[0.2em] text-lime-300">New · Free</p>
          <h2 className="text-xl font-black leading-tight sm:text-2xl">Imposter Game</h2>
          <p className="text-sm font-semibold text-white/80">Everyone gets the secret word except one. Find the faker.</p>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <Link
          href="/imposter-game#play-online"
          onClick={() => track("home_imposter", { mode: "online" })}
          className="group flex items-center justify-center gap-1.5 rounded-2xl bg-lime-300 px-2 py-3 text-center text-sm font-black text-slate-900 shadow-[0_4px_0_#3f6212] active:translate-y-0.5 active:shadow-[0_1px_0_#3f6212]"
        >
          <Users className="h-4 w-4 shrink-0" aria-hidden /> Join on your phone
          <ArrowRight className="hidden h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 sm:block" aria-hidden />
        </Link>
        <Link
          href="/imposter-game/one-phone"
          onClick={() => track("home_imposter", { mode: "one_phone" })}
          className="group flex items-center justify-center gap-1.5 rounded-2xl bg-white/15 px-2 py-3 text-center text-sm font-black text-white hover:bg-white/25"
        >
          <Smartphone className="h-4 w-4 shrink-0" aria-hidden /> Pass one phone
        </Link>
      </div>
    </div>
  );
}
