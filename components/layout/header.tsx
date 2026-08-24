import Link from "next/link";
import { SearchIcon } from "@/components/ui/icons";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { MobileNavigation } from "@/components/layout/mobile-navigation";

const nav = [
  ["/nivoi/", "Nivoi"],
  ["/gramatika/", "Gramatika"],
  ["/recnik/", "Rečnik"],
  ["/kvizovi/", "Kvizovi"],
  ["/izgovor/", "Izgovor"],
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95">
      <div className="container-page flex min-h-16 items-center gap-5">
        <Link
          href="/"
          className="mr-auto flex items-center gap-2 font-extrabold tracking-tight text-slate-950 dark:text-white"
        >
          <span className="grid size-9 place-items-center rounded-lg bg-sky-600 text-lg text-white">
            E
          </span>
          <span className="hidden sm:inline">Nauči engleski</span>
        </Link>
        <nav
          aria-label="Glavna navigacija"
          className="hidden items-center gap-1 lg:flex"
        >
          {nav.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              className="rounded-md px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 hover:text-sky-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-sky-300"
            >
              {label}
            </Link>
          ))}
        </nav>
        <Link
          href="/pretraga/"
          className="grid size-11 place-items-center rounded-lg text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
          aria-label="Pretraži portal"
        >
          <SearchIcon className="size-5" />
        </Link>
        <ThemeToggle />
        <MobileNavigation />
      </div>
    </header>
  );
}
