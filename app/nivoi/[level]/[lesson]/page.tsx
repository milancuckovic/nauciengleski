import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LessonRenderer } from "@/components/lesson/lesson-renderer";
import { LessonNavigation } from "@/components/lesson/lesson-navigation";
import {
  getDictionaryEntry,
  getLesson,
  getPublishedLessons,
} from "@/lib/content";
import { LEVEL_META, type Level } from "@/lib/constants";
import { dictionaryEntryHref } from "@/lib/dictionary";
export const dynamicParams = false;
export function generateStaticParams() {
  return getPublishedLessons().map((l) => ({ level: l.level, lesson: l.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ level: string; lesson: string }>;
}): Promise<Metadata> {
  const p = await params;
  const lesson = getLesson(p.level, p.lesson);
  if (!lesson) return {};
  return {
    title: lesson.seo.title,
    description: lesson.seo.description,
    alternates: { canonical: `/nivoi/${lesson.level}/${lesson.slug}/` },
    openGraph: {
      title: lesson.seo.title,
      description: lesson.seo.description,
      type: "article",
    },
  };
}
export default async function LessonPage({
  params,
}: {
  params: Promise<{ level: string; lesson: string }>;
}) {
  const p = await params;
  const lesson = getLesson(p.level, p.lesson);
  if (!lesson) notFound();
  const related = lesson.relatedWords.map(getDictionaryEntry).filter(Boolean);
  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name: lesson.title,
    description: lesson.description,
    educationalLevel: LEVEL_META[lesson.level as Level].label,
    inLanguage: ["en", "sr"],
  }).replace(/</g, "\\u003c");
  return (
    <article className="content-width px-4 py-12 sm:px-6">
      <script type="application/ld+json">{jsonLd}</script>
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
        <Link href="/">Početna</Link> / <Link href="/nivoi/">Nivoi</Link> /{" "}
        <Link href={`/nivoi/${lesson.level}/`}>
          {LEVEL_META[lesson.level].label}
        </Link>{" "}
        / <span>{lesson.titleSr}</span>
      </nav>
      <header className="mb-12 mt-8">
        <span className="rounded-full bg-sky-100 px-3 py-1 text-sm font-black text-sky-800 dark:bg-sky-900 dark:text-sky-200">
          {LEVEL_META[lesson.level].label}
        </span>
        <h1
          className="mt-5 text-4xl font-black tracking-tight text-slate-950 dark:text-white sm:text-5xl"
          lang="en"
        >
          {lesson.title}
        </h1>
        <p className="mt-3 text-xl font-semibold text-sky-700 dark:text-sky-400">
          {lesson.titleSr}
        </p>
        <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">
          {lesson.description}
        </p>
      </header>
      <LessonRenderer sections={lesson.sections} lessonId={lesson.id} />
      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl font-bold">Povezane reči</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {related.map(
              (entry) =>
                entry && (
                  <Link
                    key={entry.slug}
                    href={dictionaryEntryHref(entry)}
                    className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold hover:border-sky-500 hover:text-sky-700 dark:border-slate-700"
                  >
                    {entry.word} — {entry.translations[0]}
                  </Link>
                ),
            )}
          </div>
        </section>
      )}
      <section className="mt-12 rounded-2xl bg-sky-50 p-6 dark:bg-sky-950/40">
        <p className="eyebrow">Proveri celo gradivo</p>
        <h2 className="mt-2 text-xl font-black">
          Kviz za nivo {LEVEL_META[lesson.level].label}
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
          Kombinuj pitanja iz ove i ostalih lekcija, sačuvaj najbolji rezultat i
          vrati se direktno na teme koje treba ponoviti.
        </p>
        <Link
          href={`/kvizovi/${lesson.level}/`}
          className="button-primary mt-4"
        >
          Pokreni kviz nivoa
        </Link>
      </section>
      <LessonNavigation
        previousId={lesson.previousLesson}
        nextId={lesson.nextLesson}
      />
    </article>
  );
}
