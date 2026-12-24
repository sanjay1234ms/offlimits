import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Eye, Flame, Lock } from "lucide-react";
import {
  KEYWORD_PAGES,
  fillN,
  itemCount,
  itemText,
  type KeywordPage as Page,
} from "@/data/keywordPages";
import { QUESTION_LISTS } from "@/data/questionLists";
import { AdultPriceNote } from "./AdultPriceNote";
import { FREE_ADULT_LIMIT, UNLOCK_18_PRICE } from "@/lib/monetization";
import { promptIntensity, spiciestFirst } from "@/lib/intensity";
import { shareMetadata } from "@/lib/seo";
import { absoluteUrl, breadcrumbJsonLd, faqJsonLd, itemListJsonLd } from "@/lib/site";
import { JsonLd } from "./JsonLd";
import { PageHero } from "./PageHero";
import { RandomPick } from "./RandomPick";
import { SectionHeading } from "./SectionHeading";

export function keywordPageMetadata(page: Page): Metadata {
  const title = fillN(page.title, page);
  const description = fillN(page.description, page);
  return {
    title: { absolute: `${title} | OffLimits` },
    description,
    alternates: { canonical: page.path },
    ...shareMetadata(title, description, page.path),
  };
}

/** Titles for related links: keyword pages, deck question lists, then a
 * fallback built from the path. */
function labelFor(path: string): string {
  const kw = KEYWORD_PAGES.find((p) => p.path === path);
  if (kw) return kw.h1;
  const ql = QUESTION_LISTS.find((l) => `/questions/${l.slug}` === path);
  if (ql) return ql.h1;
  const last = path.split("/").filter(Boolean).pop() ?? "";
  return last.replace(/-/g, " ").replace(/^\w/, (c) => c.toUpperCase());
}

const NON_WORD = new RegExp("[^\\p{L}\\p{M}\\p{N}]+", "gu");

function slugify(text: string): string {
  // Unicode-safe so Hindi/Bengali headings still get an id.
  return text.toLowerCase().replace(NON_WORD, "-").replace(/^-|-$/g, "");
}

function crumbs(page: Page) {
  if (page.path.startsWith("/questions/")) {
    return [{ name: "Questions", path: "/questions" }, { name: page.h1, path: page.path }];
  }
  if (page.path.startsWith("/white-elephant/")) {
    return [{ name: "White Elephant", path: "/white-elephant" }, { name: page.h1, path: page.path }];
  }
  if (page.path.startsWith("/secret-santa/")) {
    return [{ name: "Secret Santa Generator", path: "/secret-santa" }, { name: page.h1, path: page.path }];
  }
  return [{ name: page.h1, path: page.path }];
}

/** A search-targeted list page: hero, interactive list (tap-to-reveal trivia
 * answers, random pick), how-to, tips, FAQ and related links. Everything is
 * server-rendered so search engines see the full content. */
/** 18+ pages show the first FREE_ADULT_LIMIT items. The rest are in the HTML
 * but blurred inside `.paywalled` blocks, declared to search engines with
 * paywalled-content structured data (isAccessibleForFree: false), so Google
 * can index the full list without it counting as cloaking. */
function freeLimit(page: Page): number {
  if (page.freeItems === "all") return Number.POSITIVE_INFINITY;
  return page.freeItems ?? FREE_ADULT_LIMIT;
}

type ShownSection = Page["sections"][number] & { locked?: number; lockedItems?: string[] };

function previewSections(page: Page): ShownSection[] {
  if (page.freeItems === "all") return page.sections;
  // The free previews are the filthiest items on the page, not just the first
  // few (which are usually the mildest warm-ups).
  const all = page.sections.flatMap((s, si) =>
    s.items.map((item, ii) => ({ si, ii, item })),
  );
  const picked = new Set(
    spiciestFirst(all, ({ item }) =>
      promptIntensity(typeof item === "string" ? item : item.q, true),
    )
      .slice(0, freeLimit(page))
      .map(({ si, ii }) => `${si}:${ii}`),
  );
  // Every section heading stays on the page (so readers and search engines
  // see what the full list covers); only the free items are sent.
  return page.sections.map((s, si) => {
    const items = s.items.filter((_, ii) => picked.has(`${si}:${ii}`));
    const lockedItems = s.items
      .filter((_, ii) => !picked.has(`${si}:${ii}`))
      .map((item) => (typeof item === "string" ? item : item.q));
    return { ...s, items, locked: lockedItems.length, lockedItems };
  });
}

function LockedRest({ count, free, href }: { count: number; free: number; href: string }) {
  return (
    <div id="locked" className="relative mt-4 scroll-mt-24 overflow-hidden rounded-2xl border-2 border-rose-500/50">
      <ol aria-hidden className="space-y-2 p-3 blur-[5px] select-none">
        {Array.from({ length: Math.min(count, 5) }, (_, i) => (
          <li key={i} className="flex gap-3 rounded-xl border border-border bg-surface/50 px-4 py-3">
            <span className="h-4 w-6 rounded bg-rose-400/40" />
            <span className="h-4 flex-1 rounded bg-foreground/20" style={{ maxWidth: `${70 + ((i * 13) % 25)}%` }} />
          </li>
        ))}
      </ol>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-background/70 p-5 text-center backdrop-blur-[2px]">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-rose-500/20">
          <Lock className="h-6 w-6 text-rose-400" aria-hidden />
        </span>
        <p className="text-lg font-extrabold text-foreground">
          Play the other {count} on your phone
        </p>
        <p className="max-w-sm text-sm text-muted">
          You&apos;ve read the {free} free ones. Pass one phone around and play
          the rest tonight: {UNLOCK_18_PRICE} for 24 hours, one pass for the whole
          group. Apple Pay, Google Pay or card.
        </p>
        <Link
          href={href}
          className="inline-flex items-center gap-2 rounded-full border-2 border-rose-500 bg-rose-500 px-5 py-2.5 text-sm font-extrabold text-white shadow-[0_0_24px_rgba(244,63,94,0.45)] transition-transform hover:-translate-y-0.5"
        >
          <Flame className="h-4 w-4" aria-hidden />
          Play the other {count}, {UNLOCK_18_PRICE} for tonight
        </Link>
      </div>
    </div>
  );
}

export function KeywordPageView({
  page,
  tool,
  heroCta,
}: {
  page: Page;
  tool?: React.ReactNode;
  /** Shown right under the title in place of the play button, e.g. a choice of ways to play. */
  heroCta?: React.ReactNode;
}) {
  const n = itemCount(page);
  const sections: ShownSection[] = page.adult ? previewSections(page) : page.sections;
  const lockedHref = page.play?.href ?? "/play?category=18-plus&vibe=wild";
  const shown = sections.reduce((k, s) => k + s.items.length, 0);
  const locked = n - shown;
  const allItems = sections.flatMap((s) => s.items);
  const isTrivia = allItems.some((i) => typeof i !== "string");
  let counter = 0;
  // 18+ pages: the free questions go in one block right under the hero, so
  // they are readable on the first screen instead of two screens down.
  const freeTop = page.adult && locked > 0 ? sections.flatMap((s) => s.items).map(itemText) : [];

  const PlayButton = page.play ? (
    <Link href={page.play.href} className="btn-primary w-full sm:w-auto">
      {page.play.label}
      <ArrowRight className="h-4 w-4" aria-hidden />
    </Link>
  ) : null;

  return (
    <div className="min-h-dvh bg-background pb-24" lang={page.lang}>
      <JsonLd
        data={[
          itemListJsonLd({ name: page.h1, path: page.path, items: allItems.map(itemText) }),
          faqJsonLd(page.faq),
          ...(page.adult && locked > 0
            ? [
                {
                  "@context": "https://schema.org",
                  "@type": "WebPage",
                  name: page.h1,
                  url: absoluteUrl(page.path),
                  isAccessibleForFree: false,
                  hasPart: {
                    "@type": "WebPageElement",
                    isAccessibleForFree: false,
                    cssSelector: ".paywalled",
                  },
                },
              ]
            : []),
          breadcrumbJsonLd(crumbs(page)),
        ]}
      />
      <PageHero title={page.h1} eyebrow={page.eyebrow} emojis={page.emojis} width="max-w-2xl">
        {heroCta}
        {freeTop.length ? null : (
          <p className="mt-4 text-pretty text-base text-muted sm:text-lg">{fillN(page.intro, page)}</p>
        )}
        {page.adult ? (
          <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-rose-500/50 bg-rose-500/10 px-3 py-1 text-sm font-bold text-rose-400">
            <Flame className="h-4 w-4" aria-hidden />
            Adults only (18+). Play only with people who are into it.
          </p>
        ) : null}
        {page.adult ? (
          <div className="mt-3">
            <AdultPriceNote />
          </div>
        ) : null}
        {PlayButton && !freeTop.length && !heroCta ? <div className="mt-6 flex flex-col gap-3 pb-4 sm:flex-row">{PlayButton}</div> : null}
      </PageHero>

      {tool}

      {freeTop.length ? (
        <section id="free-questions" className="mx-auto max-w-2xl px-4 pt-6 sm:px-6">
          <div className="rounded-2xl border-2 border-rose-500/60 bg-rose-500/5 p-4 sm:p-5">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-rose-400">
              Start here: {freeTop.length} free questions
            </p>
            <ol className="mt-3 space-y-2">
              {freeTop.map((text, i) => (
                <li
                  key={text}
                  className="flex gap-3 rounded-xl border border-border bg-surface/60 px-4 py-3 text-sm leading-relaxed text-foreground/90 sm:text-base"
                >
                  <span className="w-6 shrink-0 text-right font-extrabold tabular-nums text-rose-400">{i + 1}.</span>
                  <span>{text}</span>
                </li>
              ))}
            </ol>
            {page.play ? (
              <Link
                href={page.play.href}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-rose-500 bg-rose-500 px-5 py-3 text-base font-extrabold text-white shadow-[0_0_24px_rgba(244,63,94,0.4)] transition-transform hover:-translate-y-0.5 sm:w-auto"
              >
                <Flame className="h-4 w-4" aria-hidden />
                Play these on your phone
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            ) : null}
            <p className="mt-3 text-xs text-muted">
              The other {locked} are below, grouped by type.
            </p>
          </div>
          <p className="mt-5 text-pretty text-base text-muted">{fillN(page.intro, page)}</p>
        </section>
      ) : null}

      {page.quickAnswer ? (
        <section className="mx-auto max-w-2xl px-4 pt-6 sm:px-6">
          <div className="rounded-2xl border-2 border-accent/60 bg-accent/10 p-4 sm:p-5">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-accent">Quick answer</p>
            <p className="mt-2 text-pretty text-base leading-relaxed text-foreground">{page.quickAnswer}</p>
            {page.updated ? (
              <p className="mt-2 text-xs text-muted">
                Updated <time dateTime={page.updated}>{new Date(`${page.updated}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</time>
              </p>
            ) : null}
          </div>
        </section>
      ) : null}

      {page.compare ? (
        <section className="mx-auto max-w-2xl px-4 py-6 sm:px-6">
          <SectionHeading title={page.compare.heading} />
          <div className="mt-4 overflow-x-auto rounded-2xl border border-border">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-surface/80 text-xs uppercase tracking-wide text-muted">
                <tr>
                  {page.compare.columns.map((c) => (
                    <th key={c} scope="col" className="px-2 py-2.5 font-extrabold sm:px-3">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {page.compare.rows.map((r) => (
                  <tr key={r.name} className="border-t border-border bg-surface/40">
                    <th scope="row" className="px-2 py-2.5 font-bold text-foreground sm:px-3">
                      {r.href ? (
                        <Link href={r.href} className="text-accent underline-offset-2 hover:underline">
                          {r.name}
                        </Link>
                      ) : (
                        r.name
                      )}
                    </th>
                    {r.cells.map((c, i) => (
                      <td key={i} className="px-2 py-2.5 text-muted sm:px-3">
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}

      {page.sizeGuide ? (
        <section className="mx-auto max-w-2xl px-4 py-6 sm:px-6">
          <SectionHeading title={page.sizeGuide.heading} />
          <div className="mt-4 overflow-x-auto rounded-2xl border border-border">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-surface/80 text-xs uppercase tracking-wide text-muted">
                <tr>
                  <th scope="col" className="px-2 py-2.5 font-extrabold sm:px-3">Group size</th>
                  <th scope="col" className="px-2 py-2.5 font-extrabold sm:px-3">Play this</th>
                  <th scope="col" className="px-2 py-2.5 font-extrabold sm:px-3">Why</th>
                </tr>
              </thead>
              <tbody>
                {page.sizeGuide.rows.map((r) => (
                  <tr key={r.size} className="border-t border-border bg-surface/40">
                    <th scope="row" className="px-2 py-2.5 font-bold text-foreground sm:px-3">{r.size}</th>
                    <td className="px-2 py-2.5 font-bold sm:px-3">
                      {r.href ? (
                        <Link href={r.href} className="text-accent underline-offset-2 hover:underline">
                          {r.pick}
                        </Link>
                      ) : (
                        r.pick
                      )}
                    </td>
                    <td className="px-2 py-2.5 text-muted sm:px-3">{r.why}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}

      {page.howTo && !freeTop.length ? (
        <section className="mx-auto max-w-2xl px-4 py-6 sm:px-6">
          <SectionHeading title="How to play" />
          <ol className="mt-4 flex flex-col gap-2">
            {page.howTo.map((step, i) => (
              <li key={step} className="glass-card flex items-start gap-3 px-4 py-3">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent text-xs font-extrabold text-white">
                  {i + 1}
                </span>
                <span className="pt-0.5 text-sm leading-relaxed text-muted sm:text-base">{step}</span>
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      <section id="keyword-list" className="mx-auto max-w-2xl px-4 py-6 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-semibold text-muted">
            {page.adult && locked > 0 ? `${shown} free previews of ${n}` : `${n} ${isTrivia ? "questions" : "ideas"}`} · {page.adult && locked > 0 ? "unlock the rest with the Party Pass" : isTrivia ? "tap a question to see the answer" : "free to read, print or play"}
          </p>
          <RandomPick target="keyword-list" />
        </div>

        {page.sections.length >= 4 ? (
          <nav aria-label="Jump to a section" className="mt-5 rounded-2xl border border-border bg-surface/50 p-4">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-muted">Jump to</p>
            <ul className="mt-2 grid gap-1.5 text-sm sm:grid-cols-2">
              {page.sections.map((s) => {
                const visible = sections.some((v) => v.heading === s.heading);
                return (
                  <li key={s.heading}>
                    <a
                      href={visible ? `#${slugify(s.heading)}` : "#locked"}
                      className="font-semibold text-accent underline-offset-2 hover:underline"
                    >
                      {s.heading}
                    </a>{" "}
                    <span className="text-muted">({s.items.length})</span>
                  </li>
                );
              })}
            </ul>
          </nav>
        ) : null}

        {sections.map((section) => (
          <div key={section.heading} id={slugify(section.heading)} className="mt-8 scroll-mt-24">
            <SectionHeading title={section.heading} />
            {section.intro ? <p className="mt-2 text-sm text-muted">{section.intro}</p> : null}
            {section.items.length && !freeTop.length ? (
            <ol className="mt-4 space-y-2">
              {section.items.map((item) => {
                counter += 1;
                const num = counter;
                return typeof item === "string" ? (
                  <li
                    key={item}
                    className="flex gap-3 rounded-xl border border-border bg-surface/50 px-4 py-3 text-sm leading-relaxed text-foreground/90 transition-colors hover:border-accent sm:text-base"
                  >
                    <span className="w-6 shrink-0 text-right font-extrabold tabular-nums text-accent">{num}.</span>
                    <span>{item}</span>
                  </li>
                ) : (
                  <li key={item.q}>
                    <details className="group rounded-xl border border-border bg-surface/50 px-4 py-3 transition-colors hover:border-accent open:border-accent [&_summary::-webkit-details-marker]:hidden">
                      <summary className="flex cursor-pointer list-none gap-3 text-sm leading-relaxed text-foreground sm:text-base">
                        <span className="w-6 shrink-0 text-right font-extrabold tabular-nums text-accent">{num}.</span>
                        <span className="flex-1 font-semibold">{item.q}</span>
                        <span className="inline-flex shrink-0 items-center gap-1 self-start rounded-full bg-accent/15 px-2 py-0.5 text-xs font-bold text-accent group-open:hidden">
                          <Eye className="h-3.5 w-3.5" aria-hidden />
                          Answer
                        </span>
                      </summary>
                      <p className="mt-2 pl-9 text-sm font-bold text-emerald-500 group-open:animate-fade-up sm:text-base">
                        ✓ {item.a}
                      </p>
                    </details>
                  </li>
                );
              })}
            </ol>
            ) : null}
            {section.locked ? (
              <div className="relative mt-3 max-h-44 overflow-hidden rounded-2xl border border-dashed border-rose-500/40">
                <ol className="paywalled pointer-events-none select-none space-y-2 p-3 blur-[6px]" aria-hidden>
                  {section.lockedItems?.map((text) => (
                    <li key={text} className="rounded-xl border border-border bg-surface/50 px-4 py-3 text-sm sm:text-base">
                      {text}
                    </li>
                  ))}
                </ol>
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-b from-background/30 to-background/80">
                  <Link
                    href={lockedHref}
                    className="inline-flex items-center gap-2 rounded-full border-2 border-rose-500 bg-background/90 px-4 py-2 text-sm font-extrabold text-foreground shadow-[0_0_20px_rgba(244,63,94,0.35)] transition-transform hover:-translate-y-0.5"
                  >
                    <Lock className="h-4 w-4 text-rose-400" aria-hidden />
                    Unlock {section.locked} more
                  </Link>
                </div>
              </div>
            ) : null}
          </div>
        ))}
        {locked > 0 ? <LockedRest count={locked} free={shown} href={lockedHref} /> : null}
        {PlayButton ? <div className="mt-8">{PlayButton}</div> : null}
      </section>

      {page.howTo && freeTop.length ? (
        <section className="mx-auto max-w-2xl px-4 py-6 sm:px-6">
          <SectionHeading title="How to play" />
          <ol className="mt-4 flex flex-col gap-2">
            {page.howTo.map((step, i) => (
              <li key={step} className="glass-card flex items-start gap-3 px-4 py-3">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent text-xs font-extrabold text-white">
                  {i + 1}
                </span>
                <span className="pt-0.5 text-sm leading-relaxed text-muted sm:text-base">{step}</span>
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      {page.guide ? (
        <section id={slugify(page.guide.heading)} className="mx-auto max-w-2xl scroll-mt-24 px-4 py-6 sm:px-6">
          <SectionHeading title={page.guide.heading} />
          {page.guide.intro ? (
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">{page.guide.intro}</p>
          ) : null}
          <div className="mt-4 flex flex-col gap-5">
            {page.guide.blocks.map((b) => (
              <div key={b.title} id={slugify(b.title)} className="scroll-mt-24">
                <h3 className="text-base font-extrabold text-foreground sm:text-lg">{b.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted sm:text-base">{b.body}</p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {page.tips?.length ? (
        <section className="mx-auto max-w-2xl px-4 py-6 sm:px-6">
          <SectionHeading title="Tips" />
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {page.tips.map((t) => (
              <div key={t.title} className="glass-card p-4 sm:p-5">
                <h3 className="font-extrabold text-foreground">{t.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{t.body}</p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <section className="mx-auto max-w-2xl px-4 py-6 sm:px-6">
        <SectionHeading title="Frequently asked questions" />
        <div className="mt-4 space-y-2">
          {page.faq.map((item) => (
            <details
              key={item.q}
              className="group rounded-xl border border-border bg-surface/60 px-4 py-3 transition-colors hover:border-accent open:border-accent [&_summary::-webkit-details-marker]:hidden"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold text-foreground">
                {item.q}
                <span aria-hidden className="text-lg leading-none text-muted transition-transform duration-200 group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-2 text-sm leading-relaxed text-muted group-open:animate-fade-up">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
        <SectionHeading title="Keep the party going" />
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {page.related.map((path) => (
            <li key={path}>
              <Link
                href={path}
                className="block rounded-xl border border-border bg-surface/60 px-4 py-3 text-sm font-semibold text-foreground transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-accent"
              >
                {labelFor(path)}
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/questions" className="mt-4 inline-block text-sm font-semibold text-accent underline-offset-2 hover:underline">
          See every question list
        </Link>
      </section>
    </div>
  );
}
