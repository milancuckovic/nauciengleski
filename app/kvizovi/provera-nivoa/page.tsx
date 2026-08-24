import type { Metadata } from "next";
import Link from "next/link";
import { QuizRunner } from "@/components/quiz/quiz-runner";
import { getPlacementQuestions } from "@/lib/quiz";

export const metadata: Metadata = {
  title: "Besplatna procena nivoa engleskog",
  description:
    "Kratka besplatna procena znanja od Pre-A1 do C2 sa 14 pitanja, rezultatom, preporučenim početnim nivoom i lekcijama za ponavljanje.",
  alternates: { canonical: "/kvizovi/provera-nivoa/" },
};

export default function PlacementQuizPage() {
  const questions = getPlacementQuestions();
  return (
    <div className="container-page py-12">
      <nav className="text-sm text-slate-500" aria-label="Breadcrumb">
        <Link href="/">Početna</Link> / <Link href="/kvizovi/">Kvizovi</Link> /{" "}
        Procena nivoa
      </nav>
      <header className="my-9 max-w-3xl">
        <p className="eyebrow">Pre-A1 → C2</p>
        <h1 className="mt-2 text-4xl font-black">Proceni svoj nivo</h1>
        <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">
          Odgovori na {questions.length} pitanja različite težine. Rezultat je
          orijentacioni i služi da izabereš dobru početnu tačku, ne kao zvanični
          jezički sertifikat.
        </p>
      </header>
      <QuizRunner quizId="placement" questions={questions} placement />
    </div>
  );
}
