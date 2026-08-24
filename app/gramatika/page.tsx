import type { Metadata } from "next";
import Link from "next/link";
import { getGrammarArticles, getPublishedLessons } from "@/lib/content";
import { LEVELS, LEVEL_META } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Kompletan program gramatike engleskog",
  description:
    "Engleska gramatika organizovana kroz 142 CEFR lekcije od Pre-A1 do C2, jasno objašnjena na srpskom uz primere, česte greške i vežbe.",
  alternates: { canonical: "/gramatika/" },
};

export default function GrammarPage() {
  const articles = getGrammarArticles();
  const lessons = getPublishedLessons();
  return (
    <div className="container-page py-16">
      <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto]">
        <div className="max-w-3xl">
          <p className="eyebrow">{lessons.length} lekcije · Pre-A1 do C2</p>
          <h1 className="mt-3 text-4xl font-black text-slate-950 dark:text-white">
            Program gramatike
          </h1>
          <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">
            Pravila nisu izolovane definicije: svaka tema ima značenje, obrazac,
            dvojezični primer, tipičnu grešku i proveru znanja.
          </p>
        </div>
        <Link href="/pretraga/?q=grammar" className="button-secondary">
          Pretraži teme
        </Link>
      </div>
      <nav
        aria-label="Skok na nivo"
        className="sticky top-20 z-20 mt-10 flex gap-2 overflow-x-auto rounded-xl border border-slate-200 bg-white/95 p-2 shadow-soft backdrop-blur dark:border-slate-800 dark:bg-slate-950/95"
      >
        {LEVELS.map((level) => (
          <a
            key={level}
            href={`#${level}`}
            className="min-w-16 rounded-lg px-3 py-2 text-center text-sm font-black text-sky-800 hover:bg-sky-100 dark:text-sky-300 dark:hover:bg-sky-950"
          >
            {LEVEL_META[level].label}
          </a>
        ))}
      </nav>
      {articles.length > 0 && (
        <section className="mt-14">
          <div className="flex items-end justify-between">
            <div>
              <p className="eyebrow">Referentni vodiči</p>
              <h2 className="mt-2 text-2xl font-black">
                Poređenja kroz više nivoa
              </h2>
            </div>
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {articles.map((article) => (
              <Link
                key={article.slug}
                href={`/gramatika/${article.slug}/`}
                className="group rounded-xl border border-sky-200 bg-sky-50 p-5 hover:border-sky-500 dark:border-sky-900 dark:bg-sky-950/30"
              >
                <h3 className="font-black text-slate-950 group-hover:text-sky-700 dark:text-white">
                  {article.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
                  {article.description}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}
      <div className="mt-16 space-y-16">
        {LEVELS.map((level) => {
          const matching = lessons.filter((lesson) => lesson.level === level);
          return (
            <section id={level} key={level} className="scroll-mt-40">
              <header className="flex flex-wrap items-end justify-between gap-3 border-b-2 border-slate-200 pb-4 dark:border-slate-800">
                <div>
                  <p className="eyebrow">{LEVEL_META[level].label}</p>
                  <h2 className="mt-1 text-2xl font-black text-slate-950 dark:text-white">
                    {LEVEL_META[level].name}
                  </h2>
                </div>
                <span className="text-sm font-bold text-slate-500">
                  {matching.length} lekcija
                </span>
              </header>
              <ol className="grid gap-x-8 sm:grid-cols-2">
                {matching.map((lesson, index) => (
                  <li key={lesson.id}>
                    <Link
                      href={`/nivoi/${level}/${lesson.slug}/`}
                      className="group grid grid-cols-[2.5rem_1fr] gap-3 border-b border-slate-200 py-5 dark:border-slate-800"
                    >
                      <span className="font-mono text-sm text-slate-400">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>
                        <strong className="text-slate-950 group-hover:text-sky-700 dark:text-white dark:group-hover:text-sky-300">
                          {lesson.titleSr}
                        </strong>
                        <span className="mt-1 block text-sm leading-6 text-slate-500">
                          {lesson.description}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            </section>
          );
        })}
      </div>
    </div>
  );
}
