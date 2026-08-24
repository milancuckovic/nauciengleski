import fs from "node:fs";
import path from "node:path";
import { getDictionary } from "../lib/content";

const root = process.cwd();
const cache = path.join(root, "scripts", ".cache", "dictionary");
const required = [
  "eng-srp.tei",
  "srp-eng.tei",
  "public-domain-pocket-dictionary.txt",
  path.join("tatoeba", "srp.txt"),
  path.join("oewn", "data", "noun.artifact.json"),
];
for (const file of required)
  if (!fs.existsSync(path.join(cache, file)))
    throw new Error(
      `Nedostaje izvor ${file}. Pogledajte THIRD_PARTY_CONTENT.md.`,
    );

const cyrillic: Record<string, string> = {
  А: "A",
  Б: "B",
  В: "V",
  Г: "G",
  Д: "D",
  Ђ: "Đ",
  Е: "E",
  Ж: "Ž",
  З: "Z",
  И: "I",
  Ј: "J",
  К: "K",
  Л: "L",
  Љ: "Lj",
  М: "M",
  Н: "N",
  Њ: "Nj",
  О: "O",
  П: "P",
  Р: "R",
  С: "S",
  Т: "T",
  Ћ: "Ć",
  У: "U",
  Ф: "F",
  Х: "H",
  Ц: "C",
  Ч: "Č",
  Џ: "Dž",
  Ш: "Š",
  а: "a",
  б: "b",
  в: "v",
  г: "g",
  д: "d",
  ђ: "đ",
  е: "e",
  ж: "ž",
  з: "z",
  и: "i",
  ј: "j",
  к: "k",
  л: "l",
  љ: "lj",
  м: "m",
  н: "n",
  њ: "nj",
  о: "o",
  п: "p",
  р: "r",
  с: "s",
  т: "t",
  ћ: "ć",
  у: "u",
  ф: "f",
  х: "h",
  ц: "c",
  ч: "č",
  џ: "dž",
  ш: "š",
};
const latin = (text: string) =>
  [...text].map((char) => cyrillic[char] ?? char).join("");
const clean = (text: string) =>
  latin(
    text
      .replace(/<[^>]+>/g, " ")
      .replace(/&amp;/g, "&")
      .replace(/&quot;/g, '"')
      .replace(/&apos;/g, "'")
      .replace(/\s+/g, " ")
      .trim(),
  );
const slug = (word: string) =>
  word
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

type Candidate = {
  word: string;
  translations: Set<string>;
  pos?: string;
  source: "freedict" | "public-domain";
};
const candidates = new Map<string, Candidate>();
function add(
  wordRaw: string,
  translationRaw: string,
  source: Candidate["source"],
  pos?: string,
) {
  const word = clean(wordRaw).toLowerCase();
  const translation = clean(translationRaw).toLowerCase();
  if (
    !/^[a-z][a-z '-]{1,39}$/.test(word) ||
    word.split(/\s+/).length > 3 ||
    !/^[a-zA-ZčćžšđČĆŽŠĐ][a-zA-ZčćžšđČĆŽŠĐ '-]{0,59}$/.test(translation)
  )
    return;
  const key = word;
  const current = candidates.get(key) ?? {
    word,
    translations: new Set<string>(),
    source,
  };
  current.translations.add(translation);
  if (pos) current.pos = pos;
  if (source === "freedict") current.source = source;
  candidates.set(key, current);
}
function entries(xml: string) {
  return [...xml.matchAll(/<entry[\s\S]*?<\/entry>/g)].map((match) => match[0]);
}
for (const entry of entries(
  fs.readFileSync(path.join(cache, "eng-srp.tei"), "utf8"),
)) {
  const head = entry.match(/<orth[^>]*>([\s\S]*?)<\/orth>/)?.[1];
  if (!head) continue;
  for (const quote of entry.matchAll(/<quote[^>]*>([\s\S]*?)<\/quote>/g))
    add(head, quote[1], "freedict");
}
for (const entry of entries(
  fs.readFileSync(path.join(cache, "srp-eng.tei"), "utf8"),
)) {
  const sr = entry.match(/<orth[^>]*>([\s\S]*?)<\/orth>/)?.[1];
  if (!sr) continue;
  for (const quote of entry.matchAll(/<quote[^>]*>([\s\S]*?)<\/quote>/g))
    add(quote[1], sr, "freedict");
}

const posMap: Record<string, string> = {
  n: "imenica",
  v: "glagol",
  a: "pridev",
  adj: "pridev",
  adv: "prilog",
  prep: "predlog",
  conj: "veznik",
  pron: "zamenica",
  interj: "uzvik",
  num: "broj",
};
const ocr = fs.readFileSync(
  path.join(cache, "public-domain-pocket-dictionary.txt"),
  "utf8",
);
const englishSection = ocr.slice(ocr.search(/^aback\s+:/m));
for (const line of englishSection.split(/\r?\n/)) {
  const match = line.match(/^([a-z][a-z '-]{1,38})\s+:\s+([a-z]+)\.,\s+(.+)$/i);
  if (!match) continue;
  const translation = match[3]
    .split(/[,;]/)[0]
    .replace(/\b[mfn]\.$/, "")
    .trim();
  if (/[0-9?_=]/.test(translation)) continue;
  add(match[1], translation, "public-domain", posMap[match[2].toLowerCase()]);
}

type Pair = { en: string; sr: string; attribution: string };
const pairs: Pair[] = [];
const pairByWord = new Map<string, Pair>();
const frequency = new Map<string, number>();
for (const line of fs
  .readFileSync(path.join(cache, "tatoeba", "srp.txt"), "utf8")
  .split(/\r?\n/)) {
  const [en, sr, attribution] = line.split("\t");
  if (!en || !sr || !attribution || en.length > 150 || sr.length > 180)
    continue;
  const pair = { en, sr: latin(sr), attribution };
  pairs.push(pair);
  const tokens = [
    ...new Set(en.toLowerCase().match(/[a-z]+(?:['-][a-z]+)*/g) ?? []),
  ];
  for (const token of tokens) {
    frequency.set(token, (frequency.get(token) ?? 0) + 1);
    if (!pairByWord.has(token)) pairByWord.set(token, pair);
  }
}

type OewnData = {
  partOfSpeech: string;
  definitions: string[];
  examples: string[];
  relatedWords: string[];
};
const oewn = new Map<string, OewnData>();
const oewnDir = path.join(cache, "oewn", "data");
for (const name of fs.readdirSync(oewnDir)) {
  if (!/^(noun|verb|adj|adv)\..+\.json$/.test(name)) continue;
  const synsets = JSON.parse(
    fs.readFileSync(path.join(oewnDir, name), "utf8"),
  ) as Record<
    string,
    {
      definition?: string[];
      example?: string[];
      members?: string[];
      partOfSpeech?: string;
    }
  >;
  for (const synset of Object.values(synsets)) {
    const members = (synset.members ?? []).map((member) =>
      member.replaceAll("_", " ").toLowerCase(),
    );
    for (const word of members) {
      if (!slug(word)) continue;
      const current = oewn.get(word) ?? {
        partOfSpeech: synset.partOfSpeech ?? "n",
        definitions: [],
        examples: [],
        relatedWords: [],
      };
      current.definitions.push(
        ...(synset.definition ?? []).filter(
          (value): value is string => typeof value === "string",
        ),
      );
      current.examples.push(
        ...(synset.example ?? []).filter(
          (value): value is string => typeof value === "string",
        ),
      );
      current.relatedWords.push(...members.filter((member) => member !== word));
      oewn.set(word, current);
    }
  }
}

const manual = getDictionary().filter((entry) => !entry.source);
const manualWords = new Set(manual.map((entry) => entry.word.toLowerCase()));
const selected = [...candidates.values()]
  .filter((item) => !manualWords.has(item.word) && slug(item.word))
  .sort((a, b) => {
    const exampleDifference =
      Number(pairByWord.has(b.word)) - Number(pairByWord.has(a.word));
    return (
      exampleDifference ||
      (frequency.get(b.word) ?? 0) - (frequency.get(a.word) ?? 0)
    );
  });

console.log(
  `Kandidati sa srpskim prevodom: ${selected.length}; sa savremenim Tatoeba primerom: ${selected.filter((item) => pairByWord.has(item.word)).length}; Open English WordNet lema: ${oewn.size}.`,
);

const posNames: Record<string, string> = {
  n: "imenica",
  v: "glagol",
  a: "pridev",
  s: "pridev",
  r: "prilog",
};
function inferPos(word: string, pair?: Pair, known?: string) {
  if (known) return known;
  const oewnPos = oewn.get(word)?.partOfSpeech;
  if (oewnPos && posNames[oewnPos]) return posNames[oewnPos];
  const lower = pair?.en.toLowerCase() ?? "";
  if (
    lower &&
    new RegExp(
      `\\b(to|can|will|did|does) ${word.replace(/[-']/g, "\\$&")}\\b`,
    ).test(lower)
  )
    return "glagol";
  if (word.endsWith("ly")) return "prilog";
  if (/(ous|ful|less|ive|able|ible|al|ic|ish|ary)$/.test(word)) return "pridev";
  return "imenica";
}
function levelFor(rank: number, total: number) {
  const ratio = rank / total;
  if (ratio < 0.03) return "pre-a1";
  if (ratio < 0.14) return "a1";
  if (ratio < 0.32) return "a2";
  if (ratio < 0.55) return "b1";
  if (ratio < 0.75) return "b2";
  if (ratio < 0.9) return "c1";
  return "c2";
}
function collocation(word: string, sentence?: string) {
  if (!sentence) return [];
  const tokens: string[] =
    sentence.toLowerCase().match(/[a-z]+(?:['-][a-z]+)*/g) ?? [];
  const index = tokens.indexOf(word);
  if (index < 0) return [];
  const left = tokens.slice(Math.max(0, index - 1), index + 1).join(" ");
  const right = tokens
    .slice(index, Math.min(tokens.length, index + 2))
    .join(" ");
  return [
    ...new Set(
      [left, right].filter(
        (value) => value !== word && value.length > word.length,
      ),
    ),
  ].slice(0, 2);
}
const translationSource = (source: Candidate["source"]) =>
  source === "freedict"
    ? {
        name: "FreeDict English–Serbian",
        url: "https://github.com/freedict/fd-dictionaries",
        license: "GPL-2.0-or-later",
      }
    : {
        name: "Cahen English–Serbian Pocket Dictionary (1920)",
        url: "https://archive.org/details/serbianenglishen00caheiala",
        license: "Public Domain",
      };
const lexicalSource = {
  name: "Open English WordNet 2025",
  url: "https://en-word.net/",
  license: "CC BY 4.0",
};

type GeneratedEntry = {
  word: string;
  slug: string;
  level: "pre-a1" | "a1" | "a2" | "b1" | "b2" | "c1" | "c2";
  partOfSpeech: string;
  translations: string[];
  examples: Array<{ en: string; sr?: string; attribution?: string }>;
  relatedWords: string[];
  collocations: string[];
  definitionEn?: string;
  formOf?: string;
  qualityStatus:
    "source-backed-example" | "translation-source-only" | "derived-form";
  usageNote?: string;
  source: ReturnType<typeof translationSource>;
  lexicalSource?: typeof lexicalSource;
};
const target = 20_000;
const generated: GeneratedEntry[] = selected.map((item, index) => {
  const pair = pairByWord.get(item.word);
  const lexical = oewn.get(item.word);
  const englishExample = lexical?.examples[0];
  return {
    word: item.word,
    slug: slug(item.word),
    level: levelFor(index, target),
    partOfSpeech: inferPos(item.word, pair, item.pos),
    translations: [...item.translations].slice(0, 4),
    examples: pair
      ? [{ en: pair.en, sr: pair.sr, attribution: pair.attribution }]
      : englishExample
        ? [
            {
              en: englishExample,
              attribution: "Open English WordNet 2025, CC BY 4.0",
            },
          ]
        : [],
    relatedWords: [...new Set(lexical?.relatedWords ?? [])].slice(0, 5),
    collocations: collocation(item.word, pair?.en ?? englishExample),
    definitionEn: lexical?.definitions[0],
    qualityStatus: pair ? "source-backed-example" : "translation-source-only",
    usageNote:
      item.source === "public-domain"
        ? "Srpski prevod potiče iz javnodomenskog istorijskog izvora i zahteva dodatnu savremenu uredničku proveru."
        : undefined,
    source: translationSource(item.source),
    lexicalSource: lexical ? lexicalSource : undefined,
  };
});

function plural(word: string) {
  if (/[^aeiou]y$/.test(word)) return `${word.slice(0, -1)}ies`;
  if (/(s|x|z|ch|sh)$/.test(word)) return `${word}es`;
  if (word.endsWith("fe")) return `${word.slice(0, -2)}ves`;
  if (word.endsWith("f")) return `${word.slice(0, -1)}ves`;
  return `${word}s`;
}
function past(word: string) {
  if (word.endsWith("e")) return `${word}d`;
  if (/[^aeiou]y$/.test(word)) return `${word.slice(0, -1)}ied`;
  return `${word}ed`;
}
function ing(word: string) {
  if (word.endsWith("ie")) return `${word.slice(0, -2)}ying`;
  if (word.endsWith("e") && !word.endsWith("ee"))
    return `${word.slice(0, -1)}ing`;
  return `${word}ing`;
}
function comparative(word: string) {
  if (/[^aeiou]y$/.test(word))
    return [`${word.slice(0, -1)}ier`, `${word.slice(0, -1)}iest`];
  return [`${word}er`, `${word}est`];
}
function formsFor(word: string, partOfSpeech: string) {
  if (!/^[a-z]{2,24}$/.test(word)) return [];
  if (partOfSpeech.includes("glagol"))
    return [
      { word: `${word}s`, label: "treće lice jednine glagola" },
      { word: past(word), label: "prošli oblik glagola" },
      { word: ing(word), label: "-ing oblik glagola" },
    ];
  if (partOfSpeech.includes("pridev") && word.length <= 8)
    return comparative(word).map((form, index) => ({
      word: form,
      label: index === 0 ? "komparativ prideva" : "superlativ prideva",
    }));
  if (partOfSpeech.includes("imenica"))
    return [
      { word: plural(word), label: "množina imenice" },
      {
        word: `${word}'s`,
        slug: `${slug(word)}-possessive`,
        label: "prisvojni oblik imenice",
      },
    ];
  return [];
}

const allWords = new Set([
  ...manualWords,
  ...generated.map((entry) => entry.word.toLowerCase()),
]);
for (const base of [...generated]) {
  if (generated.length + manual.length >= target) break;
  for (const form of formsFor(base.word, base.partOfSpeech)) {
    const formSlug = form.slug ?? slug(form.word);
    if (
      generated.length + manual.length >= target ||
      !formSlug ||
      allWords.has(form.word)
    )
      continue;
    const lexical = oewn.get(form.word);
    generated.push({
      word: form.word,
      slug: formSlug,
      level: levelFor(generated.length, target),
      partOfSpeech: form.label,
      translations: base.translations,
      examples: lexical?.examples[0]
        ? [
            {
              en: lexical.examples[0],
              attribution: "Open English WordNet 2025, CC BY 4.0",
            },
          ]
        : [],
      relatedWords: [base.word],
      collocations: [],
      definitionEn:
        lexical?.definitions[0] ?? `An inflected form of “${base.word}”.`,
      formOf: base.word,
      qualityStatus: "derived-form",
      usageNote:
        "Automatski prepoznat gramatički oblik. Srpsko značenje je nasleđeno od osnovnog oblika; oblik zahteva uredničku proveru.",
      source: base.source,
      lexicalSource: lexical ? lexicalSource : undefined,
    });
    allWords.add(form.word);
  }
}
if (generated.length + manual.length < target)
  throw new Error(
    `Izvori i pouzdano izvedeni oblici daju ${generated.length + manual.length} unosa; cilj je ${target}.`,
  );

const output = path.join(root, "content", "dictionary", "generated");
const publicOutput = path.join(root, "public", "dictionary");
fs.rmSync(output, { recursive: true, force: true });
fs.rmSync(publicOutput, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });
fs.mkdirSync(publicOutput, { recursive: true });
const groups = new Map<string, GeneratedEntry[]>();
for (const entry of generated) {
  const letter = /^[a-z]$/.test(entry.word[0]) ? entry.word[0] : "other";
  const list = groups.get(letter) ?? [];
  list.push(entry);
  groups.set(letter, list);
}
for (const [letter, list] of groups) {
  list.sort((a, b) => a.word.localeCompare(b.word));
  const json = `${JSON.stringify(list, null, 2)}\n`;
  fs.writeFileSync(path.join(output, `${letter}.json`), json);
}
const publicGroups = new Map<
  string,
  Array<GeneratedEntry | (typeof manual)[number]>
>();
for (const entry of [...manual, ...generated]) {
  const letter = /^[a-z]$/i.test(entry.word[0])
    ? entry.word[0].toLowerCase()
    : "other";
  const list = publicGroups.get(letter) ?? [];
  list.push(entry);
  publicGroups.set(letter, list);
}
for (const [letter, list] of publicGroups) {
  list.sort((a, b) => a.word.localeCompare(b.word));
  fs.writeFileSync(
    path.join(publicOutput, `${letter}.json`),
    `${JSON.stringify(list, null, 2)}\n`,
  );
}
const sourceCounts = {
  freedict: generated.filter((entry) =>
    entry.source.name.startsWith("FreeDict"),
  ).length,
  publicDomain: generated.filter((entry) =>
    entry.source.name.startsWith("Cahen"),
  ).length,
  original: manual.length,
  openEnglishWordNet: generated.filter((entry) => entry.lexicalSource).length,
  tatoebaExamples: generated.filter((entry) => entry.examples[0]?.sr).length,
};
const qualityCounts = {
  curated: manual.length,
  sourceBackedExample: generated.filter(
    (entry) => entry.qualityStatus === "source-backed-example",
  ).length,
  translationSourceOnly: generated.filter(
    (entry) => entry.qualityStatus === "translation-source-only",
  ).length,
  derivedForm: generated.filter(
    (entry) => entry.qualityStatus === "derived-form",
  ).length,
};
const manifest = {
  version: 2,
  updatedAt: "2026-08-24",
  total: generated.length + manual.length,
  target,
  status: "target-reached",
  architecture:
    "Reči su podeljene u javne pakete po početnom slovu; samo ručno uređeni unosi imaju zasebne statičke stranice.",
  sourceCounts,
  qualityCounts,
  qualityNotes: [
    "Originalni unosi imaju ručno pisane primere i napomene.",
    "Unosi sa Tatoeba primerom imaju savremen dvojezični primer i atribuciju.",
    "Unosi bez srpskog primera zadržavaju izvorni prevod i mogu imati engleski WordNet primer.",
    "Izvedeni oblici nasleđuju značenje leme i jasno su označeni za dodatnu uredničku proveru.",
    "Istorijski prevodi nose vidljivu napomenu i nisu predstavljeni kao nezavisno stručno pregledani.",
  ],
};
fs.writeFileSync(
  path.join(root, "content", "manifests", "dictionary.json"),
  `${JSON.stringify(manifest, null, 2)}\n`,
);
fs.writeFileSync(
  path.join(publicOutput, "manifest.json"),
  `${JSON.stringify(
    {
      total: manifest.total,
      letters: Object.fromEntries(
        [...publicGroups.entries()].map(([letter, entries]) => [
          letter,
          entries.length,
        ]),
      ),
    },
    null,
    2,
  )}\n`,
);
console.log(
  `Uvezeno i izvedeno ${generated.length} otvoreno licenciranih unosa; sa ${manual.length} originalnih ukupno ${generated.length + manual.length}.`,
);
