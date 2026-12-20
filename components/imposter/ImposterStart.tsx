"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2, Smartphone, Wifi } from "lucide-react";
import { track } from "@/lib/analytics";
import { IMPOSTER_WORD_COUNT, IMPOSTER_CATEGORIES } from "@/lib/imposterWords";
import { imposterPid, IMP_NAME_KEY, impHostKey } from "./ids";

/** Create or join an online imposter room, with a link to the
 * pass-the-phone version (Odd One Out). */
export function ImposterStart() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  useEffect(() => {
    try {
      setName(localStorage.getItem(IMP_NAME_KEY) ?? "");
    } catch {
      /* ignore */
    }
  }, []);

  async function create() {
    const n = name.trim().slice(0, 16);
    if (!n) return setErr("Add your name first.");
    setBusy(true);
    setErr("");
    try {
      localStorage.setItem(IMP_NAME_KEY, n);
      const res = await fetch("/api/imposter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pid: imposterPid(), name: n }),
      });
      const out = (await res.json()) as { code?: string; hostToken?: string };
      if (!res.ok || !out.code || !out.hostToken) throw new Error("create");
      localStorage.setItem(impHostKey(out.code), out.hostToken);
      track("imposter_room_create");
      router.push(`/imposter/${out.code}`);
    } catch {
      setErr("Couldn't create a room. Try again in a moment.");
      setBusy(false);
    }
  }

  function join() {
    const c = code.trim().toLowerCase().replace(/[^a-z0-9]/g, "");
    if (c.length !== 6) return setErr("Room codes are 6 characters.");
    router.push(`/imposter/${c}`);
  }

  const field =
    "mt-3 w-full rounded-2xl border-2 border-white/15 bg-white/10 px-4 py-3 font-bold text-white outline-none placeholder:text-white/40 focus:border-lime-300";

  return (
    <section id="play-online" className="mx-auto max-w-4xl scroll-mt-24 px-4 pt-6 sm:px-6">
      <div className="relative overflow-hidden rounded-[2rem] border-2 border-white/10 bg-gradient-to-br from-violet-800 via-indigo-900 to-slate-950 p-5 text-white sm:p-8">
        <div className="flex flex-wrap items-center gap-2 text-xs font-black uppercase tracking-[0.15em]">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-lime-300 px-3 py-1 text-slate-900">
            <Wifi className="h-3.5 w-3.5" aria-hidden /> Play online
          </span>
          <span className="text-white/70">
            3-20 players · {IMPOSTER_WORD_COUNT} words · {IMPOSTER_CATEGORIES.length} categories · free, no sign-up
          </span>
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="rounded-3xl bg-white/10 p-5">
            <h2 className="text-xl font-black">Host a room</h2>
            <p className="mt-1 text-sm text-white/70">
              Everyone joins on their own phone with a code. Pick the imposters, categories and timer, then deal.
            </p>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" aria-label="Your name" maxLength={16} className={field} />
            <button
              type="button"
              onClick={create}
              disabled={busy}
              className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-lime-300 py-3.5 font-black text-slate-900 shadow-[0_6px_0_#3f6212] transition-transform active:translate-y-1 active:shadow-[0_2px_0_#3f6212] disabled:opacity-60"
            >
              {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : null}
              Create a room
            </button>
          </div>
          <div className="rounded-3xl bg-white/10 p-5">
            <h2 className="text-xl font-black">Join a room</h2>
            <p className="mt-1 text-sm text-white/70">Got a code from the host? Enter it here, or open the invite link they sent.</p>
            <input
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase().slice(0, 6))}
              onKeyDown={(e) => e.key === "Enter" && join()}
              placeholder="ROOM CODE"
              aria-label="Room code"
              className={`${field} text-center font-mono text-xl tracking-[0.3em]`}
            />
            <button type="button" onClick={join} className="mt-3 w-full rounded-2xl bg-white/20 py-3.5 font-black text-white hover:bg-white/30">
              Join
            </button>
          </div>
        </div>
        {err ? <p className="mt-4 text-sm font-bold text-rose-300">{err}</p> : null}
        <Link href="/games/odd-one-out" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-white/80 underline-offset-4 hover:text-white hover:underline">
          <Smartphone className="h-4 w-4" aria-hidden /> All in one room? Play on one phone instead
        </Link>
      </div>
    </section>
  );
}
