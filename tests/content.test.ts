import { describe, expect, it } from "vitest";
import { getAllLessons, getDictionary } from "@/lib/content";
import { LEVELS } from "@/lib/constants";
import { getPlacementQuestions } from "@/lib/quiz";

describe("sadržaj", () => {
  it("ima jedinstvene lekcije i reči", () => {
    const lessons = getAllLessons();
    const words = getDictionary();
    expect(new Set(lessons.map((l) => l.id)).size).toBe(lessons.length);
    expect(new Set(words.map((w) => w.word.toLowerCase())).size).toBe(
      words.length,
    );
    expect(lessons.length).toBeGreaterThanOrEqual(140);
    expect(words.length).toBeGreaterThanOrEqual(20_000);
    for (const level of LEVELS)
      expect(
        lessons.filter((lesson) => lesson.level === level).length,
      ).toBeGreaterThanOrEqual(20);
  });
  it("svaka objavljena lekcija ima vežbu, greške i sažetak", () => {
    for (const lesson of getAllLessons().filter(
      (l) => l.status === "published",
    )) {
      expect(lesson.sections.some((s) => s.type === "exercise")).toBe(true);
      expect(lesson.sections.some((s) => s.type === "common-mistakes")).toBe(
        true,
      );
      expect(lesson.sections.some((s) => s.type === "summary")).toBe(true);
    }
  });
  it("procena nivoa obuhvata svih sedam CEFR nivoa", () => {
    const questions = getPlacementQuestions();
    expect(questions).toHaveLength(14);
    expect(new Set(questions.map((question) => question.level))).toEqual(
      new Set(LEVELS),
    );
  });
});
