import type { Metadata } from "next";
import { PronunciationLab } from "@/components/lesson/pronunciation-lab";
export const metadata: Metadata = {
  title: "Vežbanje engleskog izgovora",
  description:
    "Poslušajte britanski i američki izgovor engleskih reči i rečenica pomoću glasova dostupnih u vašem browseru.",
  alternates: { canonical: "/izgovor/" },
};
export default function PronunciationPage() {
  return (
    <article className="content-width px-4 py-16 sm:px-6">
      <p className="eyebrow">Poslušaj i ponovi</p>
      <h1 className="mt-3 text-4xl font-black text-slate-950 dark:text-white">
        Vežbanje izgovora
      </h1>
      <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">
        Upiši engleski tekst, izaberi britansku ili američku varijantu i ponovi
        naglas. Snimanje glasa nije potrebno.
      </p>
      <div className="mt-9">
        <PronunciationLab />
      </div>
      <section className="mt-12">
        <h2 className="text-2xl font-black">
          Četiri izazova za govornike srpskog
        </h2>
        <div className="mt-6 space-y-6">
          {[
            [
              "/θ/ u think",
              "Vrh jezika blago izlazi između zuba; vazduh prolazi bez glasa. Nemoj ga zameniti glasom t ili f.",
            ],
            [
              "/ð/ u this",
              "Položaj jezika je sličan, ali glasne žice rade. Ovo nije srpsko d.",
            ],
            [
              "/w/ u we",
              "Usne se zaokruže kao za u, pa brzo prelaze u sledeći glas. Zubi ne dodiruju donju usnu kao kod v.",
            ],
            [
              "w i v",
              "Uporedi west i vest. Kod w usne se zaokruže; kod v gornji zubi dodiruju donju usnu.",
            ],
          ].map(([t, d]) => (
            <div key={t} className="border-l-4 border-sky-400 pl-5">
              <h3 className="font-bold text-slate-950 dark:text-white">{t}</h3>
              <p className="mt-2 leading-7 text-slate-600 dark:text-slate-400">
                {d}
              </p>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}
