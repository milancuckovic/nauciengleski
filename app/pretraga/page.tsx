import type { Metadata } from "next";
import { SearchClient } from "@/components/search/search-client";
import Link from "next/link";
export const metadata: Metadata = {
  title: "Pretraga",
  description:
    "Pretražite lekcije engleskog jezika, gramatičke teme i englesko-srpski rečnik bez slanja podataka na server.",
  alternates: { canonical: "/pretraga/" },
};
export default function SearchPage() {
  return (
    <div className="content-width px-4 py-16 sm:px-6">
      <p className="eyebrow">Lokalna pretraga</p>
      <h1 className="mt-3 text-4xl font-black text-slate-950 dark:text-white">
        Šta želiš da naučiš?
      </h1>
      <p className="mb-8 mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">
        Indeks se učitava tek sada i pretraga ostaje u tvom browseru.
      </p>
      <SearchClient />
      <noscript>
        <div className="mt-8 rounded-lg bg-amber-50 p-5 text-amber-900">
          Interaktivna pretraga zahteva JavaScript. Možeš koristiti{" "}
          <Link href="/nivoi/" className="font-bold underline">
            program po nivoima
          </Link>
          ,{" "}
          <Link href="/gramatika/" className="font-bold underline">
            indeks gramatike
          </Link>{" "}
          ili{" "}
          <Link href="/recnik/" className="font-bold underline">
            rečnik
          </Link>
          .
        </div>
      </noscript>
    </div>
  );
}
