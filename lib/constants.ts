export const SITE_NAME = "Nauči engleski";
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://nauciengleski.rs";
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function withBasePath(path: string) {
  return `${BASE_PATH}${path}`;
}

export const LEVELS = ["pre-a1", "a1", "a2", "b1", "b2", "c1", "c2"] as const;
export type Level = (typeof LEVELS)[number];

export const LEVEL_META: Record<
  Level,
  { label: string; name: string; description: string }
> = {
  "pre-a1": {
    label: "Pre-A1",
    name: "Prvi koraci",
    description: "Osnovne reči, zvuci i kratke svakodnevne fraze.",
  },
  a1: {
    label: "A1",
    name: "Početni nivo",
    description: "Jednostavne rečenice o sebi i svakodnevnom životu.",
  },
  a2: {
    label: "A2",
    name: "Osnovni nivo",
    description: "Sigurnija komunikacija u poznatim situacijama.",
  },
  b1: {
    label: "B1",
    name: "Srednji nivo",
    description: "Samostalno izražavanje o poslu, putovanju i iskustvima.",
  },
  b2: {
    label: "B2",
    name: "Viši srednji nivo",
    description: "Precizniji i spontaniji razgovor o složenijim temama.",
  },
  c1: {
    label: "C1",
    name: "Napredni nivo",
    description: "Fleksibilna, nijansirana upotreba jezika.",
  },
  c2: {
    label: "C2",
    name: "Vrhunski nivo",
    description: "Razumevanje i izražavanje gotovo bez ograničenja.",
  },
};
