import Link from "next/link";
export default function NotFound() {
  return (
    <div className="content-width px-4 py-24 text-center sm:px-6">
      <p className="text-7xl font-black text-sky-600">404</p>
      <h1 className="mt-5 text-3xl font-black text-slate-950 dark:text-white">
        Ova stranica ne postoji
      </h1>
      <p className="mt-4 text-slate-600 dark:text-slate-400">
        Možda je adresa pogrešno uneta ili sadržaj još nije objavljen.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="button-primary">
          Početna stranica
        </Link>
        <Link href="/pretraga/" className="button-secondary">
          Pretraži portal
        </Link>
      </div>
    </div>
  );
}
