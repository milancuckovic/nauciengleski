"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Level } from "@/lib/constants";
import { LEVEL_META } from "@/lib/constants";
import type { QuizQuestion } from "@/lib/quiz";

type StoredProgress = {
  attempts: number;
  bestScore: number;
  total: number;
  lastScore: number;
  updatedAt: string;
};

function seededOrder(questions: QuizQuestion[], seed: string) {
  const hash = (text: string) =>
    [...text].reduce(
      (value, character) =>
        (Math.imul(value, 31) + character.charCodeAt(0)) | 0,
      7,
    );
  return [...questions].sort(
    (left, right) =>
      hash(`${seed}:${left.id}`) - hash(`${seed}:${right.id}`) ||
      left.id.localeCompare(right.id),
  );
}

export function QuizRunner({
  quizId,
  questions: initialQuestions,
  placement = false,
}: {
  quizId: string;
  questions: QuizQuestion[];
  placement?: boolean;
}) {
  const ordered = useMemo(
    () =>
      placement ? initialQuestions : seededOrder(initialQuestions, quizId),
    [initialQuestions, placement, quizId],
  );
  const [questions, setQuestions] = useState(ordered);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState("");
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [complete, setComplete] = useState(false);
  const current = questions[index];
  const score = questions.filter(
    (question) => answers[question.id] === question.correctAnswer,
  ).length;

  function saveProgress(finalScore: number) {
    const key = `nauci-engleski:quiz:${quizId}`;
    let previous: StoredProgress | undefined;
    try {
      previous = JSON.parse(localStorage.getItem(key) ?? "null") as
        StoredProgress | undefined;
    } catch {
      previous = undefined;
    }
    const progress: StoredProgress = {
      attempts: (previous?.attempts ?? 0) + 1,
      bestScore: Math.max(previous?.bestScore ?? 0, finalScore),
      total: questions.length,
      lastScore: finalScore,
      updatedAt: new Date().toISOString(),
    };
    localStorage.setItem(key, JSON.stringify(progress));
    window.dispatchEvent(new Event("quiz-progress"));
  }

  function confirmAnswer() {
    if (!selected) return;
    const nextAnswers = { ...answers, [current.id]: selected };
    setAnswers(nextAnswers);
    if (index === questions.length - 1) {
      const finalScore = questions.filter(
        (question) => nextAnswers[question.id] === question.correctAnswer,
      ).length;
      saveProgress(finalScore);
      setComplete(true);
      return;
    }
    setIndex((currentIndex) => currentIndex + 1);
    setSelected("");
  }

  function restart(shuffle = false) {
    setQuestions(
      shuffle ? [...questions].sort(() => Math.random() - 0.5) : ordered,
    );
    setIndex(0);
    setSelected("");
    setAnswers({});
    setComplete(false);
  }

  if (!questions.length)
    return <p className="rounded-xl bg-amber-50 p-5">Kviz još nema pitanja.</p>;

  if (complete) {
    const percentage = Math.round((score / questions.length) * 100);
    const suggestedLevel = placement
      ? placementLevel(score, questions.length)
      : undefined;
    return (
      <section className="rounded-2xl border border-slate-200 p-6 shadow-soft dark:border-slate-800 sm:p-8">
        <p className="eyebrow">Rezultat</p>
        <h2 className="mt-2 text-4xl font-black">
          {score}/{questions.length} · {percentage}%
        </h2>
        <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
          {percentage >= 80
            ? "Odlično — gradivo ovog testa je sigurno."
            : percentage >= 60
              ? "Dobra osnova — ponovi pitanja na kojima si pogrešio/la."
              : "Vredi ponoviti povezane lekcije pa pokušati ponovo."}
        </p>
        {suggestedLevel && (
          <div className="mt-6 rounded-xl bg-sky-50 p-5 dark:bg-sky-950/40">
            <p className="text-sm font-bold uppercase tracking-wider text-sky-700">
              Predloženi početni nivo
            </p>
            <p className="mt-2 text-3xl font-black">
              {LEVEL_META[suggestedLevel].label} ·{" "}
              {LEVEL_META[suggestedLevel].name}
            </p>
            <Link
              href={`/nivoi/${suggestedLevel}/`}
              className="button-primary mt-4"
            >
              Otvori ovaj nivo
            </Link>
          </div>
        )}
        <div className="mt-8 space-y-4">
          {questions
            .filter(
              (question) => answers[question.id] !== question.correctAnswer,
            )
            .map((question) => (
              <article
                key={question.id}
                className="rounded-xl border border-rose-200 p-5 dark:border-rose-900"
              >
                <h3 className="font-bold">{question.prompt}</h3>
                <p className="mt-2 text-sm text-rose-700 dark:text-rose-300">
                  Tvoj odgovor: {answers[question.id]}
                </p>
                <p className="mt-1 text-sm font-bold text-emerald-700 dark:text-emerald-300">
                  Tačno: {question.correctAnswer}
                </p>
                <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                  {question.explanation}
                </p>
                <Link
                  href={question.lessonHref}
                  className="mt-3 inline-block text-sm font-bold text-sky-700 hover:underline"
                >
                  Ponovi: {question.sourceTitle} →
                </Link>
              </article>
            ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => restart()}
            className="button-primary"
          >
            Ponovi test
          </button>
          <button
            type="button"
            onClick={() => restart(true)}
            className="button-secondary"
          >
            Izmešaj pitanja
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-950 sm:p-8">
      <div className="flex items-center justify-between gap-4 text-sm font-bold">
        <span>
          Pitanje {index + 1} od {questions.length}
        </span>
        <span>{Math.round((index / questions.length) * 100)}%</span>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
        <div
          className="h-full rounded-full bg-sky-600 transition-[width]"
          style={{ width: `${(index / questions.length) * 100}%` }}
        />
      </div>
      <p className="mt-8 text-xs font-bold uppercase tracking-wider text-sky-700">
        {LEVEL_META[current.level].label} · {current.sourceTitle}
      </p>
      <fieldset className="mt-3">
        <legend className="text-xl font-black">{current.prompt}</legend>
        <div className="mt-5 grid gap-3">
          {current.options.map((option) => (
            <label
              key={option}
              className={`cursor-pointer rounded-xl border p-4 transition ${selected === option ? "border-sky-600 bg-sky-50 dark:bg-sky-950/50" : "border-slate-200 hover:border-sky-400 dark:border-slate-700"}`}
            >
              <input
                type="radio"
                name={current.id}
                value={option}
                checked={selected === option}
                onChange={() => setSelected(option)}
                className="mr-3 accent-sky-600"
              />
              {option}
            </label>
          ))}
        </div>
      </fieldset>
      <button
        type="button"
        disabled={!selected}
        onClick={confirmAnswer}
        className="button-primary mt-6 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {index === questions.length - 1
          ? "Završi i prikaži rezultat"
          : "Potvrdi i nastavi"}
      </button>
    </section>
  );
}

function placementLevel(score: number, total: number): Level {
  const ratio = score / total;
  if (ratio < 0.15) return "pre-a1";
  if (ratio < 0.3) return "a1";
  if (ratio < 0.45) return "a2";
  if (ratio < 0.6) return "b1";
  if (ratio < 0.75) return "b2";
  if (ratio < 0.9) return "c1";
  return "c2";
}
