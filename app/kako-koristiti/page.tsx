import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = {
  title: "Kako koristiti portal",
  description:
    "Kratko uputstvo za izbor nivoa, redosled lekcija, vežbanje izgovora i korišćenje rečnika na portalu Nauči engleski.",
  alternates: { canonical: "/kako-koristiti/" },
};
export default function HowToPage() {
  return (
    <article className="content-width px-4 py-16 sm:px-6">
      <p className="eyebrow">Jednostavan početak</p>
      <h1 className="mt-3 text-4xl font-black text-slate-950 dark:text-white">
        Kako koristiti portal
      </h1>
      <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">
        Nema naloga ni obaveznog tempa. Izaberi nivo i prati predloženi redosled
        ili otvori temu koja ti trenutno treba.
      </p>
      <ol className="mt-10 space-y-8">
        {[
          [
            "1",
            "Proceni polaznu tačku",
            "Uradi kratku procenu kroz svih sedam nivoa ili izaberi Pre-A1 ako tek počinješ.",
          ],
          [
            "2",
            "Pročitaj primer naglas",
            "Najpre poslušaj britanski ili američki izgovor, a zatim ponovi rečenicu bez žurbe.",
          ],
          [
            "3",
            "Uradi kratku proveru",
            "Izaberi odgovor i pročitaj objašnjenje čak i kada odgovoriš tačno.",
          ],
          [
            "4",
            "Nastavi kada ti odgovara",
            "Koristi vezu za sledeću lekciju. Browser bookmark je dovoljan da zapamtiš gde si stao/la.",
          ],
        ].map(([n, t, d]) => (
          <li key={n} className="grid grid-cols-[3rem_1fr] gap-4">
            <span className="grid size-12 place-items-center rounded-full bg-sky-100 text-lg font-black text-sky-700 dark:bg-sky-900 dark:text-sky-200">
              {n}
            </span>
            <div>
              <h2 className="text-xl font-bold text-slate-950 dark:text-white">
                {t}
              </h2>
              <p className="mt-2 leading-7 text-slate-600 dark:text-slate-400">
                {d}
              </p>
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-12 rounded-xl bg-sky-50 p-6 dark:bg-sky-950/40">
        <h2 className="font-bold text-slate-950 dark:text-white">
          Ne znaš nivo?
        </h2>
        <p className="mt-2 text-slate-600 dark:text-slate-300">
          Test od 14 pitanja daje orijentacionu preporuku i vodi te direktno na
          odgovarajući nivo. Nije zamena za zvanični sertifikat.
        </p>
        <Link href="/kvizovi/provera-nivoa/" className="button-primary mt-5">
          Pokreni procenu nivoa
        </Link>
      </div>
    </article>
  );
}
