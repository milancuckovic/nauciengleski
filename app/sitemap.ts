import type { MetadataRoute } from "next";
import { SITE_URL, LEVELS } from "@/lib/constants";
import {
  getDictionary,
  getDictionaryLetters,
  getGrammarArticles,
  getPublishedLessons,
} from "@/lib/content";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/kako-koristiti",
    "/nivoi",
    "/gramatika",
    "/recnik",
    "/recnik/pojam",
    "/kvizovi",
    "/kvizovi/provera-nivoa",
    "/pretraga",
    "/izgovor",
    "/nepravilni-glagoli",
    "/ceste-greske",
    ...LEVELS.map((l) => `/nivoi/${l}`),
    ...LEVELS.map((l) => `/kvizovi/${l}`),
    ...getPublishedLessons().map((l) => `/nivoi/${l.level}/${l.slug}`),
    ...getGrammarArticles().map((a) => `/gramatika/${a.slug}`),
    ...getDictionary()
      .filter((entry) => !entry.source)
      .map((entry) => `/recnik/${entry.slug}`),
    ...getDictionaryLetters().map((letter) => `/recnik/slovo/${letter}`),
  ];
  return routes.map((route) => ({
    url: `${SITE_URL}${route}/`,
    lastModified: "2026-08-24",
    changeFrequency: (route.includes("/recnik/") ? "monthly" : "weekly") as
      "monthly" | "weekly",
    priority: route === "" ? 1 : 0.7,
  }));
}
