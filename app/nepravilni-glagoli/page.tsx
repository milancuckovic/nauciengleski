import type { Metadata } from "next";
import { getDictionary } from "@/lib/content";
import { SpeechButton } from "@/components/lesson/speech-button";
export const metadata: Metadata = {
  title: "Nepravilni glagoli",
  description:
    "Pregled engleskih nepravilnih glagola sa osnovnim oblikom, Past Simple i past participle oblikom, prevodom i izgovorom.",
  alternates: { canonical: "/nepravilni-glagoli/" },
};
export default function IrregularVerbsPage() {
  const verbs = getDictionary().filter((e) => e.irregularForms);
  return (
    <div className="container-page py-16">
      <p className="eyebrow">Referentna tabela</p>
      <h1 className="mt-3 text-4xl font-black text-slate-950 dark:text-white">
        Nepravilni glagoli
      </h1>
      <p className="mt-5 max-w-3xl text-lg text-slate-600 dark:text-slate-300">
        Tabela raste zajedno sa proverenim rečnikom. Uči oblike u kratkim
        primerima, ne kao nepovezan spisak.
      </p>
      <div className="mt-10 overflow-x-auto">
        <table className="w-full min-w-[650px] border-collapse text-left">
          <thead>
            <tr className="border-b-2 border-slate-300 dark:border-slate-700">
              <th className="p-3">Infinitive</th>
              <th className="p-3">Past Simple</th>
              <th className="p-3">Past participle</th>
              <th className="p-3">Prevod</th>
              <th className="p-3">Izgovor</th>
            </tr>
          </thead>
          <tbody>
            {verbs.map((v) => (
              <tr
                key={v.slug}
                className="border-b border-slate-200 dark:border-slate-800"
              >
                {v.irregularForms?.map((form) => (
                  <td key={form} className="p-3 font-semibold" lang="en">
                    {form}
                  </td>
                ))}
                <td className="p-3">{v.translations.join(", ")}</td>
                <td className="p-3">
                  <SpeechButton
                    text={v.irregularForms?.join(", ") ?? v.word}
                    compact
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
