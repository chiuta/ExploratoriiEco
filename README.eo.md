# Exploratorii Eco

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.1.3 · **Laste ĝisdatigita:** 22 novembro 2026

**Stato:** stabila · **Senrete (offline):** plene

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

La enciklopedio de la terena esploristo: gvidilo pri naturo, observtaglibro kaj terenaj iloj en unu sola HTML-dosiero.

**Rete:** https://chiuta.github.io/ExploratoriiEco/

![Ekrankopio](screenshot.en.png)

## Kio ĝi estas

Plena gvidilo pri la esplorado de la naturo, en 20 sekcioj (§0–§19): klasifiko de la vivo, signoj kaj spuroj, kantoj kaj vokoj, la biomoj de Rumanio, observmetodoj, terena flaŭro kaj faŭno, ekipaĵo, kalkuliloj, terenaj proceduroj, taglibro kaj civitana scienco, etiko (Leave No Trace), emblemoj, krizsituacioj, protektitaj areoj, scio-kvizo kaj A–Z glosaro. La enhavo estas eduka; por gravaj decidoj (aliro al protektitaj areoj, strikte protektitaj specioj, krizsituacioj) la aplikaĵo sin referencas al ANMAP kaj Salvamont România kiel aŭtoritataj fontoj.

## Funkcioj

- Navigado laŭ sekcio el la flanka menuo (☰ en poŝtelefono); **Nokta / Taga** etoso (la butonoj ☾ / ☀; ĉe la unua malfermo ĝi sekvas la sisteman preferon).
- **Serĉo en la gvidilo** (flanka menuo): serĉas en la plena teksto de la 20 sekcioj, sen supersignoj kaj diakritaĵoj (ekz. "bufnita", "Shannon"); ĝi filtras la menuon, Enter malfermas la plej taŭgan sekcion, Esc malplenigas la kampon.
- **Kalkuliloj kaj iloj** (§11): biodiversa indico de Shannon–Wiener, lokigilo Maidenhead, azimuto kaj distanco al celo (kun viva kompaso, se la aparato subtenas ĝin), malvarmiĝo de aero laŭ alteco, karbona spuro de vojaĝo, karbona sekvestrado de arboj. La kalkuloj okazas loke, en la paĝo.
- **Vok-trejnilo** (§4): sintezitaj tonoj (ne realaj registraĵoj) por rekoni certajn ŝablonojn, plus laŭtlegado de la onomatopea nomo per la parolsintezo de la retumilo, se disponebla.
- **Terena taglibro** (§13): vi aldonas observojn (specio, nombro, dato, horo, loko, konduto, notoj), kun la loko plenigita el GPS laŭpete; eksporto kaj importo de `.json`, komunigo kiel dosiero. La nombrilo montras "neeksportita" ĝis eksporto, kaj ĉe forlaso de la paĝo kun neeksportitaj observoj la retumilo petas konfirmon (la taglibro ne estas konservata en la retumilo, krom se vi markas "Konservi la taglibron en ĉi tiu aparato").
- **Scio-kvizo** (§18): hazarda reĝimo aŭ laŭ kategorio, poentaro, progreso laŭ kategorio kun eksporto/importo.
- **Loka identeco kaj atestiloj**: generado de ECDSA P-256 ŝlosilo en la retumilo, mem-subskribita atestilo de la regitaj kategorioj (almenaŭ 80% ĝustaj respondoj kaj 5 demandoj por kategorio), kontrolo, "atestanto", revoko. Ĝi ne estas oficiala diplomo.
- **A–Z glosaro** kun serĉo kaj viaj propraj notoj (eksporto/importo).
- Emblemoj kalkulitaj el la taglibro kaj el la scio-kvizo, dum la paĝo estas malfermita.
- **Presi la nunan sekcion**, tutekrana reĝimo por la kvizo, butono "Raporti eraron" (ĝi malfermas la formularon de GitHub-aferoj).
- **Kontroli la integrecon de la dosiero**: laŭpete, ĝi kalkulas la SHA-256 de la servata dosiero.

## Novaj funkcioj (v1.1.0, 14 oktobro 2026)

Neniuj novaj lernaj funkcioj en ĉi tiu versio: **disigita ripetado jam ekzistas** (sekcio Scio-kvizo, SM-2 kun eksporto/importo) kaj ne estis duobligita. La aldonaĵo estas la ilaro sube; la sekurkopio inkluzivas la **observtaglibron** se vi konservis ĝin en la aparato (`exploratorii-eco-jurnal-v1`).

### Travidebleco kaj sekurkopio (fff-kit)

Klako (aŭ Enter) sur la montrata versio (`v 1.1.0 · 2026-10-14`) malfermas la fenestron "Travidebleco": la deklaritaj retaj gastigantoj (0 eksteraj petoj), la ŝlosiloj de loka konservejo kun grandoj, la uzataj API-oj, la grando kaj SHA-256 de la dosiero (kun kontrolilo por elŝutita dosiero) kaj la **sekurkopio** de la datumoj de la aplikaĵo al `.fff.json` dosiero (laŭvole ĉifrita per pasvorto, AES-GCM 256 / PBKDF2; la pasvorto ne povas esti rekuperita), importo kun konfirmo kaj forigo de la datumoj de la aplikaĵo. La ilaro (`fff-kit`, moduloj: core, label, bundle) estas algluita en `index.html`, ne faras retajn petojn kaj ne ŝanĝas ekzistantajn datumojn; sen ĝi la aplikaĵo funkcias same. La taglibro povas enhavi lokojn kaj personajn observojn: uzu "Eksporti ĉifritan" por dosieroj kiuj cirkulas. La tekstoj de la ilaro estas en 8 lingvoj (ro, en, fr, it, es, pt, hu, de); **la tradukoj fr/it/es/pt/hu/de estas maŝine generitaj kaj ne kontrolitaj de denaskaj parolantoj**. La interfaco de la aplikaĵo mem restas en la rumana.

## Uzogvidilo

1. Malfermu la paĝon kaj elektu sekcion el la maldekstra menuo.
2. Por la taglibro, iru al "§13 Taglibro & civitana scienco", plenigu la kampojn kaj premu **+ Aldoni observon**; poste **💾 Eksporti (.json)** por konservi la datumojn.
3. Por daŭrigi la taglibron, premu **📂 Importi** kaj elektu la antaŭe eksportitan dosieron.
4. Por la kalkuliloj, iru al "§11 Kalkuliloj & iloj"; la butonoj "📍 Uzi mian lokon" petas la permeson pri loko de la retumilo.
5. En "§18 Scio-kvizo" elektu kategorion aŭ respondu rekte; **💾 Eksporti progreson** kaj **📂 Importi progreson** konservas la rezultojn inter vizitoj.
6. Por atestilo: **🔑 Generi identecon**, poste **📜 Generi atestilon**; eksportu la identecon kiel sekurkopion.
7. Ŝanĝu la etoson per **☾ Nokto / ☀ Tago**; presu la nunan sekcion per **🖨️ Presi la nunan sekcion**.

## Averto

Eduka/indika enhavo. La sekcioj pri krizsituacioj, serpentoj, tiktoj, fungoj kaj plantoj ne anstataŭas kurson pri unua helpo, medicinan konsilon aŭ la aŭtoritatojn (112, Salvamont, ANMAP); plantojn kaj fungojn oni ne manĝu surbaze de la gvidilo. La aplikaĵo montras noton kun la sama signifo en la piedlinio. La generitaj "atestiloj" estas mem-subskribitaj pruvoj de via propra progreso, ne oficialaj diplomoj.

## Privateco kaj reto

- **Konservado:** la sola uzo de `localStorage` (ŝlosilo `exploratoriieco.jurnal-v1`) estas la laŭvola kopio de la taglibro, aktiva nur se vi markas "Konservi la taglibron en ĉi tiu aparato"; neniu sessionStorage nek IndexedDB. La taglibro (sen la marko), la poentoj, la glosaraj notoj kaj la kriptografia identeco vivas nur en la memoro kaj malaperas kiam la paĝo estas reŝargita, krom se vi eksportas ilin.
- **Reto:** la paĝo ne ŝargas eksterajn skriptojn, tiparojn aŭ bildojn kaj ne havas analizilojn. La sola reta peto okazas laŭ peto de la uzanto: la butono "Kontroli la integrecon de la dosiero" relegas la dosieron de la adreso de kiu ĝi estas servata. La ligiloj en la piedlinio (ANMAP, iNaturalist, GBIF, IUCN, Salvamont, fiipregatit.ro, GitHub, TROM) malfermiĝas nur per klako.
- Permesoj de la retumilo petataj nur dum ago: loko (GPS), orientiĝo/kompaso, parolsintezo, dosiera komunigo.

## Loka / senreta uzo

Elŝutu `index.html` kaj malfermu ĝin en retumilo. La aplikaĵo funkcias sen interreto; la kontrolo de integreco povas esti blokita de la retumilo por dosieroj malfermitaj rekte de disko (la aplikaĵo montras mesaĝon en tiu kazo).

## Permesilo

MIT — vidu la dosieron `LICENSE`. © 2026 Alexandru-Ionuț Chiuță (Alexio). Ĉiuj triaj bibliotekoj inkluzivitaj en la dosiero konservas siajn proprajn permesilojn.

## Revizio

Revizio: 2026-10-10 — kontrolita per Playwright kaj axe-core (ĉiuj 20 sekcioj, ambaŭ etosoj); neniu `localStorage`; la taglibro kaj la importo testitaj per `<img onerror>` (eskapitaj). Korektitaj: nevideblaj titoloj en la "Taga" etoso (blanka teksto sur hela fono), kontrasto, nevalida difinlisto en la glosaro.

## Kion ĝi enhavas, konkrete (el la reala kodo)

- **Enkonstruitaj datumoj:** 14 taksonoj (regno → familio), 14 specoj de spuroj, 12 birdokantoj (sintezitaj tonoj, ne registraĵoj), 12 floraj kaj 18 faŭnaj terenaj specioj (mamuloj, birdoj, reptilioj, senvertebruloj, fiŝoj), 13 naciaj parkoj, 70 glosaraj terminoj, 8 emblemoj kaj 65 kvizaj demandoj en 13 kategorioj (disigita ripetado SM-2).
- **Kalkuliloj kaj iloj (§11):** indico de Shannon–Wiener, lokigilo Maidenhead, azimuto kaj distanco, malvarmiĝo de aero laŭ alteco, karbona spuro de vojaĝo, karbona sekvestrado (juna kontraŭ matura arbaro), sunleviĝo/sunsubiro kaj lunfazo, skalo de Beaufort (referenco), denseco sur transekto aŭ parcelo.
- La supraj nombroj estas kalkulitaj el la datumoj en `index.html`; la enhavo estas eduka kaj la interfaco estas en la rumana (kun laŭvola maŝina traduko de la longaj tekstoj).

## Vidu ankaŭ: FieldObserver kaj VietAR

Rilataj aplikaĵoj de la sama aŭtoro (ne kunfanditaj): [FieldObserver](https://chiuta.github.io/FieldObserver/) — tereno-observa taglibro, senreta, en unu dosiero; [VietAR](https://chiuta.github.io/VietAR/) — aparta aplikaĵo kiu rekonas bestojn kaj plantojn el foto, la fotilo aŭ sono (taksonoj de Rumanio). La ligiloj en la README kaj en la gvidilo malfermiĝas nur per klako; la gvidilo ne faras retajn petojn.

## Historio / Ŝanĝolisto
- **2.0.1 — 2026-10-27:** konkreta priskribo (meta, manifest, app.json, README) el la realaj datumoj kaj kalkuliloj; notoj "vidu ankaŭ" pri FieldObserver kaj VietAR (en la gvidilo kaj README); linioj Stato/Senrete; CHANGELOG.md (antaŭe: v2.0.0).

### 1.2.9 — 2026-10-23

- Korekto: la importo de progreso de disigita ripetado nun validigas la nombrajn kampojn (ef/reps/interval/due) kaj limigas correct ≤ answered; la CSP-haketo estis rekalkulita.

### 1.2.8 — 2026-10-23
- La konservejaj ŝlosiloj nun portas la prefikson de la aplikaĵo (`exploratoriieco.lang`, `exploratoriieco.jurnal-v1`); ekzistantaj datumoj (lingvo, laŭvola kopio de la taglibro) migras aŭtomate ĉe starto, kaj malnovaj `.fff.json` kopioj ankoraŭ povas esti importitaj.
- fff-kit 1.2.0: senprefiksa konservado korektita
- Denaskaj alert/confirm/prompt anstataŭitaj per alireblaj, tradukitaj FFF.dialog dialogoj (fff-kit 1.2.0).

### 1.2.6 — 2026-10-22

fff-kit 1.1.4: tuŝceloj kaj minimuma grando de teksto. Tuŝceloj/teksto korektitaj en la aplikaĵo.

### 1.2.5 — 2026-10-22

fff-kit 1.1.2: PBKDF2 kun 600 000 ripetoj, protekto kontraŭ clickjacking.

### 1.2.4 — 2026-10-22
- La sep blokantaj retumilaj dialogoj (avertoj kaj konfirmoj pri identeco, geolokado kaj restarigo de la kvizo) estas anstataŭitaj per tradukitaj modalaj dialogoj (8 lingvoj).
- Alirebleco: ĝuste unu H1 por paĝo (la vide kaŝita titolo ĉiam estas elmontrata; la dekoracia hero-titolo estas kaŝita de ekranlegiloj); la ok dosieraj importkampoj havas nomojn anoncatajn de ekranlegiloj.
- La malĉifra animacio de la hero-titolo nun daŭras maksimume 0,7 s reala tempo (ĝi restis konfuza en malrapidaj aparatoj) kaj la titolo havas sufiĉan kontraston (malhela inko) en la hela etoso.
- Poŝtelefono: malgranda teksto (piedlinio, raportaj ligiloj, hero-etikedoj, etosaj butonoj) estas almenaŭ 12 px.

### 1.2.3 — 2026-10-22
- Tradukkorekto: la priskribo (kaj nomo) en la travidebleca panelo nun sekvas la interfacan lingvon.

### 1.2.2 — 2026-10-22
- Tradukkorekto: la priskriboj de birdokantoj en la vok-trejnilo, la paĝa titolo kaj la historio en la aplikaĵo nun sekvas la interfacan lingvon.

- v1.1.0 — 2026-10-14: fff-kit (Travidebleco + unuigita sekurkopio, inkluzive de la taglibro). La enhavo kaj la disigita ripetado ne ŝanĝiĝis.

- 1.0.4 — 2026-10-12: la versio kaj la dato de la lasta ĝisdatigo estas montrataj en la aplikaĵo (la fakta enhavo laste kontrolita je 2026-08-06; la reorganizo ANANP → ANMAP rekonfirmita per interreta serĉo je 11.10.2026).
- v1.0.3: **laŭvola konservado de la taglibro en la aparato** (markobutono en §13, defaŭlte malŝaltita; `localStorage`, ŝlosilo `exploratorii-eco-jurnal-v1`, kun averto por komunaj aparatoj; malmarkado forigas la kopion; kiam aktiva, la averto pri forlaso de la paĝo ne plu aperas); **la importo de la taglibro preterlasas identajn observojn jam ĉeestantajn** (ne plu duobligo ĉe reimporto). CSP-haketo rekalkulita; axe-core = 0 malobservoj ĉe 1280 kaj 360 px.
- v1.0.2: serĉo tra la tuta gvidilo; averto ĉe forlaso de la paĝo kun neeksportitaj observoj (+ indikilo "neeksportita/eksportita" en la taglibro); la komenca etoso sekvas `prefers-color-scheme`. CSP-haketo rekalkulita; axe-core = 0 malobservoj ĉe 1280 kaj 360 px, en ambaŭ etosoj.
- v1.0.1: la kalkulilo de Shannon–Wiener ekas per antaŭplenigita ekzemplo (fago, abio, piceo, karpeno, acero) kaj montras H′ de la komenco.
- La kategoria breto en la hero enrulas en pluraj linioj en poŝtelefono (la etikedoj ne plu algluiĝas); la marĝenoj de la komenca paĝo reduktiĝas al 20 px sur mallarĝaj ekranoj.
- La supra breto estas `<header>`, la titoloj de la piedlinio estas h2; CSP-politiko estis aldonita (`connect-src 'self'` por la kontrolo de integreco). axe-core = 0 malobservoj ĉe 1280 kaj 360 px.

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță. El la piedlinio, la aplikaĵo ligas al Centrul STRING (CSPCF). Kontakto: alexio@trom.tf

## Resumo

Exploratorii Eco estas unudosiera rumanlingva enciklopedio de terena naturisto: 20 sekcioj, kalkuliloj (indico de Shannon–Wiener, lokigilo Maidenhead, azimuto, vertikala temperaturgradiento, karbono), tereno-taglibro kun JSON-eksporto/importo, kvizo kaj loke generitaj subskribitaj atestiloj (ECDSA). Ĝi uzas neniun konservejon de la retumilo (la stato perdiĝas ĉe reŝargo krom se eksportita) kaj faras neniujn retajn petojn krom laŭvola kontrolo de dosiera integreco. Permesilo MIT.
