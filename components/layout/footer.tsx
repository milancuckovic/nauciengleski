import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/50">
      <div className="container-page grid gap-8 py-12 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <p className="font-extrabold text-slate-950 dark:text-white">
            Nauči engleski
          </p>
          <p className="mt-2 max-w-md text-sm leading-6 text-slate-600 dark:text-slate-400">
            Besplatan, miran i sistematičan portal za učenike kojima je srpski
            maternji jezik.
          </p>
        </div>
        <div>
          <p className="text-sm font-bold">Učenje</p>
          <div className="mt-3 grid gap-2 text-sm text-slate-600 dark:text-slate-400">
            <Link href="/nivoi/">Program po nivoima</Link>
            <Link href="/kvizovi/">Kvizovi i procena nivoa</Link>
            <Link href="/ceste-greske/">Česte greške</Link>
            <Link href="/nepravilni-glagoli/">Nepravilni glagoli</Link>
          </div>
        </div>
        <div>
          <p className="text-sm font-bold">Portal</p>
          <div className="mt-3 grid gap-2 text-sm text-slate-600 dark:text-slate-400">
            <Link href="/kako-koristiti/">Kako koristiti portal</Link>
            <Link href="/pretraga/">Pretraga</Link>
            <Link href="/recnik/">Rečnik od 20.000 unosa</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
