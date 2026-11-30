# Exploratorii Eco

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.1.3 · **Zadnje ažuriranje:** 2026-11-22

**Status:** stabilna · **Izvanmrežno:** potpuno

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Enciklopedija terenskog istraživača: vodič kroz prirodu, dnevnik opažanja i terenski alati u jednoj HTML datoteci.

**Uživo:** https://chiuta.github.io/ExploratoriiEco/

![Snimka zaslona](screenshot.en.png)

## Što je to

Potpun vodič za istraživanje prirode u 20 odjeljaka (§0–§19): klasifikacija života, znakovi i tragovi, pjesme i glasanja, biomi Rumunjske, metode opažanja, terenska flora i fauna, oprema, kalkulatori, terenski postupci, dnevnik i građanska znanost, etika (Leave No Trace), značke, hitne situacije, zaštićena područja, kviz znanja i rječnik A–Ž. Sadržaj je obrazovni; za važne odluke (pristup zaštićenim područjima, strogo zaštićene vrste, hitne situacije) aplikacija upućuje na ANMAP i Salvamont România kao mjerodavne izvore.

## Značajke

- Navigacija po odjeljcima iz bočnog izbornika (☰ na mobitelu); tema **Noć / Dan** (gumbi ☾ / ☀; pri prvom otvaranju slijedi postavke sustava).
- **Pretraga vodiča** (bočni izbornik): pretražuje cijeli tekst 20 odjeljaka, bez dijakritika (npr. „bufnita“, „Shannon“); filtrira izbornik, Enter otvara najbolje odgovarajući odjeljak, Esc briše polje.
- **Kalkulatori i alati** (§11): Shannon–Wienerov indeks bioraznolikosti, Maidenhead lokator, azimut i udaljenost do cilja (sa živim kompasom, ako ga uređaj podržava), hlađenje zraka s nadmorskom visinom, ugljični otisak putovanja, vezanje ugljika u drveću. Izračuni se obavljaju lokalno, na stranici.
- **Trener glasanja** (§4): sintetizirani tonovi (ne stvarne snimke) za prepoznavanje određenih obrazaca te čitanje onomatopejskog naziva naglas pomoću sinteze govora preglednika, ako je dostupna.
- **Terenski dnevnik** (§13): dodajete opažanja (vrsta, broj, datum, vrijeme, mjesto, ponašanje, bilješke), a mjesto se na zahtjev popunjava pomoću GPS-a; izvoz i uvoz u `.json`, dijeljenje kao datoteke. Brojač prikazuje „neizvezeno“ dok se ne izveze, a pri napuštanju stranice s neizvezenim opažanjima preglednik traži potvrdu (dnevnik se ne pohranjuje u pregledniku osim ako označite „Zadrži dnevnik na ovom uređaju“).
- **Kviz znanja** (§18): nasumični način ili po kategorijama, rezultat, napredak po kategorijama s izvozom/uvozom.
- **Lokalni identitet i certifikati**: generiranje ECDSA P-256 ključa u pregledniku, samopotpisani certifikat o svladanim kategorijama (najmanje 80 % točnih odgovora i 5 pitanja po kategoriji), provjera, „svjedok“, opoziv. Nije službena diploma.
- **Rječnik A–Ž** s pretragom i vlastitim bilješkama (izvoz/uvoz).
- Značke izračunate iz dnevnika i kviza znanja, dok je stranica otvorena.
- **Ispis trenutnog odjeljka**, način cijelog zaslona za kviz, gumb „Prijavi pogrešku“ (otvara obrazac za issues na GitHubu).
- **Provjera cjelovitosti datoteke**: na zahtjev izračunava SHA-256 poslužene datoteke.

## Nove značajke (v1.1.0, 14. listopada 2026.)

U ovoj verziji nema novih značajki učenja: **razmaknuto ponavljanje već postoji** (odjeljak Kviz znanja, SM-2 s izvozom/uvozom) i nije dupliciran. Dodatak je komplet u nastavku; sigurnosna kopija obuhvaća **dnevnik opažanja** ako ste ga zadržali na uređaju (`exploratorii-eco-jurnal-v1`).

### Transparentnost i sigurnosna kopija (fff-kit)

Klik (ili Enter) na prikazanu verziju (`v 1.1.0 · 2026-10-14`) otvara prozor „Transparentnost“: prijavljeni mrežni poslužitelji (0 vanjskih zahtjeva), ključevi lokalne pohrane s veličinama, korišteni API-ji, veličina i SHA-256 datoteke (s provjerom za preuzetu datoteku) i **sigurnosna kopija** podataka aplikacije u datoteku `.fff.json` (po želji šifrirana lozinkom, AES-GCM 256 / PBKDF2; lozinka se ne može povratiti), uvoz uz potvrdu i brisanje podataka aplikacije. Komplet (`fff-kit`, moduli: core, label, bundle) zalijepljen je u `index.html`, ne šalje mrežne zahtjeve i ne mijenja postojeće podatke; bez njega aplikacija radi jednako. Dnevnik može sadržavati lokacije i osobna opažanja: za datoteke koje kruže koristite „Šifrirani izvoz“. Tekstovi kompleta na 8 su jezika (ro, en, fr, it, es, pt, hu, de); **prijevodi na fr/it/es/pt/hu/de strojno su generirani i nisu ih provjerili izvorni govornici**. Vlastito sučelje aplikacije ostaje na rumunjskom.

## Korisnički vodič

1. Otvorite stranicu i odaberite odjeljak iz izbornika s lijeve strane.
2. Za dnevnik idite na „§13 Dnevnik i građanska znanost“, ispunite polja i pritisnite **+ Dodaj opažanje**; zatim **💾 Izvoz (.json)** kako biste sačuvali podatke.
3. Za nastavak dnevnika pritisnite **📂 Uvoz** i odaberite ranije izvezenu datoteku.
4. Za kalkulatore idite na „§11 Kalkulatori i alati“; gumbi „📍 Koristi moju lokaciju“ traže od preglednika dopuštenje za lokaciju.
5. U „§18 Kviz znanja“ odaberite kategoriju ili odmah odgovarajte; **💾 Izvezi napredak** i **📂 Uvezi napredak** čuvaju rezultate između posjeta.
6. Za certifikat: **🔑 Generiraj identitet**, zatim **📜 Generiraj certifikat**; izvezite identitet kao sigurnosnu kopiju.
7. Temu mijenjate pomoću **☾ Noć / ☀ Dan**; trenutni odjeljak ispisujete pomoću **🖨️ Ispiši trenutni odjeljak**.

## Upozorenje

Obrazovni/okvirni sadržaj. Odjeljci o hitnim situacijama, zmijama, krpeljima, gljivama i biljkama ne zamjenjuju tečaj prve pomoći, liječnički savjet ni nadležne službe (112, Salvamont, ANMAP); biljke i gljive ne smiju se jesti na temelju vodiča. Aplikacija u podnožju prikazuje napomenu istog značenja. Generirani „certifikati“ samopotpisani su dokazi vašeg vlastitog napretka, a ne službene diplome.

## Privatnost i mreža

- **Pohrana:** jedina uporaba `localStorage` (ključ `exploratoriieco.jurnal-v1`) neobvezna je kopija dnevnika, aktivna samo ako označite „Zadrži dnevnik na ovom uređaju“; nema sessionStorage ni IndexedDB. Dnevnik (bez oznake), rezultati, bilješke u rječniku i kriptografski identitet žive samo u memoriji i nestaju ponovnim učitavanjem stranice, osim ako ih izvezete.
- **Mreža:** stranica ne učitava vanjske skripte, fontove ni slike i nema analitiku. Jedini mrežni zahtjev šalje se na zahtjev korisnika: gumb „Provjeri cjelovitost datoteke“ ponovno čita datoteku s adrese s koje se poslužuje. Poveznice u podnožju (ANMAP, iNaturalist, GBIF, IUCN, Salvamont, fiipregatit.ro, GitHub, TROM) otvaraju se samo klikom.
- Dopuštenja preglednika traže se samo pri radnji: lokacija (GPS), orijentacija/kompas, sinteza govora, dijeljenje datoteka.

## Lokalna / izvanmrežna uporaba

Preuzmite `index.html` i otvorite ga u pregledniku. Aplikacija radi bez interneta; provjeru cjelovitosti preglednik može blokirati za datoteke otvorene izravno s diska (aplikacija u tom slučaju prikazuje poruku).

## Licencija

MIT — vidi datoteku `LICENSE`. © 2026 Alexandru-Ionuț Chiuță (Alexio). Sve biblioteke trećih strana uključene u datoteku zadržavaju vlastite licencije.

## Revizija

Revizija: 2026-10-10 — provjereno pomoću Playwrighta i axe-corea (svih 20 odjeljaka, obje teme); bez `localStorage`; dnevnik i uvoz testirani s `<img onerror>` (escapeano). Ispravljeno: nevidljivi naslovi u temi „Dan“ (bijeli tekst na svijetloj pozadini), kontrast, neispravan popis definicija u rječniku.

## Što sadrži, konkretno (iz stvarnog koda)

- **Ugrađeni podaci:** 14 svojti (carstvo → porodica), 14 vrsta tragova, 12 ptičjih glasanja (sintetizirani tonovi, ne snimke), 12 terenskih vrsta flore i 18 faune (sisavci, ptice, gmazovi, beskralježnjaci, ribe), 13 nacionalnih parkova, 70 pojmova rječnika, 8 znački i 65 pitanja kviza u 13 kategorija (razmaknuto ponavljanje SM-2).
- **Kalkulatori i alati (§11):** Shannon–Wienerov indeks, Maidenhead lokator, azimut i udaljenost, hlađenje zraka s nadmorskom visinom, ugljični otisak putovanja, vezanje ugljika (mlada naspram zrele šume), izlazak/zalazak sunca i mjesečeva mijena, Beaufortova ljestvica (referenca), gustoća na transektu ili plohi.
- Gornje brojke izbrojane su iz podataka u `index.html`; sadržaj je obrazovni, a sučelje je na rumunjskom (uz neobvezni strojni prijevod dugih tekstova).

## Vidi također: FieldObserver i VietAR

Srodne aplikacije istog autora (nisu spojene): [FieldObserver](https://chiuta.github.io/FieldObserver/) — dnevnik terenskih opažanja, izvanmrežno, u jednoj datoteci; [VietAR](https://chiuta.github.io/VietAR/) — zasebna aplikacija koja prepoznaje životinje i biljke iz fotografije, kamere ili zvuka (svojte Rumunjske). Poveznice u README-u i u vodiču otvaraju se samo klikom; vodič ne šalje mrežne zahtjeve.

## Povijest / Dnevnik promjena
- **2.0.1 — 2026-10-27:** konkretan opis (meta, manifest, app.json, README) iz stvarnih podataka i kalkulatora; napomene „vidi također“ o FieldObserveru i VietAR-u (u vodiču i README-u); retci Status/Izvanmrežno; CHANGELOG.md (prethodna: v2.0.0).

### 1.2.9 — 2026-10-23

- Ispravak: uvoz napretka razmaknutog ponavljanja sada provjerava brojčana polja (ef/reps/interval/due) i ograničava correct ≤ answered; CSP hash ponovno izračunat.

### 1.2.8 — 2026-10-23
- Ključevi pohrane sada nose prefiks aplikacije (`exploratoriieco.lang`, `exploratoriieco.jurnal-v1`); postojeći podaci (jezik, neobvezna kopija dnevnika) automatski se migriraju pri pokretanju, a stare kopije `.fff.json` i dalje se mogu uvoziti.
- fff-kit 1.2.0: ispravljena pohrana bez prefiksa
- Izvorni alert/confirm/prompt zamijenjeni su pristupačnim, prevedenim FFF.dialog dijalozima (fff-kit 1.2.0).

### 1.2.6 — 2026-10-22

fff-kit 1.1.4: dodirne površine i minimalna veličina teksta. Dodirne površine/tekst ispravljeni u aplikaciji.

### 1.2.5 — 2026-10-22

fff-kit 1.1.2: PBKDF2 sa 600 000 iteracija, zaštita od clickjackinga.

### 1.2.4 — 2026-10-22
- Sedam blokirajućih dijaloga preglednika (upozorenja i potvrde za identitet, geolokaciju i resetiranje kviza) zamijenjeno je prevedenim modalnim dijalozima (8 jezika).
- Pristupačnost: točno jedan H1 po stranici (vizualno skriveni naslov uvijek je izložen; dekorativni naslov uvodnog dijela skriven je od čitača zaslona); osam polja za uvoz datoteka ima nazive koje čitači zaslona najavljuju.
- Animacija dešifriranja naslova uvodnog dijela sada traje najviše 0,7 s stvarnog vremena (na sporim uređajima ostajao je izobličen), a naslov ima dovoljan kontrast (tamna tinta) u svijetloj temi.
- Mobilni: mali tekst (podnožje, poveznice za prijavu pogrešaka, oznake uvodnog dijela, gumbi teme) iznosi najmanje 12 px.

### 1.2.3 — 2026-10-22
- Ispravak prijevoda: opis (i naziv) u ploči transparentnosti sada slijede jezik sučelja.

### 1.2.2 — 2026-10-22
- Ispravak prijevoda: opisi ptičjeg pjeva u treneru glasanja, naslov stranice i povijest u aplikaciji sada slijede jezik sučelja.

- v1.1.0 — 2026-10-14: fff-kit (Transparentnost + jedinstvena sigurnosna kopija, uključujući dnevnik). Sadržaj i razmaknuto ponavljanje nisu promijenjeni.

- 1.0.4 — 2026-10-12: verzija i datum zadnjeg ažuriranja prikazuju se u aplikaciji (činjenični sadržaj zadnji put provjeren 2026-08-06; reorganizacija ANANP → ANMAP ponovno potvrđena web-pretragom 11.10.2026).
- v1.0.3: **neobvezno zadržavanje dnevnika na uređaju** (potvrdni okvir u §13, prema zadanim postavkama isključen; `localStorage`, ključ `exploratorii-eco-jurnal-v1`, s upozorenjem za dijeljene uređaje; poništavanje oznake briše kopiju; kad je aktivno, upozorenje pri napuštanju stranice više se ne pojavljuje); **uvoz dnevnika preskače identična opažanja koja već postoje** (pri ponovnom uvozu više nema dupliciranja). CSP hash ponovno izračunat; axe-core = 0 povreda pri 1280 i 360 px.
- v1.0.2: pretraga kroz cijeli vodič; upozorenje pri napuštanju stranice s neizvezenim opažanjima (+ pokazatelj „neizvezeno/izvezeno“ u dnevniku); početna tema slijedi `prefers-color-scheme`. CSP hash ponovno izračunat; axe-core = 0 povreda pri 1280 i 360 px, u obje teme.
- v1.0.1: Shannon–Wienerov kalkulator započinje unaprijed popunjenim primjerom (bukva, jela, smreka, grab, javor mliječ) i od početka prikazuje H′.
- Traka kategorija u uvodnom dijelu prelama se na mobitelu (oznake se više ne lijepe); margine početne stranice smanjene su na 20 px na uskim zaslonima.
- Gornja traka je `<header>`, naslovi u podnožju su h2; dodana je CSP politika (`connect-src 'self'` za provjeru cjelovitosti). axe-core = 0 povreda pri 1280 i 360 px.

## Autor

Alexio — Alexandru-Ionuț Chiuță. Iz podnožja aplikacija povezuje na Centrul STRING (CSPCF). Kontakt: alexio@trom.tf

## Sažetak

Exploratorii Eco jednodatotečna je enciklopedija terenskog prirodoslovca na rumunjskom jeziku: 20 odjeljaka, kalkulatori (Shannon–Wienerov indeks, Maidenhead lokator, azimut, temperaturni gradijent zraka, ugljik), terenski dnevnik s JSON izvozom/uvozom, kviz i lokalno generirani potpisani certifikati (ECDSA). Ne koristi pohranu preglednika (stanje se gubi ponovnim učitavanjem osim ako se izveze) i ne šalje mrežne zahtjeve osim neobvezne provjere cjelovitosti datoteke. Licencija MIT.
