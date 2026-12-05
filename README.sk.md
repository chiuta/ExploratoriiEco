# Exploratorii Eco

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.1.3 · **Posledná aktualizácia:** 2026-11-22

**Stav:** stabilná · **Offline:** úplne

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Encyklopédia terénneho bádateľa: sprievodca prírodou, denník pozorovaní a terénne nástroje v jedinom súbore HTML.

**Naživo:** https://chiuta.github.io/ExploratoriiEco/

![Snímka obrazovky](screenshot.en.png)

## Čo to je

Kompletný sprievodca skúmaním prírody v 20 sekciách (§0–§19): klasifikácia života, znaky a stopy, spevy a hlasy, biómy Rumunska, metódy pozorovania, terénna flóra a fauna, vybavenie, kalkulačky, terénne postupy, denník a občianska veda, etika (Leave No Trace), odznaky, núdzové situácie, chránené územia, vedomostný kvíz a slovník A–Z. Obsah je vzdelávací; pri dôležitých rozhodnutiach (prístup do chránených území, prísne chránené druhy, núdzové situácie) aplikácia odkazuje na ANMAP a Salvamont România ako na autoritatívne zdroje.

## Funkcie

- Navigácia podľa sekcií z bočného menu (☰ na mobile); téma **Noc / Deň** (tlačidlá ☾ / ☀; pri prvom otvorení sleduje systémové nastavenie).
- **Vyhľadávanie v sprievodcovi** (bočné menu): prehľadáva celý text 20 sekcií bez diakritiky (napr. „bufnita“, „Shannon“); filtruje menu, Enter otvorí najlepšie zodpovedajúcu sekciu, Esc vymaže pole.
- **Kalkulačky a nástroje** (§11): Shannonov–Wienerov index biodiverzity, lokátor Maidenhead, azimut a vzdialenosť k cieľu (so živým kompasom, ak ho zariadenie podporuje), ochladzovanie vzduchu s nadmorskou výškou, uhlíková stopa cesty, ukladanie uhlíka v stromoch. Výpočty prebiehajú lokálne, na stránke.
- **Tréner hlasov** (§4): syntetizované tóny (nie skutočné nahrávky) na rozpoznávanie niektorých vzorov a tiež nahlas prečítaný zvukomalebný názov pomocou syntézy reči prehliadača, ak je k dispozícii.
- **Terénny denník** (§13): pridávate pozorovania (druh, počet, dátum, čas, miesto, správanie, poznámky), pričom miesto sa na požiadanie vyplní z GPS; export a import v `.json`, zdieľanie ako súbor. Počítadlo zobrazuje „neexportované“, kým sa neexportuje, a pri opúšťaní stránky s neexportovanými pozorovaniami sa prehliadač pýta na potvrdenie (denník sa v prehliadači neuchováva, pokiaľ nezaškrtnete „Uchovať denník na tomto zariadení“).
- **Vedomostný kvíz** (§18): náhodný režim alebo podľa kategórií, skóre, priebeh podľa kategórií s exportom/importom.
- **Lokálna identita a certifikáty**: generovanie kľúča ECDSA P-256 v prehliadači, samopodpísaný certifikát o zvládnutých kategóriách (aspoň 80 % správnych odpovedí a 5 otázok na kategóriu), overenie, „svedok“, odvolanie. Nie je to oficiálny diplom.
- **Slovník A–Z** s vyhľadávaním a vlastnými poznámkami (export/import).
- Odznaky vypočítané z denníka a z vedomostného kvízu, kým je stránka otvorená.
- **Tlač aktuálnej sekcie**, režim celej obrazovky pre kvíz, tlačidlo „Nahlásiť chybu“ (otvorí formulár issues na GitHube).
- **Kontrola integrity súboru**: na požiadanie vypočíta SHA-256 poskytnutého súboru.

## Nové funkcie (v1.1.0, 14. októbra 2026)

V tejto verzii nie sú žiadne nové vzdelávacie funkcie: **rozložené opakovanie už existuje** (sekcia Vedomostný kvíz, SM-2 s exportom/importom) a nebolo duplikované. Pridaná je súprava nižšie; záloha zahŕňa **denník pozorovaní**, ak ste ho ponechali na zariadení (`exploratorii-eco-jurnal-v1`).

### Transparentnosť a zálohovanie (fff-kit)

Kliknutie (alebo Enter) na zobrazenú verziu (`v 1.1.0 · 2026-10-14`) otvorí okno „Transparentnosť“: deklarované sieťové hostiteľské servery (0 externých požiadaviek), kľúče lokálneho úložiska s veľkosťami, použité API, veľkosť a SHA-256 súboru (s overovačom pre stiahnutý súbor) a **záloha** údajov aplikácie do súboru `.fff.json` (voliteľne zašifrovaná heslom, AES-GCM 256 / PBKDF2; heslo sa nedá obnoviť), import s potvrdením a vymazanie údajov aplikácie. Súprava (`fff-kit`, moduly: core, label, bundle) je vložená do `index.html`, nevykonáva žiadne sieťové požiadavky a nemení existujúce údaje; bez nej aplikácia funguje rovnako. Denník môže obsahovať polohy a osobné pozorovania: pre súbory, ktoré sa šíria ďalej, použite „Šifrovaný export“. Texty súpravy sú v 8 jazykoch (ro, en, fr, it, es, pt, hu, de); **preklady fr/it/es/pt/hu/de sú strojové a nekontrolovali ich rodení hovoriaci**. Vlastné rozhranie aplikácie zostáva v rumunčine.

## Používateľská príručka

1. Otvorte stránku a vyberte sekciu z ponuky vľavo.
2. Pre denník prejdite do „§13 Denník a občianska veda“, vyplňte polia a stlačte **+ Pridať pozorovanie**; potom **💾 Export (.json)**, aby ste údaje uchovali.
3. Ak chcete denník obnoviť, stlačte **📂 Import** a vyberte predtým exportovaný súbor.
4. Pre kalkulačky prejdite do „§11 Kalkulačky a nástroje“; tlačidlá „📍 Použiť moju polohu“ si vyžiadajú od prehliadača povolenie na polohu.
5. V „§18 Vedomostný kvíz“ vyberte kategóriu alebo odpovedajte priamo; **💾 Exportovať priebeh** a **📂 Importovať priebeh** uchovávajú výsledky medzi návštevami.
6. Pre certifikát: **🔑 Vygenerovať identitu**, potom **📜 Vygenerovať certifikát**; identitu exportujte ako zálohu.
7. Tému zmeníte tlačidlom **☾ Noc / ☀ Deň**; aktuálnu sekciu vytlačíte tlačidlom **🖨️ Tlačiť aktuálnu sekciu**.

## Upozornenie

Vzdelávací/orientačný obsah. Sekcie o núdzových situáciách, hadoch, kliešťoch, hubách a rastlinách nenahrádzajú kurz prvej pomoci, lekársku radu ani úrady (112, Salvamont, ANMAP); rastliny a huby sa nesmú konzumovať na základe sprievodcu. Aplikácia v pätičke zobrazuje poznámku s rovnakým zmyslom. Vygenerované „certifikáty“ sú samopodpísané dôkazy vášho vlastného pokroku, nie oficiálne diplomy.

## Súkromie a sieť

- **Úložisko:** jediné použitie `localStorage` (kľúč `exploratoriieco.jurnal-v1`) je voliteľná kópia denníka, aktívna iba ak zaškrtnete „Uchovať denník na tomto zariadení“; žiadny sessionStorage ani IndexedDB. Denník (bez zaškrtnutia), skóre, poznámky k slovníku a kryptografická identita žijú iba v pamäti a po opätovnom načítaní stránky zaniknú, ak ich neexportujete.
- **Sieť:** stránka nenačítava externé skripty, písma ani obrázky a nemá analytiku. Jediná sieťová požiadavka vzniká na žiadosť používateľa: tlačidlo „Skontrolovať integritu súboru“ znova prečíta súbor z adresy, z ktorej sa poskytuje. Odkazy v pätičke (ANMAP, iNaturalist, GBIF, IUCN, Salvamont, fiipregatit.ro, GitHub, TROM) sa otvárajú iba kliknutím.
- Povolenia prehliadača sa vyžadujú iba pri akcii: poloha (GPS), orientácia/kompas, syntéza reči, zdieľanie súborov.

## Lokálne použitie / offline

Stiahnite si `index.html` a otvorte ho v prehliadači. Aplikácia funguje bez internetu; kontrolu integrity môže prehliadač zablokovať pri súboroch otvorených priamo z disku (aplikácia v takom prípade zobrazí správu).

## Licencia

MIT — pozri súbor `LICENSE`. © 2026 Alexandru-Ionuț Chiuță (Alexio). Akékoľvek knižnice tretích strán zahrnuté v súbore si zachovávajú vlastné licencie.

## Audit

Audit: 2026-10-10 — overené pomocou Playwright a axe-core (všetkých 20 sekcií, obe témy); žiadny `localStorage`; denník a import testované s `<img onerror>` (escapované). Opravené: neviditeľné nadpisy v téme „Deň“ (biely text na svetlom pozadí), kontrast, neplatný zoznam definícií v slovníku.

## Čo obsahuje, konkrétne (zo skutočného kódu)

- **Vstavané údaje:** 14 taxónov (ríša → čeľaď), 14 druhov stôp, 12 vtáčích hlasov (syntetizované tóny, nie nahrávky), 12 terénnych druhov flóry a 18 fauny (cicavce, vtáky, plazy, bezstavovce, ryby), 13 národných parkov, 70 pojmov slovníka, 8 odznakov a 65 otázok kvízu v 13 kategóriách (rozložené opakovanie SM-2).
- **Kalkulačky a nástroje (§11):** Shannonov–Wienerov index, lokátor Maidenhead, azimut a vzdialenosť, ochladzovanie vzduchu s nadmorskou výškou, uhlíková stopa cesty, ukladanie uhlíka (mladý vs. zrelý les), východ/západ slnka a fáza mesiaca, Beaufortova stupnica (referenčne), hustota na transekte alebo ploche.
- Uvedené čísla sú spočítané z údajov v `index.html`; obsah je vzdelávací a rozhranie je v rumunčine (s voliteľným strojovým prekladom dlhých textov).

## Pozri tiež: FieldObserver a VietAR

Súvisiace aplikácie od toho istého autora (nezlúčené): [FieldObserver](https://chiuta.github.io/FieldObserver/) — denník terénnych pozorovaní, offline, v jedinom súbore; [VietAR](https://chiuta.github.io/VietAR/) — samostatná aplikácia, ktorá rozpoznáva zvieratá a rastliny z fotografie, kamery alebo zvuku (taxóny Rumunska). Odkazy v README a v sprievodcovi sa otvárajú iba kliknutím; sprievodca nevykonáva žiadne sieťové požiadavky.

## História / Zoznam zmien
- **2.0.1 — 2026-10-27:** konkrétny popis (meta, manifest, app.json, README) zo skutočných údajov a kalkulačiek; poznámky „pozri tiež“ o FieldObserver a VietAR (v sprievodcovi a README); riadky Stav/Offline; CHANGELOG.md (predchádzajúca: v2.0.0).

### 1.2.9 — 2026-10-23

- Oprava: import priebehu rozloženého opakovania teraz overuje číselné polia (ef/reps/interval/due) a obmedzuje correct ≤ answered; hash CSP prepočítaný.

### 1.2.8 — 2026-10-23
- Kľúče úložiska teraz nesú predponu aplikácie (`exploratoriieco.lang`, `exploratoriieco.jurnal-v1`); existujúce údaje (jazyk, voliteľná kópia denníka) sa pri spustení automaticky migrujú a staré kópie `.fff.json` je stále možné importovať.
- fff-kit 1.2.0: opravené úložisko bez predpony
- Natívne alert/confirm/prompt nahradené prístupnými, preloženými dialógmi FFF.dialog (fff-kit 1.2.0).

### 1.2.6 — 2026-10-22

fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu. Dotykové plochy/text opravené v aplikácii.

### 1.2.5 — 2026-10-22

fff-kit 1.1.2: PBKDF2 so 600 000 iteráciami, ochrana proti clickjackingu.

### 1.2.4 — 2026-10-22
- Sedem blokujúcich dialógov prehliadača (upozornenia a potvrdenia identity, geolokácie a resetu kvízu) nahradených preloženými modálnymi dialógmi (8 jazykov).
- Prístupnosť: presne jeden H1 na stránku (vizuálne skrytý nadpis je vždy sprístupnený; dekoratívny nadpis úvodnej časti je pred čítačkami obrazovky skrytý); osem polí na import súborov má názvy, ktoré čítačky obrazovky oznamujú.
- Animácia dešifrovania nadpisu úvodnej časti teraz trvá najviac 0,7 s skutočného času (na pomalých zariadeniach zostával skomolený) a nadpis má v svetlej téme dostatočný kontrast (tmavý atrament).
- Mobil: malý text (pätička, odkazy na hlásenie chýb, popisky úvodnej časti, tlačidlá témy) má aspoň 12 px.

### 1.2.3 — 2026-10-22
- Oprava prekladu: popis (a názov) na paneli transparentnosti teraz sleduje jazyk rozhrania.

### 1.2.2 — 2026-10-22
- Oprava prekladu: popisy vtáčích spevov v trénerovi hlasov, názov stránky a história v aplikácii teraz sledujú jazyk rozhrania.

- v1.1.0 — 2026-10-14: fff-kit (Transparentnosť + jednotná záloha vrátane denníka). Obsah a rozložené opakovanie sa nezmenili.

- 1.0.4 — 2026-10-12: verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii (vecný obsah naposledy overený 2026-08-06; reorganizácia ANANP → ANMAP znovu potvrdená vyhľadávaním na webe 11.10.2026).
- v1.0.3: **voliteľné uchovávanie denníka na zariadení** (začiarkavacie políčko v §13, predvolene vypnuté; `localStorage`, kľúč `exploratorii-eco-jurnal-v1`, s upozornením pre zdieľané zariadenia; zrušenie zaškrtnutia kópiu vymaže; keď je aktívne, upozornenie pri opúšťaní stránky sa už nezobrazuje); **import denníka preskakuje identické pozorovania, ktoré už existujú** (pri opakovanom importe už nedochádza k duplikácii). Hash CSP prepočítaný; axe-core = 0 porušení pri 1280 a 360 px.
- v1.0.2: vyhľadávanie v celom sprievodcovi; upozornenie pri opúšťaní stránky s neexportovanými pozorovaniami (+ indikátor „neexportované/exportované“ v denníku); počiatočná téma sleduje `prefers-color-scheme`. Hash CSP prepočítaný; axe-core = 0 porušení pri 1280 a 360 px, v oboch témach.
- v1.0.1: kalkulačka Shannon–Wiener sa spúšťa s predvyplneným príkladom (buk, jedľa, smrek, hrab, javor horský) a H′ zobrazuje od začiatku.
- Lišta kategórií v úvodnej časti sa na mobile zalamuje (popisky sa už nelepia); okraje úvodnej stránky sú na úzkych obrazovkách zmenšené na 20 px.
- Horná lišta je `<header>`, nadpisy v pätičke sú h2; pridaná bola politika CSP (`connect-src 'self'` pre kontrolu integrity). axe-core = 0 porušení pri 1280 a 360 px.

## Autor

Alexio — Alexandru-Ionuț Chiuță. Z pätičky aplikácia odkazuje na Centrul STRING (CSPCF). Kontakt: alexio@trom.tf

## Zhrnutie

Exploratorii Eco je jednosúborová encyklopédia terénneho prírodovedca v rumunčine: 20 sekcií, kalkulačky (Shannonov–Wienerov index, lokátor Maidenhead, azimut, teplotný gradient vzduchu, uhlík), terénny denník s exportom/importom JSON, kvíz a lokálne generované podpísané certifikáty (ECDSA). Nepoužíva úložisko prehliadača (stav sa po opätovnom načítaní stráca, ak sa neexportuje) a nevykonáva žiadne sieťové požiadavky okrem voliteľnej kontroly integrity súboru. Licencia MIT.
