import { notFound } from "next/navigation";
import { KeywordPageView, keywordPageMetadata } from "@/components/KeywordPage";
import { SquaresBoard } from "@/components/tools/SquaresBoard";
import { keywordPageByPath } from "@/data/keywordPages";

const page = keywordPageByPath("/super-bowl-squares");

export const metadata = page ? keywordPageMetadata(page) : {};

export default function Page() {
  if (!page) notFound();
  return <KeywordPageView page={page} tool={<SquaresBoard />} />;
}
