"use client";

import { useEffect, useMemo, useState } from "react";
import { Printer, RotateCcw, Shuffle, Trophy, Users } from "lucide-react";
import { track } from "@/lib/analytics";

const KEY = "offlimits:squares:v1";
const QUARTERS = ["Q1", "Half", "Q3", "Final"] as const;

interface Board {
  across: string;
  down: string;
  names: string[]; // 100 cells, row-major (row = down team digit)
  cols: number[] | null; // digits along the top
  rows: number[] | null; // digits down the side
  scores: { a: string; b: string }[]; // per quarter: a = across team, b = down team
}

const empty = (): Board => ({
  across: "Team A",
  down: "Team B",
  names: Array(100).fill(""),
  cols: null,
  rows: null,
  scores: QUARTERS.map(() => ({ a: "", b: "" })),
});

function shuffled(): number[] {
  const d = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
  for (let i = d.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [d[i], d[j]] = [d[j], d[i]];
  }
  return d;
}

/** Free Super Bowl squares board: 10x10 grid, names typed in or filled
 * randomly from a list, numbers drawn at random, quarter winners
 * highlighted from the score. Saved in this browser only, no account. */
export function SquaresBoard() {
  const [board, setBoard] = useState<Board>(empty);
  const [list, setList] = useState("");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setBoard({ ...empty(), ...JSON.parse(raw) });
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem(KEY, JSON.stringify(board));
  }, [board, loaded]);

  const set = (patch: Partial<Board>) => setBoard((b) => ({ ...b, ...patch }));

  const winners = useMemo(() => {
    if (!board.cols || !board.rows) return [];
    return board.scores.map((s, q) => {
      if (s.a === "" || s.b === "") return null;
      const c = board.cols!.indexOf(Number(s.a) % 10);
      const r = board.rows!.indexOf(Number(s.b) % 10);
      return { q, cell: r * 10 + c };
    });
  }, [board]);
  const winCells = new Map<number, string[]>();
  winners.forEach((w) => {
    if (w) winCells.set(w.cell, [...(winCells.get(w.cell) ?? []), QUARTERS[w.q]]);
  });

  const fillFromList = () => {
    const people = list
      .split(/[\n,]+/)
      .map((s) => s.trim())
      .filter(Boolean);
    if (!people.length) return;
    const openCells = board.names.map((n, i) => (n ? -1 : i)).filter((i) => i >= 0);
    for (let i = openCells.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [openCells[i], openCells[j]] = [openCells[j], openCells[i]];
    }
    const names = [...board.names];
    openCells.forEach((cell, i) => {
      names[cell] = people[i % people.length];
    });
    set({ names });
    track("squares_fill", { people: people.length });
  };

  const filled = board.names.filter(Boolean).length;
  const input =
    "w-full rounded-xl border-2 border-border bg-surface px-3 py-2 text-sm font-semibold text-foreground outline-none focus:border-accent";

  return (
    <section id="squares-board" className="mx-auto max-w-4xl scroll-mt-24 px-4 pt-6 sm:px-6">
      <div className="squares-print rounded-3xl border-2 border-border bg-surface/60 p-4 sm:p-6">
        <div className="grid gap-3 sm:grid-cols-2 print:hidden">
          <label className="text-xs font-extrabold uppercase tracking-wider text-muted">
            Team across the top
            <input className={`${input} mt-1`} value={board.across} maxLength={24} onChange={(e) => set({ across: e.target.value })} />
          </label>
          <label className="text-xs font-extrabold uppercase tracking-wider text-muted">
            Team down the side
            <input className={`${input} mt-1`} value={board.down} maxLength={24} onChange={(e) => set({ down: e.target.value })} />
          </label>
        </div>

        <div className="mt-4 print:hidden">
          <label className="text-xs font-extrabold uppercase tracking-wider text-muted" htmlFor="sq-names">
            <Users className="mr-1 inline h-3.5 w-3.5" aria-hidden />
            Names (one per line or comma separated)
          </label>
          <textarea
            id="sq-names"
            rows={3}
            className={`${input} mt-1`}
            placeholder={"Sam\nPriya\nAlex"}
            value={list}
            onChange={(e) => setList(e.target.value)}
          />
          <div className="mt-2 flex flex-wrap gap-2">
            <button type="button" onClick={fillFromList} className="btn-primary">
              <Users className="h-4 w-4" aria-hidden /> Fill empty squares
            </button>
            <button
              type="button"
              onClick={() => {
                set({ cols: shuffled(), rows: shuffled() });
                track("squares_draw");
              }}
              className="btn-ghost"
            >
              <Shuffle className="h-4 w-4" aria-hidden /> {board.cols ? "Redraw numbers" : "Draw numbers"}
            </button>
            <button type="button" onClick={() => { window.print(); track("squares_print"); }} className="btn-ghost">
              <Printer className="h-4 w-4" aria-hidden /> Print
            </button>
            <button
              type="button"
              onClick={() => setBoard(empty())}
              className="btn-ghost"
            >
              <RotateCcw className="h-4 w-4" aria-hidden /> Clear board
            </button>
          </div>
          <p className="mt-2 text-xs text-muted">
            {filled}/100 squares taken. Tap any square to type a name. Draw the numbers once every square is sold.
          </p>
        </div>

        <div className="mt-5 overflow-x-auto">
          <p className="pl-10 text-center text-sm font-extrabold text-accent sm:pl-12">{board.across || "Team A"} →</p>
          <div className="flex">
            <p className="flex w-6 shrink-0 items-center justify-center text-sm font-extrabold text-rose-400 [writing-mode:vertical-rl] rotate-180 sm:w-8">
              {board.down || "Team B"} →
            </p>
            <div className="grid min-w-[34rem] flex-1 grid-cols-[2rem_repeat(10,minmax(0,1fr))] gap-0.5 sm:grid-cols-[2.5rem_repeat(10,minmax(0,1fr))]">
              <div />
              {Array.from({ length: 10 }, (_, c) => (
                <div key={c} className="grid h-8 place-items-center rounded bg-accent/20 text-sm font-black text-accent">
                  {board.cols ? board.cols[c] : "?"}
                </div>
              ))}
              {Array.from({ length: 10 }, (_, r) => (
                <div key={r} className="contents">
                  <div className="grid place-items-center rounded bg-rose-500/20 text-sm font-black text-rose-400">
                    {board.rows ? board.rows[r] : "?"}
                  </div>
                  {Array.from({ length: 10 }, (_, c) => {
                    const i = r * 10 + c;
                    const win = winCells.get(i);
                    return (
                      <div
                        key={c}
                        className={`relative h-12 rounded border ${win ? "border-amber-400 bg-amber-400/25" : "border-border bg-background/60"}`}
                      >
                        <input
                          aria-label={`Square row ${r + 1} column ${c + 1}`}
                          value={board.names[i]}
                          maxLength={14}
                          onChange={(e) => {
                            const names = [...board.names];
                            names[i] = e.target.value;
                            set({ names });
                          }}
                          className="h-full w-full bg-transparent px-0.5 text-center text-[0.7rem] font-semibold leading-tight text-foreground outline-none focus:bg-accent/10"
                        />
                        {win ? (
                          <span className="pointer-events-none absolute -top-1.5 right-0 rounded bg-amber-400 px-1 text-[0.55rem] font-black text-slate-900">
                            {win.join(" ")}
                          </span>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-5 print:hidden">
          <p className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-muted">
            <Trophy className="h-3.5 w-3.5 text-amber-400" aria-hidden />
            Scores at the end of each quarter
          </p>
          <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {QUARTERS.map((q, qi) => (
              <div key={q} className="rounded-xl border border-border bg-background/50 p-2">
                <p className="text-xs font-black text-foreground">{q}</p>
                <div className="mt-1 flex gap-1">
                  {(["a", "b"] as const).map((side) => (
                    <input
                      key={side}
                      inputMode="numeric"
                      aria-label={`${q} score for ${side === "a" ? board.across : board.down}`}
                      placeholder={side === "a" ? board.across.slice(0, 6) || "A" : board.down.slice(0, 6) || "B"}
                      value={board.scores[qi][side]}
                      onChange={(e) => {
                        const v = e.target.value.replace(/\D/g, "").slice(0, 3);
                        const scores = board.scores.map((s, i) => (i === qi ? { ...s, [side]: v } : s));
                        set({ scores });
                      }}
                      className="w-1/2 rounded-lg border border-border bg-surface px-2 py-1 text-sm font-bold text-foreground outline-none focus:border-accent"
                    />
                  ))}
                </div>
                {winners[qi] ? (
                  <p className="mt-1 truncate text-xs font-bold text-amber-400">
                    Winner: {board.names[winners[qi]!.cell] || "empty square"}
                  </p>
                ) : null}
              </div>
            ))}
          </div>
          {!board.cols ? (
            <p className="mt-2 text-xs text-muted">Draw the numbers first, then type the scores to see who wins each quarter.</p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
