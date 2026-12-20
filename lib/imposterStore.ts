/* Server-only: online imposter rooms. Stored in the party_boards tables
 * (kind 'imposter'), the same way as Werewolf rooms: the room row holds the
 * game state (secret word and imposters included) in `result`, and players
 * only ever append rows to party_board_entries (joins, ready taps, clues,
 * votes, the imposter's guess). Every phase change is worked out from those
 * rows the same way whoever triggers it, so it doesn't matter which phone's
 * request moves the game on. Each phone gets a view with only what its own
 * player may know. */

import { boardDb as db, randomId, type BoardRow, type EntryRow } from "./boardStore";
import { categoryById, IMPOSTER_CATEGORIES, IMPOSTER_CATEGORY_IDS, sameWord } from "./imposterWords";

export const IMP_MIN_PLAYERS = 3;
export const IMP_MAX_PLAYERS = 20;

export type ImpPhase = "lobby" | "reveal" | "clues" | "vote" | "guess" | "end";
export type ImpWinner = "group" | "imposter";

export interface ImpSetup {
  /** 0 = automatic for the group size. */
  imposters: number;
  hint: boolean;
  /** Empty = every category. */
  categories: string[];
  /** Clue rounds before the vote. */
  rounds: number;
  /** Seconds per clue turn, 0 = no timer. */
  turnSec: number;
}

interface ImpState {
  phase: Exclude<ImpPhase, "lobby">;
  game: number;
  /** Bumps on every phase change; ready/clue/vote/guess rows are tied to it. */
  seq: number;
  /** When the current phase started (ISO). */
  at: string;
  setup: ImpSetup;
  order: string[];
  names: string[];
  imposters: number[];
  word: string;
  category: string;
  starter: number;
  /** Seq of the clue phase, so clues stay readable during vote and after. */
  clueSeq: number;
  tally?: number[];
  out?: number | null;
  tie?: boolean;
  guess?: string | null;
  guessRight?: boolean;
  winner?: ImpWinner | null;
  scores: Record<string, number>;
  used: string[];
}

export interface ImpClue {
  i: number;
  name: string;
  text: string;
  skipped: boolean;
}

export interface ImpView {
  code: string;
  phase: ImpPhase;
  game: number;
  isHost: boolean;
  hostName: string;
  setup: ImpSetup;
  /** Lobby: everyone who has joined. In a game: the players dealt in. */
  players: { i: number; name: string; score: number; imposter?: boolean }[];
  /** Joined after the deal; they play from the next game. */
  waiting: string[];
  me: {
    joined: boolean;
    inGame: boolean;
    i: number | null;
    name: string | null;
    imposter: boolean;
    word: string | null;
    hint: string | null;
  };
  imposterCount: number;
  ready: number;
  myReady: boolean;
  clues: ImpClue[];
  turn: { k: number; total: number; round: number; i: number; name: string; endsAt: string | null } | null;
  voted: number;
  myVote: number | null;
  voteEndsAt: string | null;
  tally: number[] | null;
  out: number | null;
  tie: boolean;
  guess: string | null;
  guessRight: boolean;
  word: string | null;
  categoryLabel: string | null;
  winner: ImpWinner | null;
}

const LIFETIME_MS = 2 * 86_400_000;
const CODE_RE = /^[a-z0-9]{6}$/;
const VOTE_SEC = 60;
const GRACE_MS = 2500;

const str = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "");
const validPid = (v: unknown): v is string => typeof v === "string" && /^[A-Za-z0-9_-]{12,40}$/.test(v);

export function fixImpSetup(raw: Partial<ImpSetup> | undefined, players: number): ImpSetup {
  const r = raw ?? {};
  const maxImp = Math.max(1, Math.floor((players - 1) / 2));
  const imposters = Number.isInteger(r.imposters) ? Math.min(Math.max(r.imposters as number, 0), Math.min(3, maxImp)) : 0;
  const categories = Array.isArray(r.categories)
    ? r.categories.filter((c): c is string => typeof c === "string" && IMPOSTER_CATEGORY_IDS.includes(c)).slice(0, IMPOSTER_CATEGORY_IDS.length)
    : [];
  const rounds = Number.isInteger(r.rounds) ? Math.min(Math.max(r.rounds as number, 1), 3) : 2;
  const turnSec = [0, 20, 30, 45, 60].includes(r.turnSec as number) ? (r.turnSec as number) : 30;
  return { imposters, hint: r.hint !== false, categories, rounds, turnSec };
}

export function autoImposters(players: number): number {
  return players <= 7 ? 1 : players <= 12 ? 2 : 3;
}

function pick<T>(list: T[]): T {
  return list[Math.floor(Math.random() * list.length)];
}

function shuffle<T>(list: T[]): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

async function room(code: string): Promise<BoardRow | null> {
  const c = code.toLowerCase();
  if (!CODE_RE.test(c)) return null;
  const b = await db.getBoard(c);
  if (!b || b.kind !== "imposter" || new Date(b.expires_at).getTime() < Date.now()) return null;
  return b;
}

/** The game state, or null while the room is in the lobby (the lobby keeps
 * only its settings in `result`). */
function stateOf(b: BoardRow): ImpState | null {
  const r = b.result as Record<string, unknown> | null;
  return r && typeof r.phase === "string" ? (r as unknown as ImpState) : null;
}
const lobbySetup = (b: BoardRow) => (b.config as { setup?: Partial<ImpSetup> }).setup;

/** Joined players in join order (latest name wins), capped. */
function joins(entries: EntryRow[]): { pid: string; name: string }[] {
  const map = new Map<string, string>();
  for (const e of entries) {
    const p = e.payload as { t?: string; pid?: string };
    if (p?.t === "join" && validPid(p.pid)) {
      if (!map.has(p.pid) && map.size >= IMP_MAX_PLAYERS) continue;
      map.set(p.pid, e.name);
    }
  }
  return Array.from(map, ([pid, name]) => ({ pid, name }));
}

const turnPlayer = (st: ImpState, k: number) => (st.starter + k) % st.order.length;
const totalTurns = (st: ImpState) => st.setup.rounds * st.order.length;

/** Accepted clues of the clue phase, in turn order: only the first row for
 * each turn counts, and only from the player whose turn it was. */
function clueRows(st: ImpState, entries: EntryRow[]): { text: string; skipped: boolean; at: string }[] {
  const out: { text: string; skipped: boolean; at: string }[] = [];
  const total = totalTurns(st);
  for (const e of entries) {
    const p = e.payload as { t?: string; pid?: string; seq?: number; k?: number; text?: string; skip?: boolean };
    if (p?.t !== "clue" || p.seq !== st.clueSeq || p.k !== out.length || out.length >= total) continue;
    if (p.pid !== st.order[turnPlayer(st, out.length)]) continue;
    out.push({ text: p.skip ? "" : str(p.text, 40), skipped: Boolean(p.skip), at: e.created_at });
  }
  return out;
}

function latest(entries: EntryRow[], t: string, seq: number): Map<string, Record<string, unknown>> {
  const m = new Map<string, Record<string, unknown>>();
  for (const e of entries) {
    const p = e.payload as { t?: string; pid?: string; seq?: number };
    if (p?.t === t && p.seq === seq && validPid(p.pid)) m.set(p.pid, p as Record<string, unknown>);
  }
  return m;
}

function votesOf(st: ImpState, entries: EntryRow[]): Map<string, number> {
  const m = new Map<string, number>();
  for (const [pid, p] of Array.from(latest(entries, "vote", st.seq))) {
    const me = st.order.indexOf(pid);
    const target = p.target;
    if (me >= 0 && Number.isInteger(target) && (target as number) >= 0 && (target as number) < st.order.length && target !== me) {
      m.set(pid, target as number);
    }
  }
  return m;
}

function deal(people: { pid: string; name: string }[], setup: ImpSetup, prev: ImpState | null): ImpState {
  const n = people.length;
  const cats = setup.categories.length ? setup.categories : IMPOSTER_CATEGORY_IDS;
  const used = prev?.used ?? [];
  const pool = cats.flatMap((id) => (categoryById(id)?.words ?? []).map((w) => ({ w, id })));
  const fresh = pool.filter((x) => !used.includes(x.w));
  const choice = pick(fresh.length ? fresh : pool);
  const count = Math.min(setup.imposters || autoImposters(n), Math.max(1, Math.floor((n - 1) / 2)));
  const imposters = shuffle(people.map((_, i) => i)).slice(0, count).sort((a, z) => a - z);
  const civilians = people.map((_, i) => i).filter((i) => !imposters.includes(i));
  const scores: Record<string, number> = {};
  for (const p of people) scores[p.pid] = prev?.scores[p.pid] ?? 0;
  const seq = (prev?.seq ?? 0) + 1;
  return {
    phase: "reveal",
    game: (prev?.game ?? 0) + 1,
    seq,
    at: new Date().toISOString(),
    setup,
    order: people.map((p) => p.pid),
    names: people.map((p) => p.name),
    imposters,
    word: choice.w,
    category: choice.id,
    // A civilian always opens the clues: going first as the imposter is
    // close to impossible.
    starter: pick(civilians),
    clueSeq: seq + 1,
    scores,
    used: fresh.length ? [...used, choice.w] : [choice.w],
  };
}

function enter(st: ImpState, phase: ImpState["phase"], patch: Partial<ImpState> = {}): ImpState {
  return { ...st, ...patch, phase, seq: st.seq + 1, at: new Date().toISOString() };
}

function finish(st: ImpState, winner: ImpWinner, patch: Partial<ImpState> = {}): ImpState {
  const scores = { ...st.scores };
  st.order.forEach((pid, i) => {
    const imp = st.imposters.includes(i);
    if (winner === "group" && !imp) scores[pid] = (scores[pid] ?? 0) + 1;
    if (winner === "imposter" && imp) scores[pid] = (scores[pid] ?? 0) + 2;
  });
  return enter(st, "end", { ...patch, winner, scores });
}

function resolveVote(st: ImpState, votes: Map<string, number>): ImpState {
  const tally = st.order.map(() => 0);
  for (const t of Array.from(votes.values())) tally[t] += 1;
  const top = Math.max(0, ...tally);
  const leaders = tally.flatMap((v, i) => (v === top && top > 0 ? [i] : []));
  const out = leaders.length === 1 ? leaders[0] : null;
  const tie = leaders.length > 1 || top === 0;
  if (out !== null && st.imposters.includes(out)) return enter(st, "guess", { tally, out, tie: false, guess: null });
  return finish(st, "imposter", { tally, out, tie });
}

/** Moves the game on when the current phase is complete or its timer ran
 * out. Pure function of the state and the rows, so two phones triggering it
 * at once land on the same result. */
function settle(st: ImpState, entries: EntryRow[], now: number): { next: ImpState | null; skip: number | null } {
  const since = now - new Date(st.at).getTime();
  if (st.phase === "reveal") {
    const ready = latest(entries, "ready", st.seq);
    const all = st.order.every((p) => ready.has(p));
    if (all) return { next: enter(st, "clues", { clueSeq: st.seq + 1 }), skip: null };
  } else if (st.phase === "clues") {
    const rows = clueRows(st, entries);
    if (rows.length >= totalTurns(st)) return { next: enter(st, "vote"), skip: null };
    if (st.setup.turnSec > 0) {
      const startedAt = rows.length ? new Date(rows[rows.length - 1].at).getTime() : new Date(st.at).getTime();
      if (now - startedAt > st.setup.turnSec * 1000 + GRACE_MS) return { next: null, skip: rows.length };
    }
  } else if (st.phase === "vote") {
    const votes = votesOf(st, entries);
    if (votes.size >= st.order.length || since > VOTE_SEC * 1000 + GRACE_MS) return { next: resolveVote(st, votes), skip: null };
  } else if (st.phase === "guess") {
    const g = st.out != null ? latest(entries, "guess", st.seq).get(st.order[st.out]) : undefined;
    if (g) {
      const text = str(g.text, 40);
      const right = sameWord(text, st.word);
      return { next: finish(st, right ? "imposter" : "group", { guess: text, guessRight: right }), skip: null };
    }
    if (since > 60_000 + GRACE_MS) return { next: finish(st, "group", { guess: null, guessRight: false }), skip: null };
  }
  return { next: null, skip: null };
}

async function addSkip(b: BoardRow, st: ImpState, k: number) {
  const i = turnPlayer(st, k);
  await db.addEntry({
    board_id: b.id,
    name: st.names[i],
    payload: { t: "clue", pid: st.order[i], seq: st.clueSeq, k, skip: true },
    score: null,
    created_at: new Date().toISOString(),
  });
}

/* ------------------------------------------------------------------ */

export async function createImposterRoom(input: { pid: unknown; name: unknown }): Promise<{ code: string; hostToken: string } | null> {
  if (!validPid(input.pid)) return null;
  const name = str(input.name, 16) || "Host";
  const now = new Date();
  let code = randomId(6);
  for (let k = 0; k < 4 && (await db.getBoard(code)); k++) code = randomId(6);
  const hostToken = randomId(24);
  await db.insertBoard({
    id: code,
    kind: "imposter",
    owner_token: hostToken,
    title: name,
    config: { setup: fixImpSetup(undefined, IMP_MAX_PLAYERS) },
    result: null,
    created_at: now.toISOString(),
    expires_at: new Date(now.getTime() + LIFETIME_MS).toISOString(),
  });
  await db.addEntry({ board_id: code, name, payload: { t: "join", pid: input.pid }, score: null, created_at: now.toISOString() });
  return { code, hostToken };
}

export async function joinImposterRoom(code: string, pid: unknown, nameRaw: unknown): Promise<"ok" | "missing" | "full" | "bad"> {
  const b = await room(code);
  if (!b) return "missing";
  if (!validPid(pid)) return "bad";
  const name = str(nameRaw, 16);
  if (!name) return "bad";
  const list = joins(await db.entries(b.id, 3000));
  if (!list.some((j) => j.pid === pid) && list.length >= IMP_MAX_PLAYERS) return "full";
  await db.addEntry({ board_id: b.id, name, payload: { t: "join", pid }, score: null, created_at: new Date().toISOString() });
  return "ok";
}

/** A player's move: "ready" (seen my card), "clue" { text }, "vote"
 * { target }, "guess" { text }. */
export async function imposterAct(code: string, pid: unknown, kind: unknown, body: Record<string, unknown>): Promise<boolean> {
  const b = await room(code);
  const st = b && stateOf(b);
  if (!b || !st || !validPid(pid)) return false;
  const me = st.order.indexOf(pid);
  if (me < 0) return false;
  const base = { board_id: b.id, name: st.names[me], score: null, created_at: new Date().toISOString() };

  if (kind === "ready" && st.phase === "reveal") {
    await db.addEntry({ ...base, payload: { t: "ready", pid, seq: st.seq } });
    return true;
  }
  if (kind === "clue" && st.phase === "clues") {
    const text = str(body.text, 40);
    if (!text) return false;
    const k = clueRows(st, await db.entries(b.id, 3000)).length;
    if (k >= totalTurns(st) || st.order[turnPlayer(st, k)] !== pid) return false;
    await db.addEntry({ ...base, payload: { t: "clue", pid, seq: st.clueSeq, k, text } });
    return true;
  }
  if (kind === "vote" && st.phase === "vote") {
    const target = Number(body.target);
    if (!Number.isInteger(target) || target < 0 || target >= st.order.length || target === me) return false;
    await db.addEntry({ ...base, payload: { t: "vote", pid, seq: st.seq, target } });
    return true;
  }
  if (kind === "guess" && st.phase === "guess" && st.out === me) {
    const text = str(body.text, 40);
    if (!text) return false;
    await db.addEntry({ ...base, payload: { t: "guess", pid, seq: st.seq, text } });
    return true;
  }
  return false;
}

/** Host controls: "setup" (lobby settings), "start", "next" (skip waiting:
 * skip the current clue turn, close the vote, end the guess), "again",
 * "lobby". `expect` guards double taps. */
export async function imposterHost(
  code: string,
  token: unknown,
  action: unknown,
  expect: unknown,
  setupRaw: unknown,
): Promise<"ok" | "forbidden" | "stale" | "few" | "missing"> {
  const b = await room(code);
  if (!b) return "missing";
  if (typeof token !== "string" || token !== b.owner_token) return "forbidden";
  const st = stateOf(b);
  const phase: ImpPhase = st?.phase ?? "lobby";
  if (typeof expect === "string" && expect !== phase) return "stale";
  const entries = await db.entries(b.id, 3000);

  if (action === "setup") {
    if (st) return "stale";
    await saveLobby(b, fixImpSetup(setupRaw as Partial<ImpSetup>, IMP_MAX_PLAYERS));
    return "ok";
  }
  if (action === "lobby") {
    await saveLobby(b, st?.setup ?? lobbySettings(b));
    return "ok";
  }
  if (action === "start" || action === "again") {
    const people = joins(entries);
    if (people.length < IMP_MIN_PLAYERS) return "few";
    const setup = fixImpSetup((setupRaw as Partial<ImpSetup>) ?? st?.setup ?? lobbySettings(b), people.length);
    await db.setResult(b.id, deal(people, setup, st) as unknown as Record<string, string>);
    return "ok";
  }
  if (action !== "next" || !st) return "stale";
  if (st.phase === "reveal") {
    await db.setResult(b.id, enter(st, "clues", { clueSeq: st.seq + 1 }) as unknown as Record<string, string>);
  } else if (st.phase === "clues") {
    const k = clueRows(st, entries).length;
    if (k < totalTurns(st)) await addSkip(b, st, k);
  } else if (st.phase === "vote") {
    await db.setResult(b.id, resolveVote(st, votesOf(st, entries)) as unknown as Record<string, string>);
  } else if (st.phase === "guess") {
    await db.setResult(b.id, finish(st, "group", { guess: null, guessRight: false }) as unknown as Record<string, string>);
  } else return "stale";
  return "ok";
}

/** Back to the lobby with these settings (boardDb can't update config, so
 * lobby settings ride in `result` until the next deal replaces it). */
async function saveLobby(b: BoardRow, setup: ImpSetup) {
  await db.setResult(b.id, { lobby: JSON.stringify(setup) });
}

function lobbySettings(b: BoardRow): ImpSetup {
  const r = b.result as { lobby?: string } | null;
  if (r && typeof r.lobby === "string") {
    try {
      return fixImpSetup(JSON.parse(r.lobby), IMP_MAX_PLAYERS);
    } catch {
      /* fall through */
    }
  }
  return fixImpSetup(lobbySetup(b), IMP_MAX_PLAYERS);
}

export async function getImposterView(code: string, pidRaw: unknown, token: unknown): Promise<ImpView | null> {
  const b = await room(code);
  if (!b) return null;
  const pid = validPid(pidRaw) ? pidRaw : null;
  const isHost = typeof token === "string" && token === b.owner_token;
  let entries = await db.entries(b.id, 3000);
  const list = joins(entries);
  let st = stateOf(b);

  if (st) {
    const { next, skip } = settle(st, entries, Date.now());
    if (skip !== null) {
      await addSkip(b, st, skip);
      entries = await db.entries(b.id, 3000);
      const again = settle(st, entries, Date.now());
      if (again.next) {
        st = again.next;
        await db.setResult(b.id, st as unknown as Record<string, string>);
      }
    } else if (next) {
      st = next;
      await db.setResult(b.id, st as unknown as Record<string, string>);
    }
  }

  const hostName = b.title || list[0]?.name || "Host";
  const mineJoin = pid ? list.find((j) => j.pid === pid) : undefined;

  if (!st) {
    return {
      code: b.id,
      phase: "lobby",
      game: 0,
      isHost,
      hostName,
      setup: lobbySettings(b),
      players: list.map((j, i) => ({ i, name: j.name, score: 0 })),
      waiting: [],
      me: { joined: Boolean(mineJoin), inGame: false, i: null, name: mineJoin?.name ?? null, imposter: false, word: null, hint: null },
      imposterCount: autoImposters(list.length),
      ready: 0,
      myReady: false,
      clues: [],
      turn: null,
      voted: 0,
      myVote: null,
      voteEndsAt: null,
      tally: null,
      out: null,
      tie: false,
      guess: null,
      guessRight: false,
      word: null,
      categoryLabel: null,
      winner: null,
    };
  }

  const me = pid ? st.order.indexOf(pid) : -1;
  const imp = me >= 0 && st.imposters.includes(me);
  const ended = st.phase === "end";
  const cat = categoryById(st.category);
  const rows = clueRows(st, entries);
  const clues: ImpClue[] = rows.map((r, k) => {
    const i = turnPlayer(st!, k);
    return { i, name: st!.names[i], text: r.text, skipped: r.skipped };
  });
  let turn: ImpView["turn"] = null;
  if (st.phase === "clues" && rows.length < totalTurns(st)) {
    const k = rows.length;
    const i = turnPlayer(st, k);
    const startedAt = rows.length ? new Date(rows[rows.length - 1].at).getTime() : new Date(st.at).getTime();
    turn = {
      k,
      total: totalTurns(st),
      round: Math.floor(k / st.order.length) + 1,
      i,
      name: st.names[i],
      endsAt: st.setup.turnSec > 0 ? new Date(startedAt + st.setup.turnSec * 1000).toISOString() : null,
    };
  }
  const ready = latest(entries, "ready", st.seq);
  const votes = st.phase === "vote" ? votesOf(st, entries) : new Map<string, number>();
  const reveal = st.phase === "guess" || ended;

  return {
    code: b.id,
    phase: st.phase,
    game: st.game,
    isHost,
    hostName,
    setup: st.setup,
    players: st.names.map((name, i) => ({
      i,
      name,
      score: st!.scores[st!.order[i]] ?? 0,
      imposter: ended ? st!.imposters.includes(i) : st!.phase === "guess" && st!.out === i ? true : undefined,
    })),
    waiting: list.filter((j) => !st!.order.includes(j.pid)).map((j) => j.name),
    me: {
      joined: Boolean(mineJoin),
      inGame: me >= 0,
      i: me >= 0 ? me : null,
      name: me >= 0 ? st.names[me] : (mineJoin?.name ?? null),
      imposter: imp,
      word: me >= 0 && (!imp || ended) ? st.word : null,
      hint: imp && st.setup.hint && cat ? cat.label : null,
    },
    imposterCount: st.imposters.length,
    ready: st.phase === "reveal" ? st.order.filter((p) => ready.has(p)).length : 0,
    myReady: me >= 0 && ready.has(st.order[me]),
    clues,
    turn,
    voted: votes.size,
    myVote: me >= 0 ? (votes.get(st.order[me]) ?? null) : null,
    voteEndsAt: st.phase === "vote" ? new Date(new Date(st.at).getTime() + VOTE_SEC * 1000).toISOString() : null,
    tally: reveal ? (st.tally ?? null) : null,
    out: reveal ? (st.out ?? null) : null,
    tie: reveal ? Boolean(st.tie) : false,
    guess: ended ? (st.guess ?? null) : null,
    guessRight: ended ? Boolean(st.guessRight) : false,
    word: ended ? st.word : null,
    categoryLabel: ended && cat ? cat.label : null,
    winner: ended ? (st.winner ?? null) : null,
  };
}

export const IMPOSTER_CATEGORY_OPTIONS = IMPOSTER_CATEGORIES.map((c) => ({ id: c.id, label: c.label, emoji: c.emoji }));
