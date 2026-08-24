import { z } from "zod";
import { LEVELS } from "@/lib/constants";

export const levelSchema = z.enum(LEVELS);
const exampleSchema = z.object({
  en: z.string().min(1),
  sr: z.string().min(1),
  note: z.string().optional(),
  attribution: z.string().optional(),
});
const dictionaryExampleSchema = exampleSchema.extend({
  sr: z.string().min(1).optional(),
});
const mistakeSchema = z.object({
  wrong: z.string().min(1),
  correct: z.string().min(1),
  explanation: z.string().min(1),
});
const questionSchema = z
  .object({
    id: z.string().min(1),
    prompt: z.string().min(1),
    options: z.array(z.string().min(1)).min(2),
    correctAnswer: z.string().min(1),
    explanation: z.string().min(1),
  })
  .superRefine((value, ctx) => {
    if (!value.options.includes(value.correctAnswer))
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Tačan odgovor mora biti među ponuđenim odgovorima.",
        path: ["correctAnswer"],
      });
  });

export const lessonSectionSchema = z
  .object({
    type: z.enum([
      "introduction",
      "explanation",
      "rule",
      "formula",
      "examples",
      "comparison",
      "serbian-speaker-note",
      "common-mistakes",
      "exercise",
      "summary",
    ]),
    title: z.string().min(1).optional(),
    body: z.array(z.string().min(1)).optional(),
    formula: z.string().min(1).optional(),
    examples: z.array(exampleSchema).optional(),
    mistakes: z.array(mistakeSchema).optional(),
    questions: z.array(questionSchema).optional(),
    items: z.array(z.string().min(1)).optional(),
  })
  .superRefine((section, ctx) => {
    const required: Partial<Record<typeof section.type, keyof typeof section>> =
      {
        examples: "examples",
        "common-mistakes": "mistakes",
        exercise: "questions",
        formula: "formula",
        summary: "items",
      };
    const field = required[section.type];
    if (field && !section[field])
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: `Sekcija ${section.type} zahteva polje ${field}.`,
        path: [field],
      });
  });

export const lessonSchema = z
  .object({
    id: z.string().min(1),
    slug: z.string().regex(/^[a-z0-9-]+$/),
    level: levelSchema,
    order: z.number().int().positive(),
    title: z.string().min(1),
    titleSr: z.string().min(1),
    description: z.string().min(1),
    prerequisites: z.array(z.string()),
    tags: z.array(z.string().min(1)).min(1),
    grammarTopics: z.array(z.string()),
    sections: z.array(lessonSectionSchema).min(4),
    previousLesson: z.string().nullable(),
    nextLesson: z.string().nullable(),
    relatedWords: z.array(z.string()).default([]),
    seo: z.object({
      title: z.string().min(10).max(70),
      description: z.string().min(50).max(170),
    }),
    status: z.enum(["draft", "reviewed", "published"]),
    review: z.object({
      contentReviewed: z.boolean(),
      reviewedBy: z.string().min(1).nullable(),
      reviewedAt: z.string().date().nullable(),
    }),
  })
  .superRefine((lesson, ctx) => {
    if (
      lesson.status === "published" &&
      (!lesson.review.contentReviewed ||
        !lesson.review.reviewedBy ||
        !lesson.review.reviewedAt)
    )
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Objavljena lekcija mora imati kompletnu sadržajnu proveru.",
        path: ["review"],
      });
  });

export const dictionaryEntrySchema = z.object({
  word: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  level: levelSchema,
  partOfSpeech: z.string().min(1),
  phonetic: z.string().optional(),
  translations: z.array(z.string().min(1)).min(1),
  irregularForms: z.array(z.string()).optional(),
  examples: z.array(dictionaryExampleSchema),
  relatedWords: z.array(z.string()),
  collocations: z.array(z.string()),
  definitionEn: z.string().optional(),
  formOf: z.string().optional(),
  qualityStatus: z
    .enum([
      "curated",
      "source-backed-example",
      "translation-source-only",
      "derived-form",
    ])
    .optional(),
  usageNote: z.string().optional(),
  source: z
    .object({ name: z.string(), url: z.string().url(), license: z.string() })
    .optional(),
  lexicalSource: z
    .object({ name: z.string(), url: z.string().url(), license: z.string() })
    .optional(),
});

export const grammarArticleSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(1),
  description: z.string().min(1),
  levels: z.array(levelSchema).min(1),
  topics: z.array(z.string().min(1)).min(1),
  sections: z.array(lessonSectionSchema).min(3),
  seo: z.object({
    title: z.string().min(10).max(70),
    description: z.string().min(50).max(170),
  }),
});

export type Lesson = z.infer<typeof lessonSchema>;
export type LessonSection = z.infer<typeof lessonSectionSchema>;
export type DictionaryEntry = z.infer<typeof dictionaryEntrySchema>;
export type GrammarArticle = z.infer<typeof grammarArticleSchema>;
