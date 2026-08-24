"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { DictionaryEntryView } from "@/components/dictionary/dictionary-entry-view";
import { withBasePath } from "@/lib/constants";
import type { DictionaryEntry } from "@/schemas/content";

export function DictionaryEntryClient() {
  const searchParams = useSearchParams();
  const slug = searchParams.get("rec")?.toLowerCase() ?? "";
  const validSlug = /^[a-z0-9-]+$/.test(slug);
  const [entry, setEntry] = useState<DictionaryEntry>();
  const [loading, setLoading] = useState(validSlug);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    if (!validSlug) return;
    const letter = slug[0];
    fetch(withBasePath(`/dictionary/${letter}.json`))
      .then((response) => {
        if (!response.ok) throw new Error("Paket reči nije pronađen.");
        return response.json() as Promise<DictionaryEntry[]>;
      })
      .then((entries) => {
        const found = entries.find((candidate) => candidate.slug === slug);
        if (found) setEntry(found);
        else setMissing(true);
      })
      .catch(() => setMissing(true))
      .finally(() => setLoading(false));
  }, [slug, validSlug]);

  if (entry) return <DictionaryEntryView entry={entry} />;
  return (
    <div className="content-width px-4 py-20 text-center sm:px-6">
      <p className="eyebrow">Veliki rečnik</p>
      <h1 className="mt-3 text-3xl font-black">
        {loading ? "Učitavam reč…" : "Reč nije pronađena"}
      </h1>
      {(missing || !validSlug) && (
        <p className="mt-4 text-slate-600 dark:text-slate-300">
          Proveri adresu ili pronađi pojam preko pretrage.
        </p>
      )}
      <Link href="/pretraga/" className="button-primary mt-7">
        Pretraži rečnik
      </Link>
    </div>
  );
}
