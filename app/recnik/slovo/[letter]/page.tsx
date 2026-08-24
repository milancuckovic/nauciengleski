import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DictionaryLetterClient } from "@/components/dictionary/dictionary-letter-client";
import { getDictionaryByLetter, getDictionaryLetters } from "@/lib/content";

export const dynamicParams = false;
export function generateStaticParams() {
  return getDictionaryLetters().map((letter) => ({ letter }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ letter: string }>;
}): Promise<Metadata> {
  const { letter } = await params;
  if (!getDictionaryLetters().includes(letter)) return {};
  return {
    title: `Engleske reči na slovo ${letter.toUpperCase()}`,
    description: `Pregled engleskih reči na slovo ${letter.toUpperCase()} sa srpskim prevodom, nivoom i vezama ka detaljnim dvojezičnim primerima.`,
    alternates: { canonical: `/recnik/slovo/${letter}/` },
  };
}
export default async function DictionaryLetterPage({
  params,
}: {
  params: Promise<{ letter: string }>;
}) {
  const { letter } = await params;
  if (!getDictionaryLetters().includes(letter)) notFound();
  const entries = getDictionaryByLetter(letter);
  return (
    <div className="container-page py-12">
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
        <Link href="/">Početna</Link> / <Link href="/recnik/">Rečnik</Link> /{" "}
        {letter.toUpperCase()}
      </nav>
      <header className="mt-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">{entries.length} reči</p>
          <h1 className="mt-2 text-4xl font-black text-slate-950 dark:text-white">
            Slovo {letter.toUpperCase()}
          </h1>
        </div>
        <Link href="/pretraga/" className="button-secondary">
          Pretraži sve reči
        </Link>
      </header>
      <DictionaryLetterClient letter={letter} />
    </div>
  );
}
