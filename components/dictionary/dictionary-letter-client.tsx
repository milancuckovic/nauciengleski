"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { withBasePath } from "@/lib/constants";
import { dictionaryEntryHref } from "@/lib/dictionary";
import type { DictionaryEntry } from "@/schemas/content";

const PAGE_SIZE = 48;

export function DictionaryLetterClient({ letter }: { letter: string }) {
  const [entries, setEntries] = useState<DictionaryEntry[]>([]);
  const [query, setQuery] = useState("");
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    fetch(withBasePath(`/dictionary/${letter}.json`))
      .then((response) => {
        if (!response.ok) throw new Error("Paket reči nije dostupan.");
        return response.json() as Promise<DictionaryEntry[]>;
      })
      .then(setEntries)
      .catch(() => setFailed(true))
      .finally(() => setLoading(false));
  }, [letter]);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase("en");
    if (!normalized) return entries;
    return entries.filter(
      (entry) =>
        entry.word.toLocaleLowerCase("en").includes(normalized) ||
        entry.translations.some((translation) =>
          translation.toLocaleLowerCase("sr").includes(normalized),
        ),
    );
  }, [entries, query]);

  if (loading)
    return <p className="mt-10 text-slate-500">Učitavam paket reči…</p>;
  if (failed)
    return (
      <p role="alert" className="mt-10 rounded-lg bg-rose-50 p-4 text-rose-800">
        Paket reči trenutno nije moguće učitati. Pokušaj da osvežiš stranicu.
      </p>
    );

  return (
    <div className="mt-10">
      <label htmlFor="letter-filter" className="font-bold">
        Filtriraj ovo slovo
      </label>
      <input
        id="letter-filter"
        type="search"
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
          setVisible(PAGE_SIZE);
        }}
        placeholder="Engleska reč ili srpski prevod…"
        className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 dark:border-slate-700 dark:bg-slate-900"
      />
      <p className="mt-3 text-sm text-slate-500" aria-live="polite">
        Prikazano {Math.min(visible, filtered.length)} od {filtered.length} reči
      </p>
      <div className="mt-4 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.slice(0, visible).map((entry) => (
          <Link
            key={entry.slug}
            href={dictionaryEntryHref(entry)}
            className="group flex items-start justify-between gap-4 border-b border-slate-200 py-4 dark:border-slate-800"
          >
            <span>
              <strong
                className="text-slate-950 group-hover:text-sky-700 dark:text-white"
                lang="en"
              >
                {entry.word}
              </strong>
              <span className="mt-1 block text-sm text-slate-500">
                {entry.translations.slice(0, 2).join(", ")}
              </span>
              {entry.formOf && (
                <span className="mt-1 block text-xs text-amber-700 dark:text-amber-300">
                  oblik od: {entry.formOf}
                </span>
              )}
            </span>
            <span className="rounded-full bg-slate-100 px-2 py-1 text-xs font-bold uppercase text-slate-500 dark:bg-slate-900">
              {entry.level}
            </span>
          </Link>
        ))}
      </div>
      {visible < filtered.length && (
        <button
          type="button"
          onClick={() => setVisible((current) => current + PAGE_SIZE)}
          className="button-secondary mt-8"
        >
          Prikaži još {Math.min(PAGE_SIZE, filtered.length - visible)} reči
        </button>
      )}
      {!filtered.length && (
        <p className="mt-8 rounded-lg bg-slate-100 p-5 dark:bg-slate-900">
          Nema reči koje odgovaraju ovom filteru.
        </p>
      )}
    </div>
  );
}
