import type { Metadata } from "next";
import Link from "next/link";
import { LEVELS, LEVEL_META } from "@/lib/constants";
import { getLessonsByLevel } from "@/lib/content";
export const metadata: Metadata = {
  title: "Nivoi engleskog od Pre-A1 do C2",
  description:
    "Pregled programa engleskog jezika po CEFR nivoima, od prvih reči na Pre-A1 nivou do preciznog izražavanja na C2 nivou.",
  alternates: { canonical: "/nivoi/" },
};
export default function LevelsPage() {
  return (
    <div className="container-page py-16">
      <div className="max-w-3xl">
        <p className="eyebrow">CEFR putanja</p>
        <h1 className="mt-3 text-4xl font-black text-slate-950 dark:text-white">
          Program po nivoima
        </h1>
        <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">
          Svaki nivo ima jasan cilj, najmanje 20 povezanih lekcija i sopstveni
          kviz. Manifest jasno navodi vrstu sadržajne provere.
        </p>
      </div>
      <div className="mt-12 divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800 dark:border-slate-800">
        {LEVELS.map((level) => {
          const count = getLessonsByLevel(level).length;
          return (
            <Link
              key={level}
              href={`/nivoi/${level}/`}
              className="group grid gap-3 py-7 sm:grid-cols-[8rem_1fr_auto] sm:items-center"
            >
              <span className="text-3xl font-black text-sky-600 dark:text-sky-400">
                {LEVEL_META[level].label}
              </span>
              <span>
                <strong className="text-lg text-slate-950 group-hover:text-sky-700 dark:text-white">
                  {LEVEL_META[level].name}
                </strong>
                <span className="mt-1 block text-slate-600 dark:text-slate-400">
                  {LEVEL_META[level].description}
                </span>
              </span>
              <span className="text-sm font-bold text-slate-500">
                {count ? `${count} objavljena` : "U pripremi"} →
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
