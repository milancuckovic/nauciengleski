import type { Metadata } from "next";
import Link from "next/link";
import { QuizProgress } from "@/components/quiz/quiz-progress";
import { LEVELS, LEVEL_META } from "@/lib/constants";
import { getLevelQuizQuestions } from "@/lib/quiz";

export const metadata: Metadata = {
  title: "Kvizovi i provere znanja engleskog",
  description:
    "Kratke provere znanja za svaki CEFR nivo, objašnjenja grešaka, povezane lekcije i besplatan test za procenu početnog nivoa.",
  alternates: { canonical: "/kvizovi/" },
};

export default function QuizzesPage() {
  return (
    <div className="container-page py-16">
      <header className="max-w-3xl">
        <p className="eyebrow">Provera bez pritiska</p>
        <h1 className="mt-3 text-4xl font-black text-slate-950 dark:text-white">
          Kvizovi i provere znanja
        </h1>
        <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">
          Odgovori se proveravaju odmah, svaka greška vodi do odgovarajuće
          lekcije, a najbolji rezultat ostaje sačuvan samo u tvom pregledaču.
        </p>
      </header>
      <Link
        href="/kvizovi/provera-nivoa/"
        className="mt-10 block rounded-2xl bg-sky-700 p-7 text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-sky-800"
      >
        <span className="text-sm font-bold uppercase tracking-wider text-sky-200">
          Ne znaš odakle da počneš?
        </span>
        <strong className="mt-2 block text-2xl">Uradi procenu nivoa →</strong>
        <span className="mt-2 block text-sky-100">
          14 pitanja kroz svih sedam CEFR nivoa
        </span>
      </Link>
      <section className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {LEVELS.map((level) => {
          const count = getLevelQuizQuestions(level).length;
          return (
            <Link
              key={level}
              href={`/kvizovi/${level}/`}
              className="group rounded-2xl border border-slate-200 p-6 transition hover:border-sky-400 hover:shadow-soft dark:border-slate-800"
            >
              <span className="text-3xl font-black text-sky-600">
                {LEVEL_META[level].label}
              </span>
              <h2 className="mt-2 text-xl font-black group-hover:text-sky-700">
                {LEVEL_META[level].name}
              </h2>
              <p className="mt-2 text-sm text-slate-500">{count} pitanja</p>
              <div className="mt-4 border-t border-slate-200 pt-4 dark:border-slate-800">
                <QuizProgress quizId={`level-${level}`} />
              </div>
            </Link>
          );
        })}
      </section>
      <p className="mt-10 text-sm leading-6 text-slate-500">
        Napredak se čuva u localStorage-u. Ne šalje se na server i može nestati
        ako obrišeš podatke pregledača.
      </p>
    </div>
  );
}
