# Jurnal de modificări — Exploratorii Eco

## Unreleased (claude/improve-2026-12)

- Nou: căutare în jurnalul de teren (§13) după specie, loc, comportament, note sau dată, fără diacritice și fără diferență de majuscule; contor anunțat (`role=status`); texte în 8 limbi. Test: `tests/journal-filter.test.mjs`.


Format: [SemVer](https://semver.org/lang/ro/) MAJOR.MINOR.PATCH.

## 2.1.5 — 2026-12-13

- SEO: `<title>` și descrierea mutate la începutul `<head>` (erau după sute de KB de cod), descriere scurtată la sub 160 de caractere; adăugate `canonical`, Open Graph/Twitter cu imagine, JSON-LD `WebApplication`, `meta referrer`, `robots.txt` și `sitemap.xml`

## 2.1.4 — 2026-11-30

fff-kit 1.8.2 + fff-texturi 1.2.0: bara de distribuire strânsă implicit pe orice ecran; «Buy Me a Coffee» apare după câteva minute de utilizare activă, fără să acopere alte elemente; contrast garantat (WCAG) pentru textul de pe texturile fractale.

## 2.1.3 — 2026-11-19

- Fișa speciei: eticheta ARIA (aria-labelledby) este pusă la randarea fișei, nu în marcajul inițial — referința către un titlu inexistent la încărcare a dispărut (constatat de bateria adversarială din 19 noiembrie 2026)
- Verificarea integrității fișierului: pe file:// nu se mai încearcă re-citirea fișierului (browserul o blochează oricum) — mesajul explicativ apare direct, fără eroare CORS în consolă
- Kit fff 1.8.1: dacă stocarea locală este indisponibilă (mod privat, politică de browser), aplicația pornește cu o stocare temporară în memorie, în loc să se oprească
- Metadate: numele aplicației din `app.json` și din `fff-info` era un fragment de cod (un `<title>` dintr-un șablon SVG al scriptului, luat în locul titlului paginii); acum este titlul real (constatat la scanarea tuturor fișierelor app.json din depozite, 19 noiembrie 2026; kit fff 1.8.1 corectează citirea titlului)

## 2.1.2 — 2026-11-17

- Compatibilitate cu browsere mai vechi (Chrome/Edge 55+, Firefox 52+, Safari 10.1+/iOS 10.3+): kitul 1.8.0 aduce stratul de compatibilitate (rezerve pentru API-urile care lipsesc în motoarele vechi), iar sintaxa JavaScript mai nouă decât ES2017 a fost înlocuită cu forme echivalente acolo unde exista; expresiile regulate noi și `import()` trec prin rezerve. Fără modificări de funcționalitate intenționate. Verificat cu parser ES2017 și într-un motor vechi simulat, nu pe dispozitive reale.

## 2.1.1 — 2026-11-15

- Nou: butoane de distribuire pe rețele sociale (vertical, pe marginea din stânga; fără scripturi externe, doar linkuri deschise la clic); bara de zoom cu lupă și „potrivire ecran” revine pe marginea din dreapta, centrată pe verticală; corectat afișarea suprapusă la zoom mare (panourile cu înălțimi în vh/vw nu mai ies din ecran).

## 2.1.0 — 2026-11-15

- Nou: accesibilitate pe toate ecranele — butonul „Aa” (mărimea textului, contrast ridicat, fără animații, text lizibil, linkuri subliniate, citire cu voce), săgeata „Înapoi sus” și „Sari la conținut”; fereastra se potrivește mereu ecranului; zoom-ul cu lupă și „potrivire ecran” stau acum pe marginea din stânga (fff-kit 1.6.0).

## 2.0.9 — 2026-11-15

- Nou: texturi fractale hiper-detaliate (fff-texturi 1.1.2) — fundalul și suprafețele mari (carduri, panouri, antete, butoane; filele și dialogurile ascunse la încărcare, când se deschid) primesc un material generat local (WebGL2, fără rețea și fără imagini), care se repetă fără cusătură; culorile aplicației rămân ale ei. Se oprește din dialogul „Transparență” sau cu `?notex=1`.

## 2.0.2 — 2026-11-03

Etapa 4: jurnal de teren geolocalizat comun (plicul geo/journal, export GeoJSON/GPX), cu atlas în Arhiva fără frontiere

## 2.0.1 — 2026-11-02 (reîmprospătare kit)

- Nou (kit): **Sincronizare între dispozitive** (`FFF.sync`) — în dialogul «Transparență» (clic pe versiune → Copie de siguranță): conectezi două dispozitive direct (WebRTC, cod/QR, fără server și fără cont) și își schimbă datele aplicației; cea mai recentă valoare câștigă, secretele (chei API, parole) nu se trimit, ștergerile nu se propagă. Aplicarea trece prin importul kitului (confirmare, chei permise, rollback).
- Nou (kit): **Istoric local — «mașina timpului»** (`FFF.history`) — instantanee automate ale datelor (IndexedDB, fără secrete), diferență față de starea curentă și restaurare reversibilă; «Șterge datele aplicației» șterge și istoricul.
- Module adăugate: `qr`, `p2p`, `sync`, `history` (+~140 KB). Versiunea aplicației nu se schimbă.

## 2.0.1 — 2026-10-27 (anterior: v2.0.0)

Stare: stabil · Offline: complet

Aplicat după mini-recenzia din 2026-10-27.

### Adăugat / modificat
- Descrierea (meta `description`, `fff-info`, traducerile din panoul de transparență în 8 limbi, `manifest.webmanifest`, `app.json`) nu mai este generică: enumeră conținutul real, numărat din date (14 taxoni, 14 urme, 12 chemări, 12 plante, 18 animale, 13 parcuri, 70 termeni de glosar, 65 întrebări de quiz) și cele 9 calculatoare/unelte din §11.
- README (8 limbi): secțiunea „Ce conține, concret (din codul real)” și secțiunea „Vezi și”.
- Notă „Vezi și” în ghid (secțiunea de deschidere) cu linkuri către FieldObserver și VietAR, tradusă în cele 8 limbi prin mecanismul `LX` existent; linkurile se deschid doar la clic, într-o filă nouă (ghidul nu face cereri de rețea).
- README: linii „Stare: stabil”, „Offline: complet”; istoric.
- Versiune 2.0.1 (index.html, sw.js, app.json, README, teste; hash CSP + `data-fff-hash`/`sha256` recalculate). Nicio modificare de logică.

### Neimplementat
- Nu s-au adăugat funcții noi: recenzia cerea doar o descriere mai concretă și legături către FieldObserver/VietAR.
- Descrierea VietAR din notă se bazează pe ce declară depozitul acelei aplicații (recunoaștere din fotografie/cameră/sunet); nu am verificat funcționarea ei din acest depozit.

## 2.0.0
- Versiunea anterioară (vezi istoricul din README).
