"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Check, Copy, Crown, Eye, EyeOff, Loader2, Send, Share2, SkipForward, Timer, Users } from "lucide-react";
import type { ImpSetup, ImpView } from "@/lib/imposterStore";
import { IMPOSTER_CATEGORIES } from "@/lib/imposterWords";
import { track } from "@/lib/analytics";
import { imposterPid, IMP_NAME_KEY, impHostKey } from "./ids";

type View = ImpView & { error?: string | null };

const card = "rounded-3xl border-2 border-white/10 bg-white/[0.06] p-5 backdrop-blur sm:p-6";
const btn =
  "inline-flex items-center justify-center gap-2 rounded-2xl bg-lime-300 px-5 py-3.5 font-black text-slate-900 shadow-[0_6px_0_#3f6212] transition-transform active:translate-y-1 active:shadow-[0_2px_0_#3f6212] disabled:opacity-50";
const ghost =
  "inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-white/20 bg-white/5 px-4 py-3 text-sm font-black text-white hover:bg-white/10 disabled:opacity-50";
const input =
  "w-full rounded-2xl border-2 border-white/15 bg-white/10 px-4 py-3 font-bold text-white outline-none placeholder:text-white/40 focus:border-lime-300";

function useCountdown(endsAt: string | null): number | null {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!endsAt) return;
    const id = window.setInterval(() => setNow(Date.now()), 250);
    return () => window.clearInterval(id);
  }, [endsAt]);
  if (!endsAt) return null;
  return Math.max(0, Math.ceil((new Date(endsAt).getTime() - now) / 1000));
}

function Countdown({ endsAt, total }: { endsAt: string | null; total: number }) {
  const left = useCountdown(endsAt);
  if (left === null) return null;
  const pct = total > 0 ? Math.min(100, (left / total) * 100) : 0;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-black tabular-nums ${left <= 5 ? "bg-rose-500 text-white" : "bg-white/10 text-white"}`}>
      <Timer className="h-4 w-4" aria-hidden />
      {left}s
      <span className="sr-only">left</span>
      <span aria-hidden className="ml-1 h-1.5 w-12 overflow-hidden rounded-full bg-white/20">
        <span className="block h-full bg-lime-300 transition-[width] duration-200" style={{ width: `${pct}%` }} />
      </span>
    </span>
  );
}

/** Online imposter game: every player on their own phone. The host's phone
 * holds the settings and can skip ahead; the game also moves on by itself
 * when everyone has acted or a timer runs out. */
export function ImposterRoom({ code }: { code: string }) {
  const [pid, setPid] = useState<string | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [view, setView] = useState<View | null>(null);
  const [missing, setMissing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [name, setName] = useState("");
  const [clue, setClue] = useState("");
  const [guess, setGuess] = useState("");
  const [peek, setPeek] = useState(false);
  const [copied, setCopied] = useState(false);
  const [note, setNote] = useState("");
  const lastKey = useRef("");

  useEffect(() => {
    setPid(imposterPid());
    try {
      setToken(localStorage.getItem(impHostKey(code)));
      setName(localStorage.getItem(IMP_NAME_KEY) ?? "");
    } catch {
      /* ignore */
    }
  }, [code]);

  const call = useCallback(
    async (body: Record<string, unknown>) => {
      if (!pid) return null;
      try {
        const res = await fetch(`/api/imposter/${code}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ p: pid, t: token, ...body }),
        });
        if (res.status === 404) {
          setMissing(true);
          return null;
        }
        if (!res.ok) return null;
        const v = (await res.json()) as View;
        setView(v);
        return v;
      } catch {
        return null;
      }
    },
    [code, pid, token],
  );

  useEffect(() => {
    if (!pid) return;
    void call({ op: "view" });
    const id = window.setInterval(() => {
      if (document.visibilityState === "visible") void call({ op: "view" });
    }, 1500);
    return () => window.clearInterval(id);
  }, [pid, call]);

  // Reset per-phase inputs and track game events on phase changes.
  useEffect(() => {
    if (!view) return;
    const key = `${view.game}:${view.phase}`;
    if (key === lastKey.current) return;
    lastKey.current = key;
    setPeek(false);
    setNote("");
    if (view.phase === "clues") setClue("");
    if (view.phase === "guess") setGuess("");
    if (view.phase === "reveal" && view.isHost) track("imposter_start", { players: view.players.length });
    if (view.phase === "end" && view.isHost) track("imposter_end", { winner: view.winner ?? "none" });
    try {
      navigator.vibrate?.(30);
    } catch {
      /* ignore */
    }
  }, [view]);

  async function run(body: Record<string, unknown>) {
    setBusy(true);
    const v = await call(body);
    setBusy(false);
    if (v?.error === "few") setNote("You need at least 3 players to start.");
    else if (v?.error === "full") setNote("This room is full (20 players).");
    else if (v?.error && v.error !== "stale") setNote("That didn't go through. Try again.");
    return v;
  }

  async function join() {
    const n = name.trim().slice(0, 16);
    if (!n) return setNote("Add your name first.");
    try {
      localStorage.setItem(IMP_NAME_KEY, n);
    } catch {
      /* ignore */
    }
    await run({ op: "join", name: n });
  }

  const link = typeof window !== "undefined" ? `${window.location.origin}/imposter/${code}` : `/imposter/${code}`;
  async function share() {
    try {
      if (navigator.share) {
        await navigator.share({ title: "Join my imposter game", text: `Room code ${code.toUpperCase()}`, url: link });
      } else {
        await navigator.clipboard.writeText(link);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1500);
      }
      track("imposter_invite");
    } catch {
      /* cancelled */
    }
  }

  const host = (action: string, extra: Record<string, unknown> = {}) =>
    run({ op: "host", action, expect: view?.phase, ...extra });

  if (missing) {
    return (
      <div className={`${card} text-center text-white`}>
        <p className="text-4xl">🕵️</p>
        <h1 className="mt-2 text-2xl font-black">Room not found</h1>
        <p className="mt-1 text-white/70">This room has ended or the code is wrong.</p>
        <Link href="/imposter-game#play-online" className={`${btn} mt-5`}>
          Start a new room
        </Link>
      </div>
    );
  }

  if (!view) {
    return (
      <div className={`${card} grid place-items-center py-16 text-white`}>
        <Loader2 className="h-8 w-8 animate-spin" aria-label="Loading" />
      </div>
    );
  }

  const v = view;
  const header = (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <p className="text-xs font-black uppercase tracking-[0.2em] text-lime-300">Imposter online</p>
        <p className="font-mono text-3xl font-black tracking-[0.25em] text-white">{code.toUpperCase()}</p>
      </div>
      <button type="button" onClick={share} className={ghost}>
        {copied ? <Check className="h-4 w-4" aria-hidden /> : typeof navigator !== "undefined" && "share" in navigator ? <Share2 className="h-4 w-4" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
        {copied ? "Link copied" : "Invite friends"}
      </button>
    </div>
  );

  const scoreboard =
    v.game > 0 ? (
      <ol className="mt-3 grid gap-1.5 sm:grid-cols-2">
        {[...v.players]
          .sort((a, z) => z.score - a.score)
          .map((p) => (
            <li key={p.i} className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2 text-sm font-bold text-white">
              <span className="truncate">
                {p.name}
                {p.imposter ? <span className="ml-1.5 rounded bg-rose-500 px-1.5 py-0.5 text-[10px] font-black uppercase">Imposter</span> : null}
              </span>
              <span className="tabular-nums text-lime-300">{p.score} pts</span>
            </li>
          ))}
      </ol>
    ) : null;

  // Not in the room yet.
  if (!v.me.joined) {
    return (
      <div className={`${card} text-white`}>
        {header}
        <h1 className="mt-5 text-2xl font-black">Join {v.hostName}&apos;s imposter game</h1>
        <p className="mt-1 text-sm text-white/70">
          {v.phase === "lobby"
            ? `${v.players.length} in the room so far. Add your name to join.`
            : "A round is already going. Join now and you're in from the next round."}
        </p>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && join()}
          placeholder="Your name"
          aria-label="Your name"
          maxLength={16}
          className={`${input} mt-4`}
        />
        <button type="button" onClick={join} disabled={busy} className={`${btn} mt-3 w-full`}>
          {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : null}
          Join the room
        </button>
        {note ? <p className="mt-3 text-sm font-bold text-rose-300">{note}</p> : null}
      </div>
    );
  }

  // Joined, but dealt out of the current round.
  if (v.phase !== "lobby" && !v.me.inGame) {
    return (
      <div className={`${card} text-white`}>
        {header}
        <p className="mt-6 text-4xl">⏳</p>
        <h2 className="mt-2 text-xl font-black">You&apos;re in for the next round</h2>
        <p className="mt-1 text-sm text-white/70">This round started before you joined. Hang tight, the host deals you in when they start the next one.</p>
        {scoreboard}
      </div>
    );
  }

  return (
    <div className={`${card} text-white`}>
      {header}

      {v.phase === "lobby" ? <Lobby v={v} busy={busy} onSetup={(setup) => host("setup", { setup })} onStart={(setup) => host("start", { setup })} /> : null}

      {v.phase === "reveal" ? (
        <div className="mt-6">
          <SecretCard v={v} peek={peek} setPeek={setPeek} />
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-bold text-white/70">
              {v.ready}/{v.players.length} have seen their card
            </p>
            {v.myReady ? (
              <span className="inline-flex items-center gap-1.5 text-sm font-black text-lime-300">
                <Check className="h-4 w-4" aria-hidden /> Ready, waiting for the others
              </span>
            ) : (
              <button type="button" disabled={busy || !peek} onClick={() => run({ op: "act", kind: "ready" })} className={btn}>
                Got it, I&apos;m ready
              </button>
            )}
          </div>
          {!peek && !v.myReady ? <p className="mt-2 text-xs text-white/60">Tap the card to see it first. Keep your screen hidden.</p> : null}
          {v.isHost ? (
            <button type="button" disabled={busy} onClick={() => host("next")} className={`${ghost} mt-4`}>
              <SkipForward className="h-4 w-4" aria-hidden /> Start clues now
            </button>
          ) : null}
        </div>
      ) : null}

      {v.phase === "clues" ? (
        <div className="mt-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-black text-white/80">
              Round {v.turn?.round ?? v.setup.rounds} of {v.setup.rounds}
            </p>
            {v.turn ? <Countdown endsAt={v.turn.endsAt} total={v.setup.turnSec} /> : null}
          </div>
          <ClueList v={v} />
          {v.turn && v.turn.i === v.me.i ? (
            <div className="mt-4 rounded-2xl border-2 border-lime-300 bg-lime-300/10 p-4">
              <p className="font-black text-lime-300">Your turn: give one clue</p>
              <p className="mt-0.5 text-xs text-white/70">
                {v.me.imposter ? "You don't know the word. Blend in." : "Prove you know the word without giving it away."}
              </p>
              <form
                className="mt-3 flex gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  const t = clue.trim();
                  if (t) void run({ op: "act", kind: "clue", text: t });
                }}
              >
                <input value={clue} onChange={(e) => setClue(e.target.value)} maxLength={40} placeholder="Your clue" aria-label="Your clue" className={input} autoFocus />
                <button type="submit" disabled={busy || !clue.trim()} className={`${btn} shrink-0 px-4`} aria-label="Send clue">
                  <Send className="h-4 w-4" aria-hidden />
                </button>
              </form>
            </div>
          ) : v.turn ? (
            <p className="mt-4 rounded-2xl bg-white/5 px-4 py-3 text-sm font-bold text-white/80">
              Waiting for <span className="text-white">{v.turn.name}</span> to give a clue…
            </p>
          ) : null}
          <WordReminder v={v} peek={peek} setPeek={setPeek} />
          {v.isHost && v.turn ? (
            <button type="button" disabled={busy} onClick={() => host("next")} className={`${ghost} mt-4`}>
              <SkipForward className="h-4 w-4" aria-hidden /> Skip {v.turn.name}&apos;s turn
            </button>
          ) : null}
        </div>
      ) : null}

      {v.phase === "vote" ? (
        <div className="mt-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl font-black">Who&apos;s the imposter?</h2>
            <Countdown endsAt={v.voteEndsAt} total={60} />
          </div>
          <p className="mt-1 text-sm text-white/70">
            {v.imposterCount > 1 ? `There are ${v.imposterCount} imposters. ` : ""}Vote for one player. {v.voted}/{v.players.length} have voted.
          </p>
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {v.players
              .filter((p) => p.i !== v.me.i)
              .map((p) => (
                <button
                  key={p.i}
                  type="button"
                  disabled={busy}
                  onClick={() => run({ op: "act", kind: "vote", target: p.i })}
                  aria-pressed={v.myVote === p.i}
                  className={`rounded-2xl border-2 px-3 py-3 text-left font-black transition-colors ${
                    v.myVote === p.i ? "border-lime-300 bg-lime-300 text-slate-900" : "border-white/15 bg-white/5 text-white hover:border-white/40"
                  }`}
                >
                  {p.name}
                </button>
              ))}
          </div>
          <details className="mt-4 rounded-2xl bg-white/5 px-4 py-3">
            <summary className="cursor-pointer text-sm font-black text-white/80">Read the clues again</summary>
            <ClueList v={v} />
          </details>
          {v.isHost ? (
            <button type="button" disabled={busy} onClick={() => host("next")} className={`${ghost} mt-4`}>
              <SkipForward className="h-4 w-4" aria-hidden /> Close the vote now
            </button>
          ) : null}
        </div>
      ) : null}

      {v.phase === "guess" ? (
        <div className="mt-6 text-center">
          <p className="text-5xl">🎯</p>
          <h2 className="mt-2 text-2xl font-black">
            {v.out !== null ? v.players[v.out]?.name : "The imposter"} was the imposter!
          </h2>
          {v.out === v.me.i ? (
            <div className="mx-auto mt-4 max-w-sm">
              <p className="text-sm text-white/80">You got caught, but you can still win. Guess the secret word:</p>
              <form
                className="mt-3 flex gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  const t = guess.trim();
                  if (t) void run({ op: "act", kind: "guess", text: t });
                }}
              >
                <input value={guess} onChange={(e) => setGuess(e.target.value)} maxLength={40} placeholder="The word is…" aria-label="Your guess" className={input} autoFocus />
                <button type="submit" disabled={busy || !guess.trim()} className={`${btn} shrink-0 px-4`}>
                  Guess
                </button>
              </form>
              {v.me.hint ? <p className="mt-2 text-xs text-white/60">Hint: {v.me.hint}</p> : null}
            </div>
          ) : (
            <p className="mt-2 text-sm text-white/70">They get one guess at the secret word. Get it right and they still win.</p>
          )}
          {v.isHost && v.out !== v.me.i ? (
            <button type="button" disabled={busy} onClick={() => host("next")} className={`${ghost} mt-5`}>
              <SkipForward className="h-4 w-4" aria-hidden /> Skip the guess
            </button>
          ) : null}
        </div>
      ) : null}

      {v.phase === "end" ? <EndScreen v={v} /> : null}

      {v.phase === "end" ? (
        <>
          <h3 className="mt-6 text-sm font-black uppercase tracking-[0.15em] text-white/60">Scores</h3>
          {scoreboard}
          {v.isHost ? (
            <div className="mt-5 flex flex-wrap gap-2">
              <button type="button" disabled={busy} onClick={() => host("again")} className={btn}>
                Next round, new word
              </button>
              <button type="button" disabled={busy} onClick={() => host("lobby")} className={ghost}>
                Back to the lobby
              </button>
            </div>
          ) : (
            <p className="mt-4 text-sm text-white/70">Waiting for {v.hostName} to start the next round…</p>
          )}
        </>
      ) : null}

      {v.waiting.length && v.phase !== "lobby" ? (
        <p className="mt-4 text-xs text-white/60">Joining next round: {v.waiting.join(", ")}</p>
      ) : null}
      {note ? <p className="mt-3 text-sm font-bold text-rose-300">{note}</p> : null}
    </div>
  );
}

function SecretCard({ v, peek, setPeek }: { v: View; peek: boolean; setPeek: (b: boolean) => void }) {
  return (
    <button
      type="button"
      onClick={() => setPeek(!peek)}
      className={`relative grid min-h-[13rem] w-full place-items-center rounded-3xl border-4 p-6 text-center transition-colors ${
        !peek ? "border-white/20 bg-gradient-to-br from-violet-700 to-indigo-900" : v.me.imposter ? "border-rose-400 bg-rose-950/80" : "border-lime-300 bg-emerald-950/80"
      }`}
      aria-label={peek ? "Hide my card" : "Show my card"}
    >
      {!peek ? (
        <span>
          <span className="block text-5xl">🕵️</span>
          <span className="mt-3 block text-xl font-black">Tap to see your card</span>
          <span className="mt-1 block text-sm text-white/70">Make sure nobody is looking</span>
        </span>
      ) : v.me.imposter ? (
        <span>
          <span className="block text-5xl">🤫</span>
          <span className="mt-2 block text-3xl font-black text-rose-300">You&apos;re the imposter</span>
          <span className="mt-2 block text-sm text-white/80">Everyone else has the secret word. Blend in and don&apos;t get caught.</span>
          {v.me.hint ? (
            <span className="mt-3 inline-block rounded-full bg-white/10 px-3 py-1 text-sm font-bold">Hint: the category is {v.me.hint}</span>
          ) : null}
          {v.imposterCount > 1 ? <span className="mt-2 block text-xs text-white/60">There are {v.imposterCount} imposters this round.</span> : null}
        </span>
      ) : (
        <span>
          <span className="block text-sm font-black uppercase tracking-[0.2em] text-lime-300">The secret word is</span>
          <span className="mt-2 block text-4xl font-black sm:text-5xl">{v.me.word}</span>
          <span className="mt-3 block text-sm text-white/70">
            {v.imposterCount > 1 ? `${v.imposterCount} players don't know it.` : "One player doesn't know it."} Find them.
          </span>
        </span>
      )}
      <span className="absolute bottom-3 right-4 text-white/50">{peek ? <EyeOff className="h-4 w-4" aria-hidden /> : <Eye className="h-4 w-4" aria-hidden />}</span>
    </button>
  );
}

function WordReminder({ v, peek, setPeek }: { v: View; peek: boolean; setPeek: (b: boolean) => void }) {
  return (
    <button type="button" onClick={() => setPeek(!peek)} className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-white/60 hover:text-white">
      {peek ? <EyeOff className="h-3.5 w-3.5" aria-hidden /> : <Eye className="h-3.5 w-3.5" aria-hidden />}
      {peek ? (v.me.imposter ? `You're the imposter${v.me.hint ? ` (hint: ${v.me.hint})` : ""}` : `Your word: ${v.me.word}`) : "Peek at my card"}
    </button>
  );
}

function ClueList({ v }: { v: View }) {
  if (!v.clues.length) return <p className="mt-3 text-sm text-white/60">No clues yet.</p>;
  const n = v.players.length;
  const rounds = Array.from({ length: Math.ceil(v.clues.length / n) }, (_, r) => v.clues.slice(r * n, r * n + n));
  return (
    <div className="mt-3 flex flex-col gap-3">
      {rounds.map((list, r) => (
        <div key={r}>
          {rounds.length > 1 || v.setup.rounds > 1 ? <p className="text-[11px] font-black uppercase tracking-[0.15em] text-white/50">Round {r + 1}</p> : null}
          <ul className="mt-1 flex flex-wrap gap-2">
            {list.map((c, k) => (
              <li key={k} className="rounded-2xl bg-white/10 px-3 py-2 text-sm">
                <span className="font-black text-lime-300">{c.name}:</span>{" "}
                {c.skipped ? <span className="italic text-white/50">skipped</span> : <span className="font-bold">{c.text}</span>}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function EndScreen({ v }: { v: View }) {
  const imps = v.players.filter((p) => p.imposter).map((p) => p.name);
  const groupWon = v.winner === "group";
  const meWon = v.me.imposter ? !groupWon : groupWon;
  let why = "";
  if (v.out === null) why = v.tie ? "The vote was a tie, so the imposter slipped away." : "Nobody voted, so the imposter slipped away.";
  else if (!imps.includes(v.players[v.out]?.name ?? "")) why = `The group voted out ${v.players[v.out]?.name}, who wasn't the imposter.`;
  else if (v.guessRight) why = `Caught, but guessed the word: "${v.guess}".`;
  else why = v.guess ? `Caught, and the guess "${v.guess}" was wrong.` : "Caught, with no correct guess.";
  return (
    <div className="mt-6 text-center">
      <p className="text-6xl">{groupWon ? "🎉" : "🕵️"}</p>
      <h2 className={`mt-2 text-3xl font-black ${meWon ? "text-lime-300" : "text-rose-300"}`}>{groupWon ? "The group wins!" : imps.length > 1 ? "The imposters win!" : "The imposter wins!"}</h2>
      <p className="mt-2 text-white/80">{why}</p>
      <div className="mx-auto mt-4 grid max-w-md gap-2 sm:grid-cols-2">
        <div className="rounded-2xl bg-white/5 p-3">
          <p className="text-xs font-black uppercase tracking-[0.15em] text-white/50">The word</p>
          <p className="mt-1 text-xl font-black">{v.word}</p>
          {v.categoryLabel ? <p className="text-xs text-white/60">{v.categoryLabel}</p> : null}
        </div>
        <div className="rounded-2xl bg-white/5 p-3">
          <p className="text-xs font-black uppercase tracking-[0.15em] text-white/50">{imps.length > 1 ? "Imposters" : "Imposter"}</p>
          <p className="mt-1 text-xl font-black text-rose-300">{imps.join(", ")}</p>
        </div>
      </div>
      {v.tally ? (
        <p className="mt-3 text-xs text-white/60">
          Votes:{" "}
          {v.players
            .map((p) => ({ p, n: v.tally?.[p.i] ?? 0 }))
            .filter((x) => x.n > 0)
            .sort((a, z) => z.n - a.n)
            .map((x) => `${x.p.name} ${x.n}`)
            .join(" · ") || "none"}
        </p>
      ) : null}
      <p className="mt-2 text-xs text-white/50">Group win: +1 for everyone who knew the word. Imposter win: +2 for each imposter.</p>
    </div>
  );
}

function Lobby({
  v,
  busy,
  onSetup,
  onStart,
}: {
  v: View;
  busy: boolean;
  onSetup: (s: ImpSetup) => void;
  onStart: (s: ImpSetup) => void;
}) {
  const [setup, setSetup] = useState<ImpSetup>(v.setup);
  const touched = useRef(false);
  useEffect(() => {
    if (!touched.current) setSetup(v.setup);
  }, [v.setup]);
  const change = (patch: Partial<ImpSetup>) => {
    touched.current = true;
    const next = { ...setup, ...patch };
    setSetup(next);
    onSetup(next);
  };
  const s = v.isHost ? setup : v.setup;
  const n = v.players.length;
  const auto = n <= 7 ? 1 : n <= 12 ? 2 : 3;
  const chip = (on: boolean) =>
    `rounded-full border-2 px-3 py-1.5 text-sm font-black transition-colors ${on ? "border-lime-300 bg-lime-300 text-slate-900" : "border-white/15 bg-white/5 text-white hover:border-white/40"} disabled:cursor-default`;
  const allCats = s.categories.length === 0;

  return (
    <div className="mt-6">
      <h2 className="flex items-center gap-2 text-lg font-black">
        <Users className="h-5 w-5 text-lime-300" aria-hidden /> Players ({n}/20)
      </h2>
      <ul className="mt-2 flex flex-wrap gap-2">
        {v.players.map((p, i) => (
          <li key={i} className={`rounded-full px-3 py-1.5 text-sm font-bold ${p.name === v.me.name ? "bg-lime-300 text-slate-900" : "bg-white/10"}`}>
            {i === 0 ? <Crown className="mr-1 inline h-3.5 w-3.5" aria-label="Host" /> : null}
            {p.name}
          </li>
        ))}
      </ul>
      {n < 3 ? <p className="mt-2 text-sm text-white/70">Waiting for at least 3 players. Share the code or the invite link.</p> : null}

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <fieldset>
          <legend className="text-xs font-black uppercase tracking-[0.15em] text-white/60">Imposters</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {[0, 1, 2, 3].map((k) => (
              <button key={k} type="button" disabled={!v.isHost} onClick={() => change({ imposters: k })} className={chip(s.imposters === k)}>
                {k === 0 ? `Auto (${auto})` : k}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="text-xs font-black uppercase tracking-[0.15em] text-white/60">Clue rounds</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {[1, 2, 3].map((k) => (
              <button key={k} type="button" disabled={!v.isHost} onClick={() => change({ rounds: k })} className={chip(s.rounds === k)}>
                {k}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="text-xs font-black uppercase tracking-[0.15em] text-white/60">Time per clue</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {[0, 20, 30, 45, 60].map((k) => (
              <button key={k} type="button" disabled={!v.isHost} onClick={() => change({ turnSec: k })} className={chip(s.turnSec === k)}>
                {k === 0 ? "No timer" : `${k}s`}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="text-xs font-black uppercase tracking-[0.15em] text-white/60">Hint for the imposter</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            <button type="button" disabled={!v.isHost} onClick={() => change({ hint: true })} className={chip(s.hint)}>
              Show category
            </button>
            <button type="button" disabled={!v.isHost} onClick={() => change({ hint: false })} className={chip(!s.hint)}>
              No hint
            </button>
          </div>
        </fieldset>
      </div>

      <fieldset className="mt-5">
        <legend className="text-xs font-black uppercase tracking-[0.15em] text-white/60">Word categories</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          <button type="button" disabled={!v.isHost} onClick={() => change({ categories: [] })} className={chip(allCats)}>
            🎲 All
          </button>
          {IMPOSTER_CATEGORIES.map((c) => {
            const on = s.categories.includes(c.id);
            return (
              <button
                key={c.id}
                type="button"
                disabled={!v.isHost}
                onClick={() => change({ categories: on ? s.categories.filter((x) => x !== c.id) : [...s.categories, c.id] })}
                className={chip(on)}
              >
                {c.emoji} {c.label}
              </button>
            );
          })}
        </div>
      </fieldset>

      {v.isHost ? (
        <button type="button" disabled={busy || n < 3} onClick={() => onStart(setup)} className={`${btn} mt-6 w-full sm:w-auto`}>
          {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : null}
          Deal the cards ({n} players)
        </button>
      ) : (
        <p className="mt-6 rounded-2xl bg-white/5 px-4 py-3 text-sm font-bold text-white/80">Waiting for {v.hostName} to start the game…</p>
      )}
    </div>
  );
}
