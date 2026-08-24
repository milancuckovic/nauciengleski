"use client";

import { useEffect, useState } from "react";

type Progress = { bestScore: number; total: number; attempts: number };

export function QuizProgress({ quizId }: { quizId: string }) {
  const [progress, setProgress] = useState<Progress>();

  useEffect(() => {
    const load = () => {
      try {
        setProgress(
          JSON.parse(
            localStorage.getItem(`nauci-engleski:quiz:${quizId}`) ?? "null",
          ) as Progress | undefined,
        );
      } catch {
        setProgress(undefined);
      }
    };
    load();
    window.addEventListener("quiz-progress", load);
    return () => window.removeEventListener("quiz-progress", load);
  }, [quizId]);

  if (!progress)
    return <span className="text-sm text-slate-500">Nije rađen</span>;
  return (
    <span className="text-sm font-bold text-emerald-700 dark:text-emerald-300">
      Najbolje {progress.bestScore}/{progress.total} · {progress.attempts}{" "}
      pokušaja
    </span>
  );
}
