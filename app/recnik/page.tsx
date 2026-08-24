import type { Metadata } from "next";
import Link from "next/link";
import {
  getDictionary,
  getDictionaryByLetter,
  getDictionaryLetters,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "Englesko-srpski rečnik — 20.000 reči i oblika",
  description:
    "Besplatan englesko-srpski rečnik sa 20.000 reči i gramatičkih oblika, nivoima, izgovorom, primerima i transparentnim izvorima.",
  alternates: { canonical: "/recnik/" },
};

export default function DictionaryPage() {
  const words = getDictionary();
  const letters = getDictionaryLetters();
  const featured = words.filter((entry) => !entry.source).slice(0, 9);
  return (
    <div className="container-page py-16">
      <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto]">
        <div className="max-w-3xl">
          <p className="eyebrow">Reči u kontekstu</p>
          <h1 className="mt-3 text-4xl font-black text-slate-950 dark:text-white">
            Englesko-srpski rečnik
          </h1>
          <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">
            <strong className="text-slate-950 dark:text-white">
              {words.length} reči
            </strong>{" "}
            i gramatičkih oblika sa srpskim značenjem. Paketi se učitavaju po
            slovu, pa početna strana ostaje brza.
          </p>
        </div>
        <Link href="/pretraga/" className="button-primary">
          Pretraži ceo rečnik
        </Link>
      </div>
      <section className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900/50">
        <h2 className="text-lg font-black">Pregled po početnom slovu</h2>
        <div className="md:grid-cols-13 mt-5 grid grid-cols-6 gap-2 sm:grid-cols-9">
          {letters.map((letter) => (
            <Link
              key={letter}
              href={`/recnik/slovo/${letter}/`}
              className="grid aspect-square place-items-center rounded-lg border border-slate-200 bg-white text-lg font-black uppercase text-sky-700 transition hover:-translate-y-0.5 hover:border-sky-500 hover:shadow-soft dark:border-slate-700 dark:bg-slate-950 dark:text-sky-300"
              aria-label={`Reči na slovo ${letter.toUpperCase()}`}
            >
              {letter}
              <span className="sr-only">
                , {getDictionaryByLetter(letter).length} reči
              </span>
            </Link>
          ))}
        </div>
      </section>
      <section className="mt-14">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Urednički izdvojeno</p>
            <h2 className="mt-2 text-2xl font-black">Detaljno obrađene reči</h2>
          </div>
          <p className="text-sm text-slate-500">
            Izgovor · napomene · kolokacije
          </p>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((entry) => (
            <Link
              key={entry.slug}
              href={`/recnik/${entry.slug}/`}
              className="group rounded-xl border border-slate-200 p-5 transition hover:border-sky-400 hover:shadow-soft dark:border-slate-800"
            >
              <span
                className="text-xl font-black text-slate-950 group-hover:text-sky-700 dark:text-white"
                lang="en"
              >
                {entry.word}
              </span>
              <span className="mt-1 block text-slate-500">
                {entry.translations.join(", ")}
              </span>
            </Link>
          ))}
        </div>
      </section>
      <aside className="mt-14 border-l-4 border-sky-500 bg-sky-50 p-5 text-sm leading-6 text-slate-700 dark:bg-sky-950/40 dark:text-slate-300">
        <strong>Transparentni nivoi kvaliteta.</strong> Urednički unosi, izvorni
        prevodi, dvojezični primeri i automatski izvedeni gramatički oblici
        jasno su razdvojeni. Istorijski prevodi i izvedeni oblici nose napomenu
        dok čekaju dodatnu proveru.
      </aside>
    </div>
  );
}
