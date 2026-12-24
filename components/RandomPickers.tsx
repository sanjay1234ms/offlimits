import Link from "next/link";
import {
  Dices,
  Globe2,
  ListChecks,
  Sparkles,
  Ticket,
  Type,
  Users,
} from "lucide-react";
import { WHEEL_PRESET_LIST } from "@/data/wheelPresets";

interface PickerCard {
  title: string;
  blurb: string;
  href: string;
  Icon: typeof Dices;
  /** Round icon bubble colour. */
  bubble: string;
}

const PICKERS: PickerCard[] = [
  {
    title: "Spin the Wheel",
    blurb: "Add anything, spin, let it decide.",
    href: "/wheel",
    Icon: Dices,
    bubble: "bg-violet-400",
  },
  {
    title: "Random Name Picker",
    blurb: "Draw a name from your custom list, no repeats.",
    href: "/name-picker",
    Icon: Sparkles,
    bubble: "bg-sky-400",
  },
  {
    title: "Team Generator",
    blurb: "Split any group into fair teams automatically.",
    href: "/team-generator",
    Icon: Users,
    bubble: "bg-lime-400",
  },
  {
    title: "Scavenger Hunt",
    blurb: "Pick a pack, get a checklist, tick things off.",
    href: "/scavenger-hunt-generator",
    Icon: ListChecks,
    bubble: "bg-emerald-400",
  },
  {
    title: "Raffle",
    blurb: "Draw prize winners from any list, tickets and all.",
    href: "/raffle-generator",
    Icon: Ticket,
    bubble: "bg-amber-400",
  },
  {
    title: "Random Word Generator",
    blurb: "Words to draw, act, describe, or write about.",
    href: "/random-word-generator",
    Icon: Type,
    bubble: "bg-pink-400",
  },
  {
    title: "Random Country",
    blurb: "Draw a country with its flag, capital, and region.",
    href: "/random-country-generator",
    Icon: Globe2,
    bubble: "bg-cyan-400",
  },
];

const INK = "#1a1325";

/** Spinning-wheel-and-dice illustration for the section header. */
function WheelArt() {
  const slices = ["#a78bfa", "#fb923c", "#a78bfa", "#fb923c", "#a78bfa", "#fb923c", "#a78bfa", "#fb923c"];
  return (
    <svg viewBox="0 0 160 160" className="h-32 w-32 sm:h-40 sm:w-40" aria-hidden>
      <ellipse cx="96" cy="140" rx="44" ry="8" fill={INK} opacity="0.9" />
      <rect x="88" y="104" width="16" height="34" rx="4" fill="#7c3aed" stroke={INK} strokeWidth="4" />
      <g className="origin-[96px_62px] animate-[spin_14s_linear_infinite] motion-reduce:animate-none">
        <circle cx="96" cy="62" r="50" fill="#7c3aed" stroke={INK} strokeWidth="5" />
        {slices.map((fill, i) => {
          const a0 = (i * Math.PI) / 4;
          const a1 = ((i + 1) * Math.PI) / 4;
          const r = 40;
          const x0 = 96 + r * Math.cos(a0);
          const y0 = 62 + r * Math.sin(a0);
          const x1 = 96 + r * Math.cos(a1);
          const y1 = 62 + r * Math.sin(a1);
          return (
            <path
              key={i}
              d={`M96 62 L${x0.toFixed(1)} ${y0.toFixed(1)} A${r} ${r} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z`}
              fill={fill}
              stroke={INK}
              strokeWidth="2.5"
            />
          );
        })}
        <circle cx="96" cy="62" r="8" fill="#facc15" stroke={INK} strokeWidth="3" />
      </g>
      <path d="M86 4 L106 4 L96 20 Z" fill="#facc15" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
      <g transform="rotate(-14 30 112)">
        <rect x="8" y="90" width="40" height="40" rx="8" fill="#fff" stroke={INK} strokeWidth="4" />
        <circle cx="19" cy="101" r="3.5" fill={INK} />
        <circle cx="28" cy="110" r="3.5" fill={INK} />
        <circle cx="37" cy="119" r="3.5" fill={INK} />
      </g>
      <g transform="rotate(10 62 124)">
        <rect x="44" y="106" width="36" height="36" rx="7" fill="#fff" stroke={INK} strokeWidth="4" />
        <circle cx="54" cy="116" r="3.2" fill={INK} />
        <circle cx="70" cy="116" r="3.2" fill={INK} />
        <circle cx="54" cy="132" r="3.2" fill={INK} />
        <circle cx="70" cy="132" r="3.2" fill={INK} />
      </g>
    </svg>
  );
}

/** Homepage "Random pickers & wheels": a bright band with chunky outlined
 * tool cards and the ready-made wheel pills underneath. */
export function RandomPickers() {
  return (
    <section className="bg-[#bdea52] py-12 text-[#1a1325] sm:py-16">
      <div className="mx-auto max-w-content px-4 sm:px-6">
        <div className="flex items-start justify-between gap-6">
          <div>
            <span className="inline-block rounded-full border-[3px] border-[#1a1325] bg-white px-3 py-0.5 text-[0.7rem] font-extrabold uppercase tracking-[0.15em] shadow-[2px_2px_0_#1a1325]">
              Wheels &amp; pickers
            </span>
            <h2 className="mt-3 text-balance text-3xl font-black tracking-tight sm:text-5xl">
              Random pickers &amp; wheels
            </h2>
            <p className="mt-2 max-w-xl text-base font-medium sm:text-lg">
              For when something has to be chosen and nobody wants to be blamed for it.
            </p>
          </div>
          <div className="hidden shrink-0 sm:block">
            <WheelArt />
          </div>
        </div>

        <div className="-mx-4 mt-8 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-3 no-scrollbar sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
          {PICKERS.map((picker) => (
            <Link
              key={picker.title}
              href={picker.href}
              className="group flex w-[80%] shrink-0 snap-start items-center gap-4 rounded-2xl border-[3px] border-[#1a1325] bg-white p-4 sm:w-auto shadow-[5px_5px_0_#1a1325] transition-all duration-150 ease-out hover:-translate-y-0.5 hover:shadow-[7px_7px_0_#1a1325] active:translate-x-[3px] active:translate-y-[3px] active:shadow-[2px_2px_0_#1a1325]"
            >
              <span
                className={`grid h-12 w-12 shrink-0 place-items-center rounded-full border-[3px] border-[#1a1325] transition-transform duration-200 group-hover:rotate-[-10deg] group-hover:scale-110 ${picker.bubble}`}
              >
                <picker.Icon className="h-5 w-5 text-[#1a1325]" strokeWidth={2.5} aria-hidden />
              </span>
              <span className="min-w-0">
                <span className="block text-base font-extrabold leading-tight tracking-tight">
                  {picker.title}
                </span>
                <span className="mt-0.5 block text-sm leading-snug text-[#4b4458]">
                  {picker.blurb}
                </span>
              </span>
            </Link>
          ))}
        </div>

        <h3 className="mt-12 text-xl font-black tracking-tight sm:text-2xl">Ready-made wheels</h3>
        <p className="mt-1 text-sm font-medium">One tap and the wheel is loaded and ready to spin.</p>
        <div className="mt-4 flex flex-wrap gap-3">
          {WHEEL_PRESET_LIST.map((preset) => (
            <Link
              key={preset.slug}
              href={`/wheel/${preset.slug}`}
              className="rounded-full border-[3px] border-[#1a1325] bg-white px-4 py-2 text-sm font-extrabold shadow-[3px_3px_0_#1a1325] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#fef08a] hover:shadow-[4px_4px_0_#1a1325] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0_#1a1325]"
            >
              {preset.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
