import Link from "next/link";
import { getLessonById } from "@/lib/content";

export function LessonNavigation({
  previousId,
  nextId,
}: {
  previousId: string | null;
  nextId: string | null;
}) {
  const previous = previousId ? getLessonById(previousId) : undefined;
  const next = nextId ? getLessonById(nextId) : undefined;
  return (
    <nav
      aria-label="Navigacija između lekcija"
      className="mt-14 grid gap-4 border-t border-slate-200 pt-8 dark:border-slate-800 sm:grid-cols-2"
    >
      {previous ? (
        <Link
          href={`/nivoi/${previous.level}/${previous.slug}/`}
          className="button-secondary h-auto items-start text-left"
        >
          <span>
            <span className="block text-xs font-bold uppercase tracking-wider text-slate-500">
              ← Prethodna lekcija
            </span>
            <span className="mt-1 block">{previous.titleSr}</span>
          </span>
        </Link>
      ) : (
        <span />
      )}
      {next && (
        <Link
          href={`/nivoi/${next.level}/${next.slug}/`}
          className="button-primary h-auto items-start text-left sm:justify-end"
        >
          <span>
            <span className="block text-xs font-bold uppercase tracking-wider text-sky-100 dark:text-sky-950">
              Sledeća lekcija →
            </span>
            <span className="mt-1 block">{next.titleSr}</span>
          </span>
        </Link>
      )}
    </nav>
  );
}
