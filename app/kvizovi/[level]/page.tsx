import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { QuizRunner } from "@/components/quiz/quiz-runner";
import { LEVELS, LEVEL_META, type Level } from "@/lib/constants";
import { getLevelQuizQuestions } from "@/lib/quiz";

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
    title: `${meta.label} kviz engleskog — provera znanja`,
    description: `Proveri znanje engleskog na nivou ${meta.label}. Pitanja iz objavljenih lekcija, objašnjenja odgovora i preporuke za ponavljanje.`,
    alternates: { canonical: `/kvizovi/${level}/` },
  };
}

export default async function LevelQuizPage({
  params,
}: {
  params: Promise<{ level: string }>;
}) {
  const { level: rawLevel } = await params;
  if (!LEVELS.includes(rawLevel as Level)) notFound();
  const level = rawLevel as Level;
  const questions = getLevelQuizQuestions(level);
  return (
    <div className="container-page py-12">
      <nav className="text-sm text-slate-500" aria-label="Breadcrumb">
        <Link href="/">Početna</Link> / <Link href="/kvizovi/">Kvizovi</Link> /{" "}
        {LEVEL_META[level].label}
      </nav>
      <header className="my-9 max-w-3xl">
        <p className="eyebrow">{questions.length} pitanja</p>
        <h1 className="mt-2 text-4xl font-black">
          {LEVEL_META[level].label} provera znanja
        </h1>
        <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">
          Test kombinuje pitanja iz različitih lekcija. Na kraju dobijaš
          rezultat, objašnjenja i direktne veze ka gradivu koje treba ponoviti.
        </p>
      </header>
      <QuizRunner quizId={`level-${level}`} questions={questions} />
    </div>
  );
}
