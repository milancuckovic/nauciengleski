import fs from "node:fs";
import path from "node:path";
import {
  dictionaryEntrySchema,
  grammarArticleSchema,
  lessonSchema,
  type DictionaryEntry,
  type GrammarArticle,
  type Lesson,
} from "@/schemas/content";
import type { Level } from "@/lib/constants";

const root = process.cwd();
function readJsonFiles(directory: string): unknown[] {
  const absolute = path.join(root, directory);
  if (!fs.existsSync(absolute)) return [];
  return fs
    .readdirSync(absolute, { recursive: true })
    .filter((name) => String(name).endsWith(".json"))
    .map(
      (name) =>
        JSON.parse(
          fs.readFileSync(path.join(absolute, String(name)), "utf8"),
        ) as unknown,
    );
}

export function getAllLessons(): Lesson[] {
  return readJsonFiles("content/lessons")
    .map((item) => lessonSchema.parse(item))
    .sort((a, b) => a.order - b.order);
}
export function getPublishedLessons(): Lesson[] {
  return getAllLessons().filter((lesson) => lesson.status === "published");
}
export function getLessonsByLevel(level: Level): Lesson[] {
  return getPublishedLessons().filter((lesson) => lesson.level === level);
}
export function getLesson(level: string, slug: string): Lesson | undefined {
  return getPublishedLessons().find(
    (lesson) => lesson.level === level && lesson.slug === slug,
  );
}
export function getLessonById(id: string): Lesson | undefined {
  return getPublishedLessons().find((lesson) => lesson.id === id);
}
export function getDictionary(): DictionaryEntry[] {
  return readJsonFiles("content/dictionary")
    .flatMap((file) => (Array.isArray(file) ? file : [file]))
    .map((item) => dictionaryEntrySchema.parse(item))
    .sort((a, b) => a.word.localeCompare(b.word));
}
export function getDictionaryEntry(slug: string): DictionaryEntry | undefined {
  return getDictionary().find((entry) => entry.slug === slug);
}
export function getDictionaryLetters(): string[] {
  return [
    ...new Set(getDictionary().map((entry) => entry.word[0].toLowerCase())),
  ]
    .filter((letter) => /^[a-z]$/.test(letter))
    .sort();
}
export function getDictionaryByLetter(letter: string): DictionaryEntry[] {
  return getDictionary().filter((entry) =>
    entry.word.toLowerCase().startsWith(letter.toLowerCase()),
  );
}
export function getGrammarArticles(): GrammarArticle[] {
  return readJsonFiles("content/grammar").map((item) =>
    grammarArticleSchema.parse(item),
  );
}
export function getGrammarArticle(slug: string): GrammarArticle | undefined {
  return getGrammarArticles().find((article) => article.slug === slug);
}
