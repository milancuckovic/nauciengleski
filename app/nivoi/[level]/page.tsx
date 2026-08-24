import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LEVELS, LEVEL_META, type Level } from "@/lib/constants";
import { getLessonsByLevel } from "@/lib/content";
export const dynamicParams = false;
export function generateStaticParams() {
  return LEVELS.map((level) => ({ level }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ level: string }>;
}): Promise<Metadata> {
  const { level } = await params;
  if (!LEVELS.includes(level as Level)) return {};
  const meta = LEVEL_META[level as Level];
  return {
    title: `${meta.label} — ${meta.name}`,
    description: `${meta.description} Pregled objavljenih lekcija engleskog jezika za ${meta.label} nivo.`,
    alternates: { canonical: `/nivoi/${level}/` },
  };
}
export default async function LevelPage({
  params,
}: {
  params: Promise<{ level: string }>;
}) {
  const { level } = await params;
  if (!LEVELS.includes(level as Level)) notFound();
  const typed = level as Level;
  const lessons = getLessonsByLevel(typed);
  return (
    <div className="container-page py-16">
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
        <Link href="/">Početna</Link> / <Link href="/nivoi/">Nivoi</Link> /{" "}
        {LEVEL_META[typed].label}
      </nav>
      <div className="mt-8 max-w-3xl">
        <p className="eyebrow">{LEVEL_META[typed].label}</p>
        <h1 className="mt-3 text-4xl font-black text-slate-950 dark:text-white">
          {LEVEL_META[typed].name}
        </h1>
        <p className="mt-5 text-lg text-slate-600 dark:text-slate-300">
          {LEVEL_META[typed].description}
        </p>
        <Link href={`/kvizovi/${typed}/`} className="button-secondary mt-6">
          Uradi {LEVEL_META[typed].label} kviz
        </Link>
      </div>
      {lessons.length ? (
        <ol className="mt-12 divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800 dark:border-slate-800">
          {lessons.map((lesson, index) => (
            <li key={lesson.id}>
              <Link
                href={`/nivoi/${level}/${lesson.slug}/`}
                className="group grid gap-3 py-6 sm:grid-cols-[3rem_1fr_auto] sm:items-center"
              >
                <span className="font-mono text-slate-400">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>
                  <strong className="text-lg text-slate-950 group-hover:text-sky-700 dark:text-white dark:group-hover:text-sky-300">
                    {lesson.title}
                  </strong>
                  <span className="mt-1 block text-slate-600 dark:text-slate-400">
                    {lesson.titleSr} · {lesson.description}
                  </span>
                </span>
                <span className="font-bold text-sky-700 dark:text-sky-400">
                  Otvori →
                </span>
              </Link>
            </li>
          ))}
        </ol>
      ) : (
        <div className="mt-12 rounded-xl border border-dashed border-slate-300 p-8 dark:border-slate-700">
          <h2 className="font-bold">Lekcije za ovaj nivo su u pripremi.</h2>
          <p className="mt-2 text-slate-600 dark:text-slate-400">
            Ne objavljujemo prazne stranice. Dok traje stručna provera, možeš
            istražiti dostupne nivoe.
          </p>
          <Link href="/nivoi/" className="button-secondary mt-5">
            Nazad na sve nivoe
          </Link>
        </div>
      )}
    </div>
  );
}
