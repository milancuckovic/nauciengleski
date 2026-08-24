import fs from "node:fs";
import path from "node:path";
import { getDictionary, getPublishedLessons } from "../lib/content";
import { dictionaryEntryHref } from "../lib/dictionary";

const records = [
  ...getPublishedLessons().map((lesson) => ({
    id: `lesson:${lesson.id}`,
    type: "Lekcija",
    title: lesson.title,
    subtitle: lesson.titleSr,
    text: `${lesson.description} ${lesson.tags.join(" ")}`,
    href: `/nivoi/${lesson.level}/${lesson.slug}/`,
    level: lesson.level.toUpperCase(),
  })),
  ...getDictionary().map((entry) => ({
    id: `word:${entry.slug}`,
    type: "Reč",
    title: entry.word,
    subtitle: entry.translations.join(", "),
    text: `${entry.partOfSpeech} ${entry.collocations.join(" ")} ${entry.formOf ?? ""}`,
    href: dictionaryEntryHref(entry),
    level: entry.level.toUpperCase(),
  })),
];
fs.mkdirSync(path.join(process.cwd(), "public"), { recursive: true });
fs.writeFileSync(
  path.join(process.cwd(), "public/search-index.json"),
  JSON.stringify(records),
);
console.log(`Generisan kompaktan indeks sa ${records.length} zapisa.`);
