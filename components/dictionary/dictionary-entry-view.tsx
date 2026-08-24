import Link from "next/link";
import { SpeechButton } from "@/components/lesson/speech-button";
import { LEVEL_META } from "@/lib/constants";
import { QUALITY_LABELS } from "@/lib/dictionary";
import type { DictionaryEntry } from "@/schemas/content";

export function DictionaryEntryView({ entry }: { entry: DictionaryEntry }) {
  return (
    <article className="content-width px-4 py-12 sm:px-6">
      <nav className="text-sm text-slate-500" aria-label="Breadcrumb">
        <Link href="/">Početna</Link> / <Link href="/recnik/">Rečnik</Link> /{" "}
        {entry.word}
      </nav>
      <header className="mt-9 border-b border-slate-200 pb-8 dark:border-slate-800">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-sky-100 px-3 py-1 text-sm font-bold text-sky-800 dark:bg-sky-900 dark:text-sky-200">
            {LEVEL_META[entry.level].label}
          </span>
          <span className="text-sm italic text-slate-500">
            {entry.partOfSpeech}
          </span>
          {entry.qualityStatus && (
            <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900 dark:bg-amber-950 dark:text-amber-200">
              {QUALITY_LABELS[entry.qualityStatus]}
            </span>
          )}
        </div>
        <h1
          className="mt-4 text-5xl font-black text-slate-950 dark:text-white"
          lang="en"
        >
          {entry.word}
        </h1>
        {entry.phonetic && (
          <p className="mt-2 font-mono text-lg text-slate-500">
            {entry.phonetic}
          </p>
        )}
        <div className="mt-5 flex flex-wrap gap-2">
          <SpeechButton text={entry.word} locale="en-GB" compact />
          <SpeechButton text={entry.word} locale="en-US" compact />
        </div>
      </header>
      <section className="py-8">
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">
          Značenje
        </h2>
        <p className="mt-3 text-2xl font-bold text-slate-950 dark:text-white">
          {entry.translations.join(" · ")}
        </p>
        {entry.formOf && (
          <p className="mt-3 text-sm text-amber-800 dark:text-amber-200">
            Gramatički oblik osnovne reči: <strong>{entry.formOf}</strong>
          </p>
        )}
        {entry.definitionEn && (
          <div className="mt-6 rounded-xl bg-slate-100 p-5 dark:bg-slate-900">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">
              English definition
            </h2>
            <p lang="en" className="mt-2 leading-7">
              {entry.definitionEn}
            </p>
          </div>
        )}
        {entry.irregularForms && (
          <p className="mt-4 rounded-md bg-slate-100 p-3 font-mono dark:bg-slate-900">
            Oblici: {entry.irregularForms.join(" — ")}
          </p>
        )}
      </section>
      <section className="border-t border-slate-200 py-8 dark:border-slate-800">
        <h2 className="text-2xl font-black">Primeri</h2>
        {entry.examples.length ? (
          <div className="mt-5 space-y-6">
            {entry.examples.map((example, index) => (
              <div key={index}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <p className="text-lg font-bold" lang="en">
                    {example.en}
                  </p>
                  <SpeechButton text={example.en} />
                </div>
                {example.sr ? (
                  <p className="mt-1 text-slate-600 dark:text-slate-400">
                    {example.sr}
                  </p>
                ) : (
                  <p className="mt-1 text-sm italic text-amber-700 dark:text-amber-300">
                    Srpski prevod ovog primera čeka uredničku proveru.
                  </p>
                )}
                {example.attribution && (
                  <p className="mt-2 text-xs text-slate-400">
                    Primer: {example.attribution}
                  </p>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-4 text-slate-500">
            Proveren primer za ovaj oblik još nije dodat.
          </p>
        )}
      </section>
      <div className="grid gap-8 border-t border-slate-200 py-8 dark:border-slate-800 sm:grid-cols-2">
        <section>
          <h2 className="font-bold">Česte kombinacije</h2>
          {entry.collocations.length ? (
            <ul className="mt-3 space-y-2 text-slate-600 dark:text-slate-400">
              {entry.collocations.map((collocation) => (
                <li key={collocation} lang="en">
                  • {collocation}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-sm text-slate-500">
              Još nisu evidentirane.
            </p>
          )}
        </section>
        <section>
          <h2 className="font-bold">Povezane reči</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {entry.relatedWords.map((word) => (
              <span
                key={word}
                className="rounded-full border border-slate-300 px-3 py-1 text-sm dark:border-slate-700"
              >
                {word}
              </span>
            ))}
          </div>
        </section>
      </div>
      {entry.usageNote && (
        <aside className="rounded-xl bg-sky-50 p-6 dark:bg-sky-950/40">
          <h2 className="font-bold">Napomena o kvalitetu i upotrebi</h2>
          <p className="mt-2 leading-7 text-slate-700 dark:text-slate-300">
            {entry.usageNote}
          </p>
        </aside>
      )}
      <div className="mt-6 space-y-2 text-xs leading-5 text-slate-500">
        {entry.source && (
          <p>
            Prevod: <SourceLink source={entry.source} />
          </p>
        )}
        {entry.lexicalSource && (
          <p>
            Definicija ili primer: <SourceLink source={entry.lexicalSource} />
          </p>
        )}
      </div>
    </article>
  );
}

function SourceLink({
  source,
}: {
  source: NonNullable<DictionaryEntry["source"]>;
}) {
  return (
    <>
      <a
        href={source.url}
        className="underline hover:text-sky-700"
        rel="license"
      >
        {source.name}
      </a>{" "}
      · {source.license}
    </>
  );
}
