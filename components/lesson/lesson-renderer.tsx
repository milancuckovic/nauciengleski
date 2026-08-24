import type { LessonSection } from "@/schemas/content";
import { Exercise } from "./exercise";
import { SpeechButton } from "./speech-button";

function Paragraphs({ body }: { body?: string[] }) {
  return body?.map((text, index) => (
    <p
      key={index}
      className="mt-3 leading-8 text-slate-700 dark:text-slate-300"
    >
      {text}
    </p>
  ));
}
export function LessonRenderer({
  sections,
  lessonId,
}: {
  sections: LessonSection[];
  lessonId?: string;
}) {
  return (
    <div className="space-y-12">
      {sections.map((section, index) => {
        const title = section.title && (
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-950 dark:text-white">
            {section.title}
          </h2>
        );
        switch (section.type) {
          case "introduction":
          case "explanation":
          case "rule":
          case "comparison":
            return (
              <section key={index}>
                {title}
                <Paragraphs body={section.body} />
              </section>
            );
          case "formula":
            return (
              <section key={index}>
                {title}
                <div className="mt-4 overflow-x-auto rounded-lg border-l-4 border-sky-500 bg-sky-50 p-5 font-mono font-semibold text-sky-950 dark:bg-sky-950/50 dark:text-sky-100">
                  {section.formula}
                </div>
              </section>
            );
          case "examples":
            return (
              <section key={index}>
                {title}
                <div className="mt-5 divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800 dark:border-slate-800">
                  {section.examples?.map((example, i) => (
                    <div key={i} className="py-5">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <p
                          lang="en"
                          className="text-lg font-semibold text-slate-950 dark:text-white"
                        >
                          {example.en}
                        </p>
                        <SpeechButton text={example.en} />
                      </div>
                      <p className="mt-1 text-slate-600 dark:text-slate-400">
                        {example.sr}
                      </p>
                      {example.note && (
                        <p className="mt-2 text-sm italic text-sky-800 dark:text-sky-300">
                          {example.note}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            );
          case "serbian-speaker-note":
            return (
              <aside
                key={index}
                className="rounded-xl border border-sky-200 bg-sky-50 p-6 dark:border-sky-900 dark:bg-sky-950/40"
              >
                <p className="eyebrow">Za govornike srpskog</p>
                {title}
                <Paragraphs body={section.body} />
              </aside>
            );
          case "common-mistakes":
            return (
              <section key={index}>
                {title}
                <div className="mt-5 space-y-5">
                  {section.mistakes?.map((mistake, i) => (
                    <div key={i} className="border-l-4 border-rose-400 pl-5">
                      <p
                        className="text-rose-700 line-through decoration-2 dark:text-rose-300"
                        lang="en"
                      >
                        {mistake.wrong}
                      </p>
                      <p
                        className="mt-1 font-bold text-emerald-700 dark:text-emerald-300"
                        lang="en"
                      >
                        ✓ {mistake.correct}
                      </p>
                      <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
                        {mistake.explanation}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            );
          case "exercise":
            return (
              <section
                key={index}
                className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-6 dark:border-emerald-900 dark:bg-emerald-950/20"
              >
                {title}
                {section.questions && (
                  <Exercise questions={section.questions} lessonId={lessonId} />
                )}
              </section>
            );
          case "summary":
            return (
              <section
                key={index}
                className="rounded-xl bg-slate-100 p-6 dark:bg-slate-900"
              >
                {title}
                <ul className="mt-4 space-y-2">
                  {section.items?.map((item, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="font-bold text-sky-600">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            );
        }
      })}
    </div>
  );
}
