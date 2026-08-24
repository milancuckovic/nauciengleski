"use client";
import { useState } from "react";
import { SpeechButton } from "./speech-button";
export function PronunciationLab() {
  const [text, setText] = useState("Three wonderful weeks in London.");
  return (
    <div className="rounded-xl border border-slate-200 p-6 dark:border-slate-800">
      <label
        htmlFor="pronunciation-text"
        className="font-bold text-slate-950 dark:text-white"
      >
        Engleska reč ili rečenica
      </label>
      <textarea
        id="pronunciation-text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={3}
        maxLength={240}
        className="mt-3 w-full rounded-lg border border-slate-300 bg-white p-4 dark:border-slate-700 dark:bg-slate-900"
      />
      <div className="mt-4 flex flex-wrap gap-3">
        <SpeechButton text={text} locale="en-GB" />
        <SpeechButton text={text} locale="en-US" />
      </div>
      <p className="mt-4 text-sm leading-6 text-slate-500">
        Glas bira browser i operativni sistem, pa rezultat može da se razlikuje
        između uređaja. Zvuk se nikada ne pokreće automatski.
      </p>
    </div>
  );
}
