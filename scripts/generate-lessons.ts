import fs from "node:fs";
import path from "node:path";
import { LEVELS, type Level } from "../lib/constants";

type CatalogItem = {
  existingSlug?: string;
  slug?: string;
  title?: string;
  titleSr?: string;
  description?: string;
  rule?: string;
  formula?: string;
  exampleEn?: string;
  exampleSr?: string;
  wrong?: string;
  correct?: string;
  why?: string;
};
const root = process.cwd();
type ExpansionTuple = [
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
];
const expansionFile = path.join(
  root,
  "content",
  "curriculum",
  "expansion.json",
);
const expansion = JSON.parse(fs.readFileSync(expansionFile, "utf8")) as Record<
  Level,
  ExpansionTuple[]
>;
function fromTuple(tuple: ExpansionTuple): CatalogItem {
  const [
    slug,
    title,
    titleSr,
    description,
    rule,
    formula,
    exampleEn,
    exampleSr,
    wrong,
    correct,
    why,
  ] = tuple;
  return {
    slug,
    title,
    titleSr,
    description,
    rule,
    formula,
    exampleEn,
    exampleSr,
    wrong,
    correct,
    why,
  };
}
const catalog = LEVELS.flatMap((level) => {
  const file = path.join(root, "content", "curriculum", `${level}.json`);
  const baseItems = JSON.parse(fs.readFileSync(file, "utf8")) as CatalogItem[];
  const items = [...baseItems, ...(expansion[level] ?? []).map(fromTuple)];
  if (items.length < 10)
    throw new Error(`${level} mora imati najmanje 10 lekcija u katalogu.`);
  return items.map((item, index) => ({ level, item, index: index + 1 }));
});

const records = catalog.map(({ level, item, index }, globalIndex) => {
  const id = `${level}-${String(index).padStart(2, "0")}`;
  if (item.existingSlug) {
    const file = path.join(
      root,
      "content",
      "lessons",
      level,
      `${item.existingSlug}.json`,
    );
    const lesson = JSON.parse(fs.readFileSync(file, "utf8"));
    return { lesson: { ...lesson, id, order: globalIndex + 1 }, file };
  }
  const required = [
    "slug",
    "title",
    "titleSr",
    "description",
    "rule",
    "formula",
    "exampleEn",
    "exampleSr",
    "wrong",
    "correct",
    "why",
  ] as const;
  for (const field of required)
    if (!item[field]) throw new Error(`${level}-${index}: nedostaje ${field}.`);
  const seoDescription =
    `${item.description} Jasno objašnjenje na srpskom sa prirodnim primerom, čestom greškom i kratkom proverom znanja.`.slice(
      0,
      165,
    );
  const lesson = {
    id,
    slug: item.slug,
    level,
    order: globalIndex + 1,
    title: item.title,
    titleSr: item.titleSr,
    description: item.description,
    prerequisites: [],
    tags: [item.titleSr, "program"],
    grammarTopics: [item.slug],
    sections: [
      {
        type: "introduction",
        title: "Šta ćeš naučiti",
        body: [item.description],
      },
      { type: "explanation", title: "Pravilo i značenje", body: [item.rule] },
      { type: "formula", title: "Obrazac", formula: item.formula },
      {
        type: "examples",
        title: "Primer u kontekstu",
        examples: [{ en: item.exampleEn, sr: item.exampleSr }],
      },
      {
        type: "serbian-speaker-note",
        title: "Obrati pažnju",
        body: [item.why],
      },
      {
        type: "common-mistakes",
        title: "Česta greška",
        mistakes: [
          { wrong: item.wrong, correct: item.correct, explanation: item.why },
        ],
      },
      {
        type: "exercise",
        title: "Proveri razumevanje",
        questions: [
          {
            id: "q1",
            prompt: "Izaberi pravilnu rečenicu.",
            options: [item.wrong, item.correct],
            correctAnswer: item.correct,
            explanation: item.why,
          },
          {
            id: "q2",
            prompt: "Koji obrazac pripada ovoj temi?",
            options: [item.formula, `Pogrešan obrazac: ${item.wrong}`],
            correctAnswer: item.formula,
            explanation: `Za temu „${item.titleSr}” koristi se obrazac: ${item.formula}`,
          },
          {
            id: "q3",
            prompt: "Koje objašnjenje pravila je tačno?",
            options: [
              item.rule,
              "Ova konstrukcija se ne koristi u savremenom engleskom jeziku.",
            ],
            correctAnswer: item.rule,
            explanation: item.rule,
          },
        ],
      },
      { type: "summary", title: "Zapamti", items: [item.rule, item.formula] },
    ],
    previousLesson: null,
    nextLesson: null,
    relatedWords: [],
    seo: {
      title: `${item.titleSr} — engleski ${level.toUpperCase()}`.slice(0, 68),
      description: seoDescription,
    },
    status: "published",
    review: {
      contentReviewed: true,
      reviewedBy: "Automatska sadržajna provera portala",
      reviewedAt: "2026-08-24",
    },
  };
  const file = path.join(
    root,
    "content",
    "lessons",
    level as Level,
    `${item.slug}.json`,
  );
  return { lesson, file };
});

for (let index = 0; index < records.length; index++) {
  const current = records[index].lesson;
  current.previousLesson = index ? records[index - 1].lesson.id : null;
  current.nextLesson =
    index < records.length - 1 ? records[index + 1].lesson.id : null;
  if (index) current.prerequisites = [records[index - 1].lesson.id];
}
for (const { lesson, file } of records) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, `${JSON.stringify(lesson, null, 2)}\n`);
}
const manifest = {
  version: 2,
  updatedAt: "2026-08-24",
  definition: {
    planned: "Tema je u planu.",
    draft: "Tekst se piše.",
    reviewed:
      "Tekst je prošao evidentiranu proveru; vrsta provere je navedena uz lekciju.",
    published: "Lekcija je javno dostupna i prošla je validaciju.",
  },
  reviewPolicy:
    "Automatska sadržajna provera potvrđuje strukturu i osnovnu doslednost, ali nije zamena za nezavisnu stručnu recenziju.",
  totals: {
    lessons: records.length,
    published: records.filter((record) => record.lesson.status === "published")
      .length,
    automatedContentChecks: records.filter((record) =>
      record.lesson.review.reviewedBy?.startsWith("Automatska"),
    ).length,
  },
  levels: Object.fromEntries(
    LEVELS.map((level) => {
      const lessons = records
        .filter((record) => record.lesson.level === level)
        .map((record) => ({
          id: record.lesson.id,
          slug: record.lesson.slug,
          title: record.lesson.title,
          titleSr: record.lesson.titleSr,
          status: record.lesson.status,
          reviewedBy: record.lesson.review.reviewedBy,
          reviewedAt: record.lesson.review.reviewedAt,
        }));
      return [
        level,
        {
          total: lessons.length,
          published: lessons.filter((lesson) => lesson.status === "published")
            .length,
          lessons,
        },
      ];
    }),
  ),
};
const manifestDir = path.join(root, "content", "manifests");
fs.mkdirSync(manifestDir, { recursive: true });
fs.writeFileSync(
  path.join(manifestDir, "curriculum.json"),
  `${JSON.stringify(manifest, null, 2)}\n`,
);
const grammarManifest = {
  version: 1,
  updatedAt: "2026-08-24",
  note: "Gramatički program je raspoređen kroz CEFR lekcije; posebni referentni članci dopunjuju poređenja koja prelaze jedan nivo.",
  levels: Object.fromEntries(
    LEVELS.map((level) => [
      level,
      records
        .filter((record) => record.lesson.level === level)
        .map((record) => ({
          slug: record.lesson.slug,
          title: record.lesson.titleSr,
          lessonHref: `/nivoi/${level}/${record.lesson.slug}/`,
          status: record.lesson.status,
        })),
    ]),
  ),
};
fs.writeFileSync(
  path.join(manifestDir, "grammar.json"),
  `${JSON.stringify(grammarManifest, null, 2)}\n`,
);
const quizManifest = {
  version: 1,
  updatedAt: "2026-08-24",
  storage: "localStorage only",
  placementTest: {
    levels: LEVELS,
    questionsPerLevel: 2,
    totalQuestions: LEVELS.length * 2,
  },
  levelQuizzes: Object.fromEntries(
    LEVELS.map((level) => {
      const questions = records
        .filter((record) => record.lesson.level === level)
        .flatMap((record) =>
          record.lesson.sections
            .filter((section: { type: string }) => section.type === "exercise")
            .flatMap(
              (section: { questions?: unknown[] }) => section.questions ?? [],
            ),
        );
      return [
        level,
        {
          availableQuestions: questions.length,
          testLength: Math.min(15, questions.length),
          href: `/kvizovi/${level}/`,
        },
      ];
    }),
  ),
};
fs.writeFileSync(
  path.join(manifestDir, "quiz.json"),
  `${JSON.stringify(quizManifest, null, 2)}\n`,
);
console.log(
  `Generisano i povezano ${records.length} lekcija iz CEFR kataloga.`,
);
