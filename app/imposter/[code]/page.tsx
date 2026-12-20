import type { Metadata } from "next";
import Link from "next/link";
import { ImposterRoom } from "@/components/imposter/ImposterRoom";
import { MoreGames } from "@/components/imposter/MoreGames";

export const metadata: Metadata = {
  title: { absolute: "Join my imposter game | OffLimits" },
  description: "You've been invited to an online imposter game. Open the link, add your name and get your secret word.",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default function ImposterRoomRoute({ params }: { params: { code: string } }) {
  return (
    <div className="min-h-dvh bg-background px-3 pb-24 pt-6 sm:px-6 sm:pt-10">
      <div className="mx-auto max-w-3xl">
        <ImposterRoom code={params.code.toLowerCase()} />
        <p className="mt-4 text-center text-xs text-muted">
          New to the game?{" "}
          <Link href="/imposter-game" className="font-bold text-accent hover:underline">
            How to play the imposter game
          </Link>
        </p>
        <MoreGames />
      </div>
    </div>
  );
}
