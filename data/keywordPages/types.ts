/** Hand-written, search-targeted content pages (question lists, trivia,
 * gift guides, rules). Rendered by components/KeywordPage.tsx. */

export interface TriviaItem {
  q: string;
  a: string;
}

export type KeywordItem = string | TriviaItem;

export interface KeywordSection {
  heading: string;
  /** One or two sentences under the heading. */
  intro?: string;
  items: KeywordItem[];
}

export interface KeywordPage {
  /** Full path, e.g. "/questions/christmas-trivia-questions". */
  path: string;
  /** <title>, without the " | OffLimits" suffix. `{n}` = item count. */
  title: string;
  /** Meta description. `{n}` = item count. */
  description: string;
  h1: string;
  eyebrow: string;
  emojis: [string, string, string];
  /** Paragraph under the h1. `{n}` = item count. */
  intro: string;
  sections: KeywordSection[];
  /** Numbered "How to play" steps. */
  howTo?: string[];
  tips?: { title: string; body: string }[];
  faq: { q: string; a: string }[];
  /** Primary call to action into a live game or tool. */
  play?: { href: string; label: string };
  /** Paths of related pages to link at the bottom. */
  related: string[];
  /** Hub grouping on /questions. */
  group: "seasonal" | "questions" | "trivia" | "games" | "gifts";
  /** Adults-only wording; shows an 18+ notice. */
  adult?: boolean;
  /** Adult pages only: how many items are free to read (default
   * FREE_ADULT_LIMIT), or "all" to show the whole list. */
  freeItems?: number | "all";
  /** Short direct answer shown in a box under the hero (answer-style pages
   * that search engines and AI assistants can quote). */
  quickAnswer?: string;
  /** Side-by-side comparison table of games. */
  compare?: {
    heading: string;
    columns: [string, string, string, string];
    rows: { name: string; href?: string; cells: [string, string, string] }[];
  };
  /** "Pick by group size" table: one recommended game per group size. */
  sizeGuide?: {
    heading: string;
    rows: { size: string; pick: string; href?: string; why: string }[];
  };
  /** Longer practical advice, rendered as short titled paragraphs. */
  guide?: {
    heading: string;
    intro?: string;
    blocks: { title: string; body: string }[];
  };
  /** BCP-47 language of the page content when not English, e.g. "hi". */
  lang?: string;
  /** "Updated" date shown on answer-style pages, ISO yyyy-mm-dd. */
  updated?: string;
}
