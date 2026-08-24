import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LessonRenderer } from "@/components/lesson/lesson-renderer";
import { getGrammarArticle, getGrammarArticles } from "@/lib/content";
import { LEVEL_META } from "@/lib/constants";
export const dynamicParams = false;
export function generateStaticParams() {
  return getGrammarArticles().map((a) => ({ slug: a.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const a = getGrammarArticle(slug);
  return a
    ? {
        title: a.seo.title,
        description: a.seo.description,
        alternates: { canonical: `/gramatika/${slug}/` },
      }
    : {};
}
export default async function GrammarArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getGrammarArticle(slug);
  if (!article) notFound();
  return (
    <article className="content-width px-4 py-12 sm:px-6">
      <nav className="text-sm text-slate-500" aria-label="Breadcrumb">
        <Link href="/">Početna</Link> /{" "}
        <Link href="/gramatika/">Gramatika</Link> / {article.title}
      </nav>
      <header className="mb-12 mt-8">
        <div className="flex gap-2">
          {article.levels.map((l) => (
            <span
              key={l}
              className="rounded-full bg-sky-100 px-3 py-1 text-sm font-bold text-sky-800 dark:bg-sky-900 dark:text-sky-200"
            >
              {LEVEL_META[l].label}
            </span>
          ))}
        </div>
        <h1 className="mt-5 text-4xl font-black text-slate-950 dark:text-white">
          {article.title}
        </h1>
        <p className="mt-5 text-lg text-slate-600 dark:text-slate-300">
          {article.description}
        </p>
      </header>
      <LessonRenderer sections={article.sections} />
    </article>
  );
}
