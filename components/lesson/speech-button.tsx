"use client";

import { useState } from "react";
import { SpeakerIcon } from "@/components/ui/icons";

export function SpeechButton({
  text,
  locale = "en-GB",
  compact = false,
}: {
  text: string;
  locale?: "en-GB" | "en-US";
  compact?: boolean;
}) {
  const [message, setMessage] = useState("");
  function speak() {
    if (
      !("speechSynthesis" in window) ||
      !("SpeechSynthesisUtterance" in window)
    ) {
      setMessage("Izgovor nije dostupan u ovom browseru.");
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = locale;
    utterance.rate = 0.9;
    const voices = window.speechSynthesis.getVoices();
    utterance.voice =
      voices.find(
        (voice) => voice.lang.toLowerCase() === locale.toLowerCase(),
      ) ??
      voices.find((voice) =>
        voice.lang.toLowerCase().startsWith(locale.slice(0, 2).toLowerCase()),
      ) ??
      null;
    utterance.onerror = () =>
      setMessage("Izgovor trenutno nije mogao da se pokrene.");
    window.speechSynthesis.speak(utterance);
    setMessage("");
  }
  return (
    <span className="inline-flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={speak}
        className="inline-flex min-h-10 items-center gap-2 rounded-md border border-sky-200 bg-sky-50 px-3 py-2 text-sm font-bold text-sky-800 hover:bg-sky-100 dark:border-sky-900 dark:bg-sky-950/60 dark:text-sky-300 dark:hover:bg-sky-900"
        aria-label={`Pusti ${locale === "en-GB" ? "britanski" : "američki"} izgovor: ${text}`}
      >
        <SpeakerIcon className="size-4" />
        {compact ? locale.slice(3) : `Poslušaj (${locale.slice(3)})`}
      </button>
      {message && (
        <span
          role="status"
          className="text-xs text-amber-700 dark:text-amber-300"
        >
          {message}
        </span>
      )}
    </span>
  );
}
