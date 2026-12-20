"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Eye, Minus, Plus, RotateCcw, Users } from "lucide-react";
import { track } from "@/lib/analytics";
import { IMPOSTER_CATEGORIES, categoryById } from "@/lib/imposterWords";

/** Pass-and-play imposter on one phone: deal secret cards in turn, say clues
 * out loud, then tap who the group voted for. Everything stays on the device. */

type Phase = "setup" | "pass" | "card" | "clues" | "vote" | "guess" | "end";

interface Settings {
  names: string[];
  imposters: number; // 0 = auto
  categories: string[]; // empty = all
  hint: boolean;
}

interface Round {
  word: string;
  category: string;
  imposters: number[];
  starter: number;
  turn: number; // index of the player whose card is being dealt
  voted: number | null;
  guessed: boolean | null;
}

const KEY = "ol-imp-local-v1";
const DEFAULT: Settings = { names: ["Player 1", "Player 2", "Player 3", "Player 4"], imposters: 0, categories: [], hint: true };

function autoCount(n: number) {
  const want = n <= 7 ? 1 : n <= 12 ? 2 : 3;
  return Math.max(1, Math.min(want, Math.floor((n - 1) / 2)));
}

function shuffle<T>(a: T[]): T[] {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

const btn =
  "inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-lime-300 py-4 text-lg font-black text-slate-900 shadow-[0_6px_0_#3f6212] transition-transform active:translate-y-1 active:shadow-[0_2px_0_#3f6212] disabled:opacity-50";
const btn2 = "inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-white/15 py-3.5 font-black text-white hover:bg-white/25";

export function ImposterLocal() {
  const [s, setS] = useState<Settings>(DEFAULT);
  const [phase, setPhase] = useState<Phase>("setup");
  const [round, setRound] = useState<Round | null>(null);
  const [scores, setScores] = useState<number[]>([]);
  const [used, setUsed] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) ?? "null") as Settings | null;
      if (saved?.names?.length) setS({ ...DEFAULT, ...saved });
    } catch {
      /* ignore */
    }
  }, []);

  function save(next: Settings) {
    setS(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  }

  const names = s.names.map((n, i) => n.trim() || `Player ${i + 1}`);
  const n = names.length;
  const impCount = Math.min(s.imposters || autoCount(n), Math.max(1, Math.floor((n - 1) / 2)));

  function deal() {
    const cats = s.categories.length ? IMPOSTER_CATEGORIES.filter((c) => s.categories.includes(c.id)) : IMPOSTER_CATEGORIES;
    let pool = cats.flatMap((c) => c.words.map((w) => ({ w, c: c.id }))).filter((x) => !used.includes(x.w));
    if (!pool.length) {
      pool = cats.flatMap((c) => c.words.map((w) => ({ w, c: c.id })));
      setUsed([]);
    }
    const pick = pool[Math.floor(Math.random() * pool.length)];
    const imps = shuffle(names.map((_, i) => i)).slice(0, impCount);
    const civ = names.map((_, i) => i).filter((i) => !imps.includes(i));
    setUsed((u) => [...u, pick.w]);
    if (scores.length !== n) setScores(Array(n).fill(0));
    setRound({ word: pick.w, category: pick.c, imposters: imps, starter: civ[Math.floor(Math.random() * civ.length)], turn: 0, voted: null, guessed: null });
    setPhase("pass");
    track("imposter_local_deal", { players: n, imposters: impCount });
  }

  function finish(r: Round) {
    const caught = r.voted !== null && r.imposters.includes(r.voted);
    const impWin = !caught || r.guessed === true;
    setScores((sc) => {
      const next = sc.length === n ? [...sc] : Array(n).fill(0);
      names.forEach((_, i) => {
        if (impWin && r.imposters.includes(i)) next[i] += 2;
        if (!impWin && !r.imposters.includes(i)) next[i] += 1;
      });
      return next;
    });
    setRound(r);
    setPhase("end");
    track("imposter_local_end", { imposter_won: impWin });
  }

  const cat = round ? categoryById(round.category) : undefined;

  return (
    <section id="play-one-phone" className="mx-auto max-w-xl scroll-mt-24 px-4 pt-6 sm:px-6">
      <div className="rounded-[2rem] border-2 border-white/10 bg-gradient-to-br from-violet-800 via-indigo-900 to-slate-950 p-5 text-white sm:p-7">
        {phase === "setup" ? (
          <>
            <h2 className="text-2xl font-black">Who&apos;s playing?</h2>
            <p className="mt-1 text-sm text-white/70">Add everyone in the room, then pass this phone around. 3 to 20 players.</p>
            <ul className="mt-4 space-y-2">
              {s.names.map((name, i) => (
                <li key={i} className="flex gap-2">
                  <input
                    value={name}
                    onChange={(e) => save({ ...s, names: s.names.map((x, j) => (j === i ? e.target.value.slice(0, 16) : x)) })}
                    aria-label={`Player ${i + 1} name`}
                    className="min-w-0 flex-1 rounded-2xl border-2 border-white/15 bg-white/10 px-4 py-2.5 font-bold outline-none focus:border-lime-300"
                  />
                  <button
                    type="button"
                    aria-label={`Remove ${name || `player ${i + 1}`}`}
                    disabled={n <= 3}
                    onClick={() => save({ ...s, names: s.names.filter((_, j) => j !== i) })}
                    className="rounded-2xl bg-white/10 px-3 disabled:opacity-30"
                  >
                    <Minus className="h-4 w-4" aria-hidden />
                  </button>
                </li>
              ))}
            </ul>
            <button
              type="button"
              disabled={n >= 20}
              onClick={() => save({ ...s, names: [...s.names, `Player ${n + 1}`] })}
              className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-2 text-sm font-black disabled:opacity-40"
            >
              <Plus className="h-4 w-4" aria-hidden /> Add player
            </button>

            <p className="mt-5 text-xs font-black uppercase tracking-[0.15em] text-white/60">Imposters</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {[0, 1, 2, 3].map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => save({ ...s, imposters: k })}
                  className={`rounded-full px-4 py-2 text-sm font-black ${s.imposters === k ? "bg-lime-300 text-slate-900" : "bg-white/10"}`}
                >
                  {k === 0 ? `Auto (${autoCount(n)})` : k}
                </button>
              ))}
            </div>

            <p className="mt-5 text-xs font-black uppercase tracking-[0.15em] text-white/60">Categories</p>
            <div className="mt-2 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => save({ ...s, categories: [] })}
                className={`rounded-full px-3 py-1.5 text-sm font-bold ${s.categories.length === 0 ? "bg-lime-300 text-slate-900" : "bg-white/10"}`}
              >
                All
              </button>
              {IMPOSTER_CATEGORIES.map((c) => {
                const on = s.categories.includes(c.id);
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => save({ ...s, categories: on ? s.categories.filter((x) => x !== c.id) : [...s.categories, c.id] })}
                    className={`rounded-full px-3 py-1.5 text-sm font-bold ${on ? "bg-lime-300 text-slate-900" : "bg-white/10"}`}
                  >
                    {c.emoji} {c.label}
                  </button>
                );
              })}
            </div>

            <label className="mt-5 flex items-center gap-3 text-sm font-bold">
              <input type="checkbox" checked={s.hint} onChange={(e) => save({ ...s, hint: e.target.checked })} className="h-5 w-5 accent-lime-300" />
              Give the imposter a hint (the word&apos;s category)
            </label>

            <button type="button" onClick={deal} className={`${btn} mt-6`}>
              Deal the cards
            </button>
            <Link href="/imposter-game#play-online" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-white/80 hover:text-white hover:underline">
              <Users className="h-4 w-4" aria-hidden /> Not in the same room? Play online, everyone on their own phone
            </Link>
          </>
        ) : null}

        {phase === "pass" && round ? (
          <div className="py-6 text-center">
            <p className="text-sm font-black uppercase tracking-[0.15em] text-white/60">
              Card {round.turn + 1} of {n}
            </p>
            <p className="mt-3 text-lg text-white/80">Pass the phone to</p>
            <p className="mt-1 text-4xl font-black">{names[round.turn]}</p>
            <p className="mt-3 text-sm text-white/60">Don&apos;t let anyone else see the screen.</p>
            <button type="button" onClick={() => setPhase("card")} className={`${btn} mt-8`}>
              <Eye className="h-5 w-5" aria-hidden /> I&apos;m {names[round.turn]}, show my card
            </button>
          </div>
        ) : null}

        {phase === "card" && round ? (
          <div className="py-6 text-center">
            {round.imposters.includes(round.turn) ? (
              <div className="rounded-3xl bg-rose-500 p-6">
                <p className="text-5xl" aria-hidden>🕵️</p>
                <p className="mt-2 text-3xl font-black">You&apos;re the imposter</p>
                <p className="mt-2 text-white/90">Blend in. Listen to the clues and fake yours.</p>
                {s.hint && cat ? <p className="mt-3 rounded-2xl bg-black/20 px-3 py-2 font-bold">Hint: {cat.emoji} {cat.label}</p> : null}
              </div>
            ) : (
              <div className="rounded-3xl bg-lime-300 p-6 text-slate-900">
                <p className="text-sm font-black uppercase tracking-[0.15em]">The secret word</p>
                <p className="mt-2 text-4xl font-black">{round.word}</p>
                <p className="mt-2 text-sm font-semibold">Give a clue that proves you know it, without giving it away.</p>
              </div>
            )}
            <button
              type="button"
              onClick={() => {
                if (round.turn + 1 < n) {
                  setRound({ ...round, turn: round.turn + 1 });
                  setPhase("pass");
                } else setPhase("clues");
              }}
              className={`${btn2} mt-6`}
            >
              Got it, hide my card
            </button>
          </div>
        ) : null}

        {phase === "clues" && round ? (
          <div className="py-4 text-center">
            <p className="text-5xl" aria-hidden>🗣️</p>
            <h2 className="mt-2 text-2xl font-black">Clue time</h2>
            <p className="mt-2 text-white/80">
              <b className="text-lime-300">{names[round.starter]}</b> goes first. Go around the room, one clue each, out loud. Do two rounds if you like.
            </p>
            <p className="mt-2 text-sm text-white/60">Then everyone points at who they think the imposter is, on the count of three.</p>
            <button type="button" onClick={() => setPhase("vote")} className={`${btn} mt-6`}>
              We&apos;ve voted
            </button>
          </div>
        ) : null}

        {phase === "vote" && round ? (
          <div className="py-2">
            <h2 className="text-center text-2xl font-black">Who got the most votes?</h2>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {names.map((name, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    const r = { ...round, voted: i };
                    if (round.imposters.includes(i)) {
                      setRound(r);
                      setPhase("guess");
                    } else finish(r);
                  }}
                  className="rounded-2xl bg-white/10 px-3 py-3.5 font-black hover:bg-white/20"
                >
                  {name}
                </button>
              ))}
            </div>
          </div>
        ) : null}

        {phase === "guess" && round ? (
          <div className="py-4 text-center">
            <p className="text-5xl" aria-hidden>🎯</p>
            <h2 className="mt-2 text-2xl font-black">Caught! {names[round.voted ?? 0]} is an imposter</h2>
            <p className="mt-2 text-white/80">One last chance: {names[round.voted ?? 0]}, guess the secret word out loud.</p>
            <div className="mt-6 grid grid-cols-2 gap-2">
              <button type="button" onClick={() => finish({ ...round, guessed: true })} className={btn2}>
                Guessed it
              </button>
              <button type="button" onClick={() => finish({ ...round, guessed: false })} className={btn2}>
                Wrong guess
              </button>
            </div>
          </div>
        ) : null}

        {phase === "end" && round ? (
          <div className="py-2 text-center">
            {(() => {
              const caught = round.voted !== null && round.imposters.includes(round.voted);
              const impWin = !caught || round.guessed === true;
              return (
                <>
                  <p className="text-5xl" aria-hidden>{impWin ? "🕵️" : "🎉"}</p>
                  <h2 className="mt-2 text-3xl font-black">{impWin ? "The imposter wins" : "The group wins"}</h2>
                  <p className="mt-2 text-white/80">
                    The word was <b className="text-lime-300">{round.word}</b>.{" "}
                    {round.imposters.length > 1 ? "Imposters" : "Imposter"}: <b>{round.imposters.map((i) => names[i]).join(", ")}</b>
                  </p>
                </>
              );
            })()}
            <ol className="mt-5 space-y-1.5 text-left">
              {names
                .map((name, i) => ({ name, pts: scores[i] ?? 0 }))
                .sort((a, b) => b.pts - a.pts)
                .map((p) => (
                  <li key={p.name} className="flex justify-between rounded-xl bg-white/10 px-4 py-2 font-bold">
                    <span>{p.name}</span>
                    <span>{p.pts}</span>
                  </li>
                ))}
            </ol>
            <button type="button" onClick={deal} className={`${btn} mt-6`}>
              Next round, new word
            </button>
            <button type="button" onClick={() => setPhase("setup")} className={`${btn2} mt-3`}>
              <RotateCcw className="h-4 w-4" aria-hidden /> Change players or settings
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
