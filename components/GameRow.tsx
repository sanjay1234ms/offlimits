"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface GameRowProps {
  title: string;
  /** Shown beside the arrows, e.g. "11 games". */
  count?: string;
  children: React.ReactNode;
}

/** One sideways-scrolling row of cards with arrow buttons. Swipe works on
 * phones; the arrows page one screen of cards at a time. Every card stays in
 * the server-rendered HTML, so crawlers still see each game link. */
export function GameRow({ title, count, children }: GameRowProps) {
  const track = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setAtStart(el.scrollLeft < 8);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 8);
  }, []);

  useEffect(() => {
    update();
    const el = track.current;
    if (!el) return;
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const page = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.9, behavior: "smooth" });
  };

  const arrow =
    "grid h-10 w-10 place-items-center rounded-full border-2 border-slate-900 bg-white text-slate-900 shadow-[3px_3px_0_#0f172a] transition-[transform,box-shadow,opacity] hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#0f172a] active:translate-y-0.5 active:shadow-[1px_1px_0_#0f172a] disabled:opacity-40 disabled:hover:translate-y-0";

  return (
    <div className="mt-6 first:mt-2">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h3 className="text-lg font-extrabold tracking-tight text-foreground sm:text-xl">
          {title}
        </h3>
        <div className="flex shrink-0 items-center gap-2">
          {count ? (
            <span className="mr-1 text-xs font-bold text-muted sm:text-sm">{count}</span>
          ) : null}
          <button
            type="button"
            aria-label={`Scroll ${title} left`}
            onClick={() => page(-1)}
            disabled={atStart}
            className={arrow}
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
          </button>
          <button
            type="button"
            aria-label={`Scroll ${title} right`}
            onClick={() => page(1)}
            disabled={atEnd}
            className={arrow}
          >
            <ArrowRight className="h-4 w-4" aria-hidden />
          </button>
        </div>
      </div>
      <div
        ref={track}
        className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-3 pt-1 no-scrollbar sm:-mx-6 sm:scroll-px-6 sm:px-6"
      >
        {children}
      </div>
    </div>
  );
}

/** Fixed-width slot for one card inside a GameRow. */
export function GameRowItem({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-[78%] shrink-0 snap-start sm:w-[46%] lg:w-[31.5%]">{children}</div>
  );
}
