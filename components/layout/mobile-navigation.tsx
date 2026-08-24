import Link from "next/link";
import { CloseIcon, MenuIcon } from "@/components/ui/icons";

const links = [
  ["/nivoi/", "Nivoi i lekcije"],
  ["/gramatika/", "Gramatika"],
  ["/recnik/", "Rečnik"],
  ["/kvizovi/", "Kvizovi i testovi"],
  ["/izgovor/", "Izgovor"],
  ["/ceste-greske/", "Česte greške"],
  ["/kako-koristiti/", "Kako koristiti portal"],
];
export function MobileNavigation() {
  return (
    <details className="group lg:hidden">
      <summary
        className="grid size-11 cursor-pointer list-none place-items-center rounded-lg text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800 [&::-webkit-details-marker]:hidden"
        aria-label="Otvori ili zatvori meni"
      >
        <MenuIcon className="size-5 group-open:hidden" />
        <CloseIcon className="hidden size-5 group-open:block" />
      </summary>
      <div className="fixed inset-x-0 top-16 border-b border-slate-200 bg-white p-4 shadow-xl dark:border-slate-800 dark:bg-slate-950">
        <nav
          aria-label="Mobilna navigacija"
          className="container-page grid grid-cols-2 gap-2"
        >
          {links.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              className="rounded-lg border border-slate-200 px-4 py-3 text-sm font-bold text-slate-800 hover:border-sky-400 hover:bg-sky-50 dark:border-slate-800 dark:text-slate-100 dark:hover:bg-sky-950"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </details>
  );
}
