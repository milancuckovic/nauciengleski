import type { Level } from "@/lib/constants";
import { getLessonsByLevel } from "@/lib/content";

export type QuizQuestion = {
  id: string;
  prompt: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  sourceTitle: string;
  lessonHref: string;
  level: Level;
};

export function getLevelQuizQuestions(level: Level, limit = 15) {
  const lessonQuestions = getLessonsByLevel(level).map((lesson) =>
    lesson.sections
      .filter((section) => section.type === "exercise")
      .flatMap((section) => section.questions ?? [])
      .map((question) => ({
        ...question,
        id: `${lesson.id}:${question.id}`,
        sourceTitle: lesson.titleSr,
        lessonHref: `/nivoi/${lesson.level}/${lesson.slug}/`,
        level,
      })),
  );
  const selected: QuizQuestion[] = [];
  for (let round = 0; selected.length < limit; round += 1) {
    let added = false;
    for (const questions of lessonQuestions) {
      if (questions[round]) {
        selected.push(questions[round]);
        added = true;
        if (selected.length === limit) break;
      }
    }
    if (!added) break;
  }
  return selected;
}

export function getPlacementQuestions() {
  const perLevel = 2;
  return (["pre-a1", "a1", "a2", "b1", "b2", "c1", "c2"] as const)
    .flatMap((level) => getLevelQuizQuestions(level, perLevel))
    .slice(0, perLevel * 7);
}
