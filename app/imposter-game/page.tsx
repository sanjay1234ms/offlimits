import { notFound } from "next/navigation";
import { KeywordPageView, keywordPageMetadata } from "@/components/KeywordPage";
import { ImposterStart } from "@/components/imposter/ImposterStart";
import { ImposterModes } from "@/components/imposter/ImposterModes";
import { keywordPageByPath } from "@/data/keywordPages";

const page = keywordPageByPath("/imposter-game");

export const metadata = page ? keywordPageMetadata(page) : {};

export default function Page() {
  if (!page) notFound();
  return <KeywordPageView page={page} tool={<ImposterStart />} heroCta={<ImposterModes />} />;
}
