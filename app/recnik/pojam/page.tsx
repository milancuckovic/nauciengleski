import type { Metadata } from "next";
import { Suspense } from "react";
import { DictionaryEntryClient } from "@/components/dictionary/dictionary-entry-client";

export const metadata: Metadata = {
  title: "Pojam iz velikog englesko-srpskog rečnika",
  description:
    "Značenje, vrsta reči, engleska definicija, primeri i transparentno navedeni izvori iz velikog englesko-srpskog rečnika.",
  robots: { index: false, follow: true },
};

export default function DictionaryTermPage() {
  return (
    <Suspense
      fallback={
        <p className="container-page py-20 text-slate-500">Učitavam reč…</p>
      }
    >
      <DictionaryEntryClient />
    </Suspense>
  );
}
