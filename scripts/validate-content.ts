import {
  getAllLessons,
  getDictionary,
  getGrammarArticles,
} from "../lib/content";
import { LEVELS } from "../lib/constants";
import fs from "node:fs";
import path from "node:path";

function duplicates(values: string[]) {
  return [
    ...new Set(
      values.filter((value, index) => values.indexOf(value) !== index),
    ),
  ];
}
const errors: string[] = [];
try {
  const lessons = getAllLessons();
  const dictionary = getDictionary();
  getGrammarArticles();
  for (const [label, values] of [
    ["ID lekcije", lessons.map((x) => x.id)],
    ["slug lekcije", lessons.map((x) => `${x.level}/${x.slug}`)],
    [
      "osnovni oblik reči",
      dictionary.map((x) => x.word.toLocaleLowerCase("en")),
    ],
  ] as const) {
    const found = duplicates([...values]);
    if (found.length) errors.push(`Dupliran ${label}: ${found.join(", ")}`);
  }
  const ids = new Set(lessons.map((x) => x.id));
  for (const lesson of lessons)
    for (const [field, target] of [
      ["previousLesson", lesson.previousLesson],
      ["nextLesson", lesson.nextLesson],
    ] as const)
      if (target && !ids.has(target))
        errors.push(
          `${lesson.id}: ${field} pokazuje na nepostojeću lekciju ${target}.`,
        );
  for (const lesson of lessons) {
    if (lesson.nextLesson) {
      const next = lessons.find((x) => x.id === lesson.nextLesson);
      if (next?.previousLesson !== lesson.id)
        errors.push(
          `${lesson.id} i ${next?.id}: veze prethodna/sledeća nisu recipročne.`,
        );
    }
  }
  for (const level of LEVELS)
    if (lessons.filter((x) => x.level === level).length < 20)
      errors.push(`Nivo ${level} mora imati najmanje 20 lekcija.`);
  if (dictionary.length < 20_000)
    errors.push("Rečnik mora imati najmanje 20.000 jedinstvenih unosa.");
  const manifest = JSON.parse(
    fs.readFileSync(
      path.join(process.cwd(), "content", "manifests", "curriculum.json"),
      "utf8",
    ),
  );
  if (manifest.totals.lessons !== lessons.length)
    errors.push(
      `Manifest navodi ${manifest.totals.lessons} lekcija, a pronađeno je ${lessons.length}.`,
    );
  for (const level of LEVELS) {
    const actual = lessons.filter((lesson) => lesson.level === level);
    const listed = manifest.levels[level]?.lessons ?? [];
    if (listed.length !== actual.length)
      errors.push(
        `Manifest nivoa ${level} nije usklađen: ${listed.length}/${actual.length}.`,
      );
    for (const lesson of actual)
      if (
        !listed.some(
          (item: { id: string; slug: string }) =>
            item.id === lesson.id && item.slug === lesson.slug,
        )
      )
        errors.push(`Manifest ne sadrži ${lesson.id}/${lesson.slug}.`);
  }
  const dictionaryManifest = JSON.parse(
    fs.readFileSync(
      path.join(process.cwd(), "content", "manifests", "dictionary.json"),
      "utf8",
    ),
  );
  if (dictionaryManifest.total !== dictionary.length)
    errors.push(
      `Manifest rečnika navodi ${dictionaryManifest.total}, a pronađeno je ${dictionary.length} reči.`,
    );
  const publicManifest = JSON.parse(
    fs.readFileSync(
      path.join(process.cwd(), "public", "dictionary", "manifest.json"),
      "utf8",
    ),
  );
  const publicTotal = Object.values(
    publicManifest.letters as Record<string, number>,
  ).reduce((total, count) => total + count, 0);
  if (
    publicManifest.total !== dictionary.length ||
    publicTotal !== dictionary.length
  )
    errors.push(
      `Javni paketi rečnika nisu usklađeni: manifest ${publicManifest.total}, slova ${publicTotal}, sadržaj ${dictionary.length}.`,
    );
  if (errors.length) throw new Error(errors.join("\n"));
  console.log(
    `Sadržaj je ispravan: ${lessons.length} lekcija, ${dictionary.length} reči.`,
  );
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
}
