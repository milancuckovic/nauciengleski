# Nauči engleski

Potpuno statičan, besplatan portal za učenje engleskog jezika, namenjen prvenstveno govornicima srpskog. Projekat koristi Next.js App Router, strogi TypeScript, Tailwind CSS i validirane JSON datoteke. Ne zahteva bazu, backend ni Node.js proces u produkciji.

## Lokalni razvoj

Potrebni su Node.js 20.9+ i npm.

```bash
npm install
npm run dev
```

Na Windowsu, ako PowerShell blokira `npm.ps1`, koristite `npm.cmd run dev` ili dvoklik na `POKRENI-PORTAL.cmd`. Ako port 3000 već koristi stari proces, zatvorite prethodni terminal pre novog pokretanja.

Važne provere:

```bash
npm run content:validate
npm run typecheck
npm run lint
npm test
npm run build
npm run links:check
npm run test:e2e
```

`npm run build` generiše i proverava sav sadržaj, pravi kompaktan `public/search-index.json`, a zatim izvozi potpuno statičan `out/` direktorijum.

## Unos sadržaja

- Svaka lekcija je zaseban JSON u `content/lessons/<nivo>/`.
- Rečnički unosi su grupisani u manje JSON nizove u `content/dictionary/`.
- Gramatički članci se nalaze u `content/grammar/`.
- Manifesti u `content/manifests/` daju tačne indekse kurikuluma, gramatike, rečnika i kvizova.
- Šeme su u `schemas/content.ts`; proizvoljan HTML nije dozvoljen.

Nova lekcija dobija jedinstvene `id` i `slug`, recipročne veze `previousLesson`/`nextLesson`, SEO podatke, vežbu sa ponuđenim i tačnim odgovorom i zapis o sadržajnoj proveri. Status `published` nije dozvoljen bez popunjenog zapisa `review`. Pokrenite `npm run content:validate` pre commita.

## Statičko postavljanje na DreamWeb

1. Podesite stvarni javni domen kroz `NEXT_PUBLIC_SITE_URL` pre builda, na primer u `.env.production`.
2. Pokrenite `npm ci && npm run build`.
3. Prenesite **sadržaj** direktorijuma `out/` u javni web direktorijum hostinga (najčešće `public_html`).
4. Hosting treba da služi `index.html` iz direktorijuma za URL adrese sa završnom kosom crtom. Node.js nije potreban.
5. Posle prenosa proverite početnu stranicu, jednu duboku rutu, `robots.txt`, `sitemap.xml`, pretragu i prilagođenu 404 stranicu.

Ako se portal postavlja u poddirektorijum umesto u koren domena, potrebno je dodati odgovarajući `basePath` i `assetPrefix` u `next.config.ts` pre builda.

## Obim sadržaja i izvori

Portal trenutno sadrži 142 lekcije od Pre-A1 do C2 (najmanje 20 po nivou), 20.000 jedinstvenih reči i gramatičkih oblika, objedinjeni gramatički indeks, kviz za svaki nivo i procenu nivoa sa 14 pitanja. Generisani sadržaj je verzionisan u projektu, pa build ne zavisi od mreže.

Rečnik kombinuje originalne unose, otvorene izvore i jasno označene izvedene oblike. Javni podaci su podeljeni po početnom slovu u `public/dictionary/`; samo devet detaljno obrađenih unosa dobija zasebnu statičku stranicu, pa build ne generiše 20.000 HTML dokumenata. Istorijski prevodi i izvedeni oblici jasno imaju napomenu o kvalitetu, a primeri i licence zadržavaju atribuciju. Detalji i postupak ponovnog uvoza nalaze se u `THIRD_PARTY_CONTENT.md`.

Rezultati kvizova i vežbi čuvaju se isključivo u browser `localStorage` prostoru. Nema korisničkog naloga, servera ni slanja rezultata.
