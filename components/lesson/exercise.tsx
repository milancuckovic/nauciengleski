"use client";

import { useState } from "react";
import type { LessonSection } from "@/schemas/content";

type Question = NonNullable<LessonSection["questions"]>[number];
function QuestionCard({
  question,
  index,
  onResult,
}: {
  question: Question;
  index: number;
  onResult: (questionId: string, correct: boolean) => void;
}) {
  const [selected, setSelected] = useState<string>();
  const [checked, setChecked] = useState(false);
  const correct = selected === question.correctAnswer;
  return (
    <fieldset className="border-t border-emerald-200 py-5 first:border-0 dark:border-emerald-900">
      <legend className="font-semibold text-slate-950 dark:text-white">
        {index + 1}. {question.prompt}
      </legend>
      <div className="mt-3 grid gap-2">
        {question.options.map((option) => (
          <label
            key={option}
            className="flex cursor-pointer items-start gap-3 rounded-md border border-slate-200 bg-white p-3 hover:border-sky-400 dark:border-slate-700 dark:bg-slate-900"
          >
            <input
              type="radio"
              name={question.id}
              value={option}
              checked={selected === option}
              onChange={() => {
                setSelected(option);
                setChecked(false);
              }}
              className="mt-1 accent-sky-600"
            />
            <span>{option}</span>
          </label>
        ))}
      </div>
      <button
        type="button"
        disabled={!selected}
        onClick={() => {
          setChecked(true);
          onResult(question.id, correct);
        }}
        className="button-secondary mt-3 disabled:cursor-not-allowed disabled:opacity-50"
      >
        Proveri odgovor
      </button>
      {checked && (
        <div
          role="status"
          className={`mt-3 rounded-md p-3 text-sm ${correct ? "bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200" : "bg-rose-100 text-rose-900 dark:bg-rose-950 dark:text-rose-200"}`}
        >
          <strong>
            {correct
              ? "Tačno."
              : `Nije tačno. Odgovor je: ${question.correctAnswer}.`}
          </strong>{" "}
          {question.explanation}
        </div>
      )}
    </fieldset>
  );
}
export function Exercise({
  questions,
  lessonId,
}: {
  questions: Question[];
  lessonId?: string;
}) {
  const [results, setResults] = useState<Record<string, boolean>>({});

  function recordResult(questionId: string, correct: boolean) {
    setResults((current) => {
      const next = { ...current, [questionId]: correct };
      if (lessonId) {
        localStorage.setItem(
          `nauci-engleski:lesson:${lessonId}`,
          JSON.stringify({
            results: next,
            updatedAt: new Date().toISOString(),
          }),
        );
      }
      return next;
    });
  }

  return (
    <div>
      <p
        className="mb-2 text-sm font-bold text-emerald-800 dark:text-emerald-300"
        aria-live="polite"
      >
        Tačno rešeno {Object.values(results).filter(Boolean).length} od{" "}
        {questions.length}
      </p>
      {questions.map((question, index) => (
        <QuestionCard
          key={question.id}
          question={question}
          index={index}
          onResult={recordResult}
        />
      ))}
    </div>
  );
}
