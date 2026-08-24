import type { DictionaryEntry } from "@/schemas/content";

export function dictionaryEntryHref(entry: DictionaryEntry) {
  return entry.source
    ? `/recnik/pojam/?rec=${encodeURIComponent(entry.slug)}`
    : `/recnik/${entry.slug}/`;
}

export const QUALITY_LABELS: Record<
  NonNullable<DictionaryEntry["qualityStatus"]>,
  string
> = {
  curated: "Urednički obrađeno",
  "source-backed-example": "Izvor + dvojezični primer",
  "translation-source-only": "Izvorni prevod",
  "derived-form": "Izvedeni oblik",
};
