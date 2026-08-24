import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DictionaryEntryView } from "@/components/dictionary/dictionary-entry-view";
import { getDictionary, getDictionaryEntry } from "@/lib/content";
export const dynamicParams = false;
export function generateStaticParams() {
  return getDictionary()
    .filter((entry) => !entry.source)
    .map((entry) => ({ word: entry.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ word: string }>;
}): Promise<Metadata> {
  const { word } = await params;
  const e = getDictionaryEntry(word);
  return e
    ? {
        title: `${e.word} — značenje, izgovor i primeri`,
        description: `Engleska reč ${e.word}: ${e.translations.join(", ")}. Izgovor, vrsta reči, prirodni primeri, prevodi i česte kolokacije.`,
        alternates: { canonical: `/recnik/${word}/` },
      }
    : {};
}
export default async function WordPage({
  params,
}: {
  params: Promise<{ word: string }>;
}) {
  const { word } = await params;
  const entry = getDictionaryEntry(word);
  if (!entry || entry.source) notFound();
  return <DictionaryEntryView entry={entry} />;
}
