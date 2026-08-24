# Izvori sadržaja trećih strana

Većina lekcija i početni ručno uređeni rečnički unosi originalni su sadržaj portala. Masovni rečnički fond koristi sledeće otvorene izvore:

- **FreeDict English–Serbian i Serbian–English dictionaries**, FreeDict contributors, licenca GNU GPL 2.0 ili novija. Izvor: https://github.com/freedict/fd-dictionaries
- **Serbian-English and English-Serbian Pocket Dictionary**, Louis Cahen, 1920, javni domen. Digitalni primerak: https://archive.org/details/serbianenglishen00caheiala
- **Tatoeba English–Serbian sentence pairs**, pojedinačni autori navedeni uz svaki primer, licenca CC BY 2.0 France. Distribucija: https://www.manythings.org/anki/ i https://tatoeba.org/
- **Open English WordNet 2025**, Open English WordNet Community i Princeton WordNet, licenca CC BY 4.0 uz uslove osnovnog WordNet materijala. Preuzimanje: https://en-word.net/downloads

`scripts/import-open-dictionary.ts` normalizuje izvore, pretvara srpsku ćirilicu u latinicu, uklanja duplikate i deli rezultat po početnom slovu. Open English WordNet dopunjuje engleske definicije, primere i sinonime. Atribucija Tatoeba autora ostaje sačuvana uz svaki dvojezični primer. Istorijski prevodi, unosi bez srpskog primera i automatski izvedeni gramatički oblici nose poseban status kvaliteta i zahtevaju dalju uredničku proveru.

Za ponovno generisanje potrebno je u `scripts/.cache/dictionary/oewn/` raspakovati zvanični `english-wordnet-2025-json.zip`. Sirovi izvori nisu deo repozitorijuma; generisani, licencno označeni JSON paketi jesu.

Izvedeni rečnički podaci iz FreeDict dela moraju se distribuirati u skladu sa GPL-2.0-or-later. Tatoeba primeri zadržavaju CC BY 2.0 FR uslove, a WordNet definicije i primeri zahtevaju CC BY 4.0 atribuciju.
