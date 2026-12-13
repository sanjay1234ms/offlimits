"use client";

import { Flame, Lock } from "lucide-react";

/** Big, obvious "free cards used" bar for 18+ decks: ten pips that fill as
 * free cards are played, plus an Unlock all button that opens the paywall. */
export function FreeCardMeter({
  used,
  cap,
  onUnlock,
  disabled,
}: {
  used: number;
  cap: number;
  onUnlock: () => void;
  disabled?: boolean;
}) {
  const left = Math.max(0, cap - used);
  return (
    <div className="flex w-full items-center gap-3 rounded-2xl border-2 border-amber-400/60 bg-amber-500/10 px-3 py-2.5 sm:px-4">
      <Flame className="h-5 w-5 shrink-0 text-amber-400" aria-hidden />
      <div className="min-w-0 flex-1">
        <p className="text-sm font-extrabold text-foreground sm:text-base">
          {left === cap
            ? `${cap} free cards`
            : left > 0
              ? `${left} of ${cap} free cards left`
              : "Free cards used up"}
        </p>
        <div className="mt-1.5 flex gap-1" aria-hidden>
          {Array.from({ length: cap }, (_, i) => (
            <span
              key={i}
              className={`h-1.5 flex-1 rounded-full ${i < used ? "bg-white/15" : "bg-amber-400"}`}
            />
          ))}
        </div>
      </div>
      <button
        type="button"
        onClick={onUnlock}
        disabled={disabled}
        className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-amber-400 px-3.5 py-2 text-xs font-extrabold text-black shadow-[0_0_18px_rgba(251,191,36,0.45)] transition-transform hover:scale-105 sm:text-sm"
      >
        <Lock className="h-3.5 w-3.5" aria-hidden />
        Unlock all
      </button>
    </div>
  );
}
