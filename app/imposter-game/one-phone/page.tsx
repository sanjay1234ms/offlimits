import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/JsonLd";
import { ImposterLocal } from "@/components/imposter/ImposterLocal";
import { MoreGames } from "@/components/imposter/MoreGames";
import { shareMetadata } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/site";

const TITLE = "Imposter Game on One Phone: Free Pass-and-Play";
const DESCRIPTION =
  "Play the imposter game on one phone: add names, pass the phone so each player peeks at the secret word, say clues out loud, vote, and the phone keeps score. Free, no app.";

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | OffLimits` },
  description: DESCRIPTION,
  alternates: { canonical: "/imposter-game/one-phone" },
  ...shareMetadata(TITLE, DESCRIPTION, "/imposter-game/one-phone"),
};

export default function ImposterOnePhonePage() {
  return (
    <div className="min-h-dvh bg-background pb-24">
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Imposter Game Online", path: "/imposter-game" },
            { name: "One phone", path: "/imposter-game/one-phone" },
          ]),
        ]}
      />
      <PageHero title="Imposter Game on One Phone" eyebrow="📱 Pass and play" emojis={["🕵️", "📱", "🤫"]} width="max-w-2xl">
        <p className="mt-4 text-pretty text-base text-muted sm:text-lg">
          Everyone in the same room, one phone. Pass it round so each player peeks at the secret word, or finds out they&apos;re
          the imposter. Then give clues out loud and vote.{" "}
          <Link href="/imposter-game#play-online" className="font-bold text-accent hover:underline">
            Not together? Play online instead.
          </Link>
        </p>
      </PageHero>
      <ImposterLocal />
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <MoreGames />
      </div>
    </div>
  );
}
