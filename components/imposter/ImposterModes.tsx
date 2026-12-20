import Link from "next/link";
import { ArrowRight, Smartphone, Users } from "lucide-react";

/** Two big choices in the imposter page hero, so visitors see straight away
 * that they can play with everyone on their own phone or pass one phone. */
export function ImposterModes() {
  return (
    <div className="mt-5 grid gap-3 text-left sm:grid-cols-2">
      <a
        href="#play-online"
        className="group rounded-3xl border-2 border-lime-300 bg-lime-300 p-3.5 text-slate-900 sm:p-4 shadow-[0_6px_0_#3f6212] transition-transform active:translate-y-1 active:shadow-[0_2px_0_#3f6212]"
      >
        <span className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.15em]">
          <Users className="h-4 w-4" aria-hidden /> Play online
        </span>
        <span className="mt-1 flex items-center justify-between gap-2 text-base font-black leading-tight sm:text-lg">
          Everyone joins on their own phone
          <ArrowRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden />
        </span>
        <span className="mt-1 block text-sm font-semibold text-slate-800">Free room with a code. Works on video calls too.</span>
      </a>
      <Link
        href="/imposter-game/one-phone"
        className="group rounded-3xl border-2 border-border-strong bg-card p-3.5 sm:p-4 text-foreground hover:border-accent"
      >
        <span className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.15em] text-muted">
          <Smartphone className="h-4 w-4" aria-hidden /> Same room
        </span>
        <span className="mt-1 flex items-center justify-between gap-2 text-base font-black leading-tight sm:text-lg">
          Pass one phone around
          <ArrowRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden />
        </span>
        <span className="mt-1 block text-sm font-semibold text-muted">One device, no sign-up. Each player peeks in turn.</span>
      </Link>
    </div>
  );
}
