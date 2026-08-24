import Link from "next/link";
import { LEVELS, LEVEL_META, withBasePath } from "@/lib/constants";
import { getDictionary, getPublishedLessons } from "@/lib/content";

export default function HomePage() {
  const lessons = getPublishedLessons();
  const words = getDictionary();
  return (
    <>
      <section className="border-b border-slate-200 bg-gradient-to-b from-sky-50 to-white py-20 dark:border-slate-800 dark:from-sky-950/30 dark:to-slate-950 sm:py-28">
        <div className="container-page grid items-center gap-14 lg:grid-cols-[1.15fr_.85fr]">
          <div>
            <p className="eyebrow">Besplatno. Bez naloga. Bez reklama.</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-black tracking-[-0.04em] text-slate-950 dark:text-white sm:text-6xl">
              Engleski koji konačno ima smisla.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
              Sistematične lekcije od prvih reči do naprednih konstrukcija,
              objašnjene jasno na srpskom i prilagođene greškama koje mi
              najčešće pravimo.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/nivoi/" className="button-primary">
                Izaberi svoj nivo
              </Link>
              <Link href="/kako-koristiti/" className="button-secondary">
                Kako da počnem?
              </Link>
            </div>
            <form
              action={withBasePath("/pretraga/")}
              className="mt-8 flex max-w-xl gap-2 rounded-xl border border-slate-300 bg-white p-2 shadow-soft dark:border-slate-700 dark:bg-slate-900"
            >
              <label htmlFor="home-search" className="sr-only">
                Pretraži portal
              </label>
              <input
                id="home-search"
                name="q"
                type="search"
                placeholder="Traži reč ili gramatičku temu…"
                className="min-w-0 flex-1 bg-transparent px-3 text-base outline-none placeholder:text-slate-400"
              />
              <button className="button-primary shrink-0" type="submit">
                Pretraži
              </button>
            </form>
          </div>
          <div className="relative border-y border-sky-200 py-8 dark:border-sky-900">
            <p className="text-sm font-bold text-slate-500 dark:text-slate-400">
              DANAS MOŽEŠ DA NAUČIŠ
            </p>
            <p className="mt-4 text-2xl font-bold text-slate-950 dark:text-white">
              “I&apos;ve just sent the file.”
            </p>
            <p className="mt-2 text-slate-600 dark:text-slate-300">
              „Upravo sam poslao/la fajl.”
            </p>
            <div className="mt-6 flex items-center gap-4 text-sm">
              <span className="rounded-full bg-sky-100 px-3 py-1 font-bold text-sky-800 dark:bg-sky-900 dark:text-sky-200">
                B1
              </span>
              <span className="text-slate-500">
                Present Perfect · sadašnji rezultat
              </span>
            </div>
          </div>
        </div>
      </section>
      <section className="container-page py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Program učenja</p>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-950 dark:text-white">
              Od prvog pozdrava do nijansi značenja
            </h2>
          </div>
          <Link
            href="/nivoi/"
            className="font-bold text-sky-700 hover:underline dark:text-sky-400"
          >
            Pregled celog programa →
          </Link>
        </div>
        <div className="mt-10 grid gap-x-8 border-y border-slate-200 dark:border-slate-800 sm:grid-cols-2 lg:grid-cols-4">
          {LEVELS.map((level) => (
            <Link
              href={`/nivoi/${level}/`}
              key={level}
              className="group border-b border-slate-200 py-7 dark:border-slate-800 sm:odd:pr-5 lg:border-b-0 lg:border-r lg:px-6 lg:first:pl-0 lg:last:border-r-0"
            >
              <span className="text-3xl font-black text-sky-600 dark:text-sky-400">
                {LEVEL_META[level].label}
              </span>
              <h3 className="mt-2 font-bold text-slate-950 group-hover:text-sky-700 dark:text-white dark:group-hover:text-sky-300">
                {LEVEL_META[level].name}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
                {LEVEL_META[level].description}
              </p>
            </Link>
          ))}
        </div>
      </section>
      <section className="bg-slate-950 py-20 text-white dark:bg-slate-900">
        <div className="container-page grid gap-12 md:grid-cols-3">
          <div>
            <p className="text-4xl font-black text-sky-400">{lessons.length}</p>
            <p className="mt-2 text-slate-300">
              sistematski povezane lekcije od Pre-A1 do C2
            </p>
          </div>
          <div>
            <p className="text-4xl font-black text-sky-400">{words.length}</p>
            <p className="mt-2 text-slate-300">
              reči i gramatičkih oblika sa označenim izvorom i kvalitetom
            </p>
          </div>
          <div>
            <p className="text-4xl font-black text-sky-400">0</p>
            <p className="mt-2 text-slate-300">
              naloga, paywall-a i slanja napretka na server
            </p>
          </div>
        </div>
      </section>
      <section className="container-page py-20">
        <div className="content-width text-center">
          <p className="eyebrow">Uči bez pritiska</p>
          <h2 className="mt-3 text-3xl font-black text-slate-950 dark:text-white">
            Portal ti pokazuje put. Tempo biraš ti.
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">
            Ne moraš da čuvaš niz dana, skupljaš bodove ili otvaraš nalog.
            Sačuvaj stranicu na kojoj si stao/la i vrati se kada ti odgovara.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/nivoi/pre-a1/" className="button-primary">
              Počni od prvih koraka
            </Link>
            <Link href="/kvizovi/provera-nivoa/" className="button-secondary">
              Proceni svoj nivo
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
