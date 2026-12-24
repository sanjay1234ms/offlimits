import Link from "next/link";
import type { DeepDive } from "@/data/gameDeepDives";

/** Long-form guide under the five pass-the-phone game pages: example
 * questions by group, variations, hosting advice and extra FAQs. Rendered on
 * the server so the full text is in the HTML. */
export function GameDeepDive({ dive }: { dive: DeepDive }) {
  return (
    <section className="mx-auto max-w-2xl px-4 pt-10 sm:px-6">
      <div className="flex flex-col gap-10">
        {dive.sections.map((s) => (
          <div key={s.heading}>
            <h2 className="text-lg font-extrabold tracking-tight text-foreground sm:text-xl">
              {s.heading}
            </h2>
            {s.intro ? <p className="mt-3 text-sm leading-relaxed text-muted">{s.intro}</p> : null}
            {s.blocks ? (
              <div className="mt-4 flex flex-col gap-4">
                {s.blocks.map((b) => (
                  <div key={b.title}>
                    <h3 className="text-sm font-bold text-foreground sm:text-base">{b.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{b.body}</p>
                  </div>
                ))}
              </div>
            ) : null}
            {s.examples ? (
              <div className="mt-4 flex flex-col gap-5">
                {s.examples.map((g) => (
                  <div key={g.title}>
                    <h3 className="text-sm font-bold text-foreground sm:text-base">{g.title}</h3>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-muted">
                      {g.items.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        ))}
        {dive.links.length ? (
          <div>
            <h2 className="text-lg font-extrabold tracking-tight text-foreground sm:text-xl">
              More to read
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {dive.links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="inline-block rounded-full border border-border-strong px-3 py-1.5 text-sm font-semibold text-foreground hover:bg-card"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}
