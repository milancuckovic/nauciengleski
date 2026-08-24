import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedLessons } from "@/lib/content";
export const metadata: Metadata = {
  title: "Najčešće greške u engleskom",
  description:
    "Najčešće greške koje govornici srpskog prave u engleskom, sa ispravnim oblicima, jasnim objašnjenjima i vezama ka lekcijama.",
  alternates: { canonical: "/ceste-greske/" },
};
export default function MistakesPage() {
  const lessons = getPublishedLessons();
  const mistakes = lessons.flatMap((l) =>
    l.sections
      .filter((s) => s.type === "common-mistakes")
      .flatMap((s) => (s.mistakes ?? []).map((m) => ({ ...m, lesson: l }))),
  );
  return (
    <div className="content-width px-4 py-16 sm:px-6">
      <p className="eyebrow">Uči iz kontrasta</p>
      <h1 className="mt-3 text-4xl font-black text-slate-950 dark:text-white">
        Najčešće greške
      </h1>
      <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">
        Ove greške nisu nasumične: često nastaju kada srpsko pravilo prenesemo
        direktno u engleski.
      </p>
      <div className="mt-12 space-y-10">
        {mistakes.map((m, i) => (
          <article
            key={i}
            className="border-b border-slate-200 pb-10 dark:border-slate-800"
          >
            <p
              className="text-lg text-rose-700 line-through dark:text-rose-300"
              lang="en"
            >
              {m.wrong}
            </p>
            <p
              className="mt-2 text-lg font-bold text-emerald-700 dark:text-emerald-300"
              lang="en"
            >
              ✓ {m.correct}
            </p>
            <p className="mt-3 leading-7 text-slate-600 dark:text-slate-400">
              {m.explanation}
            </p>
            <Link
              href={`/nivoi/${m.lesson.level}/${m.lesson.slug}/`}
              className="mt-4 inline-block text-sm font-bold text-sky-700 hover:underline dark:text-sky-400"
            >
              Lekcija: {m.lesson.titleSr} →
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
