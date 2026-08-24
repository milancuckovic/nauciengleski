"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import MiniSearch from "minisearch";
import { withBasePath } from "@/lib/constants";

type RecordItem = {
  id: string;
  type: string;
  title: string;
  subtitle: string;
  text: string;
  href: string;
  level: string;
};
export function SearchClient() {
  const [items, setItems] = useState<RecordItem[]>([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetch(withBasePath("/search-index.json"))
      .then((r) => r.json() as Promise<RecordItem[]>)
      .then((records) => {
        setItems(records);
        const initialQuery = new URLSearchParams(window.location.search).get(
          "q",
        );
        if (initialQuery) setQuery(initialQuery);
      })
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  }, []);
  const mini = useMemo(() => {
    const m = new MiniSearch<RecordItem>({
      fields: ["title", "subtitle", "text"],
      storeFields: ["type", "title", "subtitle", "href", "level"],
      searchOptions: {
        prefix: true,
        fuzzy: 0.2,
        boost: { title: 3, subtitle: 2 },
      },
    });
    m.addAll(items);
    return m;
  }, [items]);
  const results = query.trim().length >= 2 ? mini.search(query) : [];
  return (
    <div>
      <label htmlFor="site-search" className="sr-only">
        Pojam za pretragu
      </label>
      <input
        id="site-search"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        autoFocus
        placeholder="Na primer: present perfect, ime, članovi…"
        className="w-full rounded-xl border border-slate-300 bg-white px-5 py-4 text-lg shadow-soft placeholder:text-slate-400 dark:border-slate-700 dark:bg-slate-900"
      />
      <p aria-live="polite" className="mt-3 text-sm text-slate-500">
        {loading
          ? "Učitavam mali indeks…"
          : query.length < 2
            ? "Unesi najmanje dva znaka."
            : `${results.length} rezultata`}
      </p>
      <div className="mt-6 divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800 dark:border-slate-800">
        {results.map((result) => (
          <Link
            key={result.id}
            href={String(result.href)}
            className="group grid gap-2 py-5 sm:grid-cols-[1fr_auto]"
          >
            <span>
              <span className="text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                {String(result.type)} · {String(result.level)}
              </span>
              <strong className="mt-1 block text-lg text-slate-950 group-hover:text-sky-700 dark:text-white">
                {String(result.title)}
              </strong>
              <span className="mt-1 block text-slate-600 dark:text-slate-400">
                {String(result.subtitle)}
              </span>
            </span>
            <span className="font-bold text-sky-700">Otvori →</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
